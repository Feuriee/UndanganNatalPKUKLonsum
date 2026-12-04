import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  MessageSquareHeart,
  Send,
  RefreshCw,
} from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  createRsvp,
  fetchRsvps,
  isSupabaseConfigured,
} from '../services/rsvpService';

function formatRelativeDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function RsvpSection({ defaultName = '' }) {
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [dataSource, setDataSource] = useState(
    isSupabaseConfigured() ? 'supabase' : 'local'
  );

  const [name, setName] = useState(defaultName);
  const [unit, setUnit] = useState(
    INVITATION_DATA.affiliationGroups[0].options[0]
  );
  const [status, setStatus] = useState('hadir');
  const [guests, setGuests] = useState(1);
  const [comment, setComment] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const loadEntries = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const { entries: loaded, source } = await fetchRsvps();
      setEntries(loaded);
      setDataSource(source);
    } catch {
      setErrorMsg('Gagal memuat daftar kehadiran. Coba muat ulang.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const attendingCount = entries.filter((e) => e.status === 'hadir').length;
  const notAttendingCount = entries.filter(
    (e) => e.status === 'tidak_hadir'
  ).length;
  const totalGuests = entries
    .filter((e) => e.status === 'hadir')
    .reduce((acc, e) => acc + (Number(e.guests) || 1), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const { entry, source } = await createRsvp({
        name: name.trim(),
        unit,
        status,
        guests: status === 'hadir' ? Number(guests) || 1 : 0,
        comment: comment.trim(),
      });
      setDataSource(source);
      setEntries((prev) => [entry, ...prev]);
      setComment('');
      setSubmittedNotice(true);
      setTimeout(() => setSubmittedNotice(false), 3500);
    } catch {
      setErrorMsg('Gagal mengirim konfirmasi. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-6 py-7">
      <div className="rounded-3xl border border-gold-300/35 bg-crimson-950/50 p-6 backdrop-blur-sm">
        <div className="text-center">
          <p className="font-script text-3xl text-gold-200">
            Konfirmasi Kehadiran
          </p>
          <p className="mt-1 text-xs text-gold-100/80">
            Kirim konfirmasi hadir/tidak hadir beserta ucapan &amp; doa Natal
          </p>
        </div>

        {/* Summary Counters */}
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border border-emerald-300/30 bg-crimson-900/50 p-2.5">
            <p className="font-serif text-xl font-bold text-emerald-300">
              {attendingCount}
            </p>
            <p className="text-[11px] text-gold-100/80">Hadir</p>
          </div>
          <div className="rounded-2xl border border-rose-300/30 bg-crimson-900/50 p-2.5">
            <p className="font-serif text-xl font-bold text-rose-200">
              {notAttendingCount}
            </p>
            <p className="text-[11px] text-gold-100/80">Tidak Hadir</p>
          </div>
          <div className="rounded-2xl border border-gold-300/30 bg-crimson-900/50 p-2.5">
            <p className="font-serif text-xl font-bold text-gold-200">
              {totalGuests}
            </p>
            <p className="text-[11px] text-gold-100/80">Total Tamu</p>
          </div>
        </div>

        {/* RSVP Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-medium text-gold-200">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="w-full rounded-xl border border-gold-300/30 bg-crimson-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-gold-100/40 focus:border-gold-300 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-gold-200">
              Apakah Anda akan hadir?
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setStatus('hadir')}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  status === 'hadir'
                    ? 'border-white bg-white text-crimson-900 shadow-md'
                    : 'border-gold-300/30 bg-crimson-950/60 text-gold-100/80 hover:border-gold-200'
                }`}
              >
                Ya, Saya Hadir
              </button>
              <button
                type="button"
                onClick={() => setStatus('tidak_hadir')}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                  status === 'tidak_hadir'
                    ? 'border-white bg-white text-crimson-900 shadow-md'
                    : 'border-gold-300/30 bg-crimson-950/60 text-gold-100/80 hover:border-gold-200'
                }`}
              >
                Maaf, Tidak Hadir
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-gold-200">
                Gereja / Estate
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full rounded-xl border border-gold-300/30 bg-crimson-950/80 px-3 py-2.5 text-sm text-white focus:border-gold-300 focus:outline-none"
              >
                {INVITATION_DATA.affiliationGroups.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {status === 'hadir' && (
              <div>
                <label className="mb-1 block text-xs font-medium text-gold-200">
                  Jumlah Orang
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-gold-300/30 bg-crimson-950/80 px-3.5 py-2.5 text-sm text-white focus:border-gold-300 focus:outline-none"
                />
              </div>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-gold-200">
              Ucapan &amp; Doa Natal
            </label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tuliskan ucapan Natal atau doa untuk persekutuan..."
              className="w-full rounded-xl border border-gold-300/30 bg-crimson-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-gold-100/40 focus:border-gold-300 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-crimson-900 shadow-lg transition hover:bg-gold-100 active:scale-[0.99] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? 'Mengirim...' : 'Kirim Ucapan & Konfirmasi'}
          </button>

          {submittedNotice && (
            <p className="rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-3 py-2 text-center text-xs font-medium text-emerald-100">
              Terima kasih! Konfirmasi dan ucapan Anda telah tersimpan.
            </p>
          )}

          {errorMsg && (
            <p className="rounded-xl border border-rose-300/40 bg-rose-500/20 px-3 py-2 text-center text-xs font-medium text-rose-100">
              {errorMsg}
            </p>
          )}
        </form>

        {/* Daftar Kehadiran & Komentar */}
        <div className="mt-7 border-t border-gold-300/25 pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-serif text-base font-semibold text-white">
              <MessageSquareHeart className="h-4 w-4 text-gold-300" />
              Daftar Kehadiran &amp; Ucapan
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gold-200/80">
                {entries.length} tanggapan
              </span>
              <button
                type="button"
                onClick={loadEntries}
                disabled={isLoading}
                aria-label="Muat ulang daftar kehadiran"
                className="rounded-full p-1 text-gold-200/80 hover:bg-white/10"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                />
              </button>
            </div>
          </div>

          {isLoading ? (
            <p className="py-6 text-center text-xs text-gold-100/70">
              Memuat daftar kehadiran...
            </p>
          ) : entries.length === 0 ? (
            <p className="py-6 text-center text-xs text-gold-100/70">
              Belum ada konfirmasi. Jadilah yang pertama mengirim ucapan!
            </p>
          ) : (
            <div className="max-h-96 space-y-3 overflow-y-auto pr-1">
              {entries.map((item) => {
                const isAttending = item.status === 'hadir';
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-gold-300/20 bg-crimson-900/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-gold-200/75">
                          {item.unit} • {formatRelativeDate(item.createdAt)}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isAttending
                            ? 'border border-emerald-300/40 bg-emerald-500/20 text-emerald-200'
                            : 'border border-rose-300/40 bg-rose-500/20 text-rose-200'
                        }`}
                      >
                        {isAttending ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Hadir ({item.guests || 1} org)
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            Tidak Hadir
                          </>
                        )}
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-gold-100/90">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-3 text-center text-[11px] text-gold-100/50" />
        </div>
      </div>
    </section>
  );
}
