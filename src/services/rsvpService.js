import { INVITATION_DATA } from '../data/invitationData';

const STORAGE_KEY = 'pkuk_lonsum_natal_2026_rsvp';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim()
  .replace(/\/rest\/v1\/?$/, '')
  .replace(/\/$/, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export function isSupabaseConfigured() {
  return Boolean(
    SUPABASE_URL &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_URL.includes('your-project-id')
  );
}

function getHeaders(extra = {}) {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    'Content-Type': 'application/json',
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    ...extra,
  };
  return headers;
}

function mapRow(row) {
  return {
    id: row.id,
    name: row.name,
    unit: row.unit,
    status: row.status,
    guests: row.guests,
    comment: row.comment,
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
  };
}

function readLocalRsvps() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return INVITATION_DATA.initialRsvps;
}

function writeLocalRsvps(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchRsvps() {
  if (!isSupabaseConfigured()) {
    return { entries: readLocalRsvps(), source: 'local' };
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/rsvps?select=*&order=created_at.desc`,
    { headers: getHeaders() }
  );

  if (!res.ok) {
    throw new Error(`Supabase fetch failed (${res.status})`);
  }

  const rows = await res.json();
  return { entries: rows.map(mapRow), source: 'supabase' };
}

export async function createRsvp(payload) {
  if (!isSupabaseConfigured()) {
    const localEntry = {
      id: `rsvp-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    const updated = [localEntry, ...readLocalRsvps()];
    writeLocalRsvps(updated);
    return { entry: localEntry, source: 'local' };
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/rsvps`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'return=representation' }),
    body: JSON.stringify({
      name: payload.name,
      unit: payload.unit,
      status: payload.status,
      guests: payload.guests,
      comment: payload.comment,
    }),
  });

  if (!res.ok) {
    throw new Error(`Supabase insert failed (${res.status})`);
  }

  const rows = await res.json();
  return { entry: mapRow(rows[0]), source: 'supabase' };
}
