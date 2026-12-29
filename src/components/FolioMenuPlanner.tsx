import { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import CountUp from './CountUp/CountUp';
import { Icons8Icon } from './Icons8Icon';
import { KUNAA_INFO, KUNAA_ROOMS, VAAVU_EXCURSIONS, type KunaaRoom } from '../data/kunaa';

type TransferKey = 'speedboat' | 'ferry';

interface FolioMenuPlannerProps {
  selectedRoomId: KunaaRoom['id'];
  onSelectRoom: (id: KunaaRoom['id']) => void;
}

export function FolioMenuPlanner({ selectedRoomId, onSelectRoom }: FolioMenuPlannerProps) {
  const [nights, setNights] = useState<number>(4);
  const [guests, setGuests] = useState<number>(2);
  const [transfer, setTransfer] = useState<TransferKey>('speedboat');
  const [selectedExcursions, setSelectedExcursions] = useState<string[]>(['stingrays', 'shark-point']);

  const toggleExcursion = (id: string) => {
    setSelectedExcursions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const summary = useMemo(() => {
    const room = KUNAA_ROOMS.find((r) => r.id === selectedRoomId) ?? KUNAA_ROOMS[0];
    const roomTotal = room.nightly * nights;
    const otaTotal = room.otaNightly * nights;
    const transferPerGuestRoundTrip = transfer === 'speedboat' ? 80 : 10;
    const transferTotal = transferPerGuestRoundTrip * guests;
    const excursionsTotal = VAAVU_EXCURSIONS.filter((e) => selectedExcursions.includes(e.id)).reduce(
      (sum, e) => sum + e.pricePerGuest * guests,
      0
    );
    const grandTotal = roomTotal + transferTotal + excursionsTotal;
    const otaSavings = Math.max(0, otaTotal - roomTotal);

    return {
      room,
      roomTotal,
      transferTotal,
      excursionsTotal,
      grandTotal,
      otaSavings,
    };
  }, [selectedRoomId, nights, guests, transfer, selectedExcursions]);

  const chosenExcursionNames = VAAVU_EXCURSIONS.filter((e) => selectedExcursions.includes(e.id))
    .map((e) => e.name)
    .join(', ');

  const messageBody = `Hello Kunaa Beach Inn (Fulidhoo)! I would like to request a direct reservation:%0A- Room: ${summary.room.name} (Breakfast included)%0A- Stay: ${nights} nights for ${guests} guest(s)%0A- MLE to Fulidhoo Transfer: ${transfer === 'speedboat' ? 'Scheduled Speedboat (round-trip)' : 'Public Ferry (round-trip)'}%0A- Island Experiences: ${chosenExcursionNames || 'Shoreline stingrays & free snorkel gear'}%0A- Estimated Direct Total: US$${summary.grandTotal}%0APlease confirm availability and jetty pickup with Bayezid.`;

  const whatsappHref = `https://wa.me/${KUNAA_INFO.whatsappDigits}?text=${messageBody}`;
  const mailtoHref = `mailto:${KUNAA_INFO.email}?subject=${encodeURIComponent(
    `Direct Booking: ${summary.room.name} (${nights} nights, ${guests} guests)`
  )}&body=${messageBody}`;

  return (
    <div className="mx-auto max-w-[1060px] bg-[var(--card)] text-[var(--ink)]">
      {/* Printed Menu Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 bg-[var(--surface)] px-6 py-7 sm:px-10">
        <h2
          id="rates-heading"
          className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)]"
        >
          Direct Stay Folio
        </h2>
        <p className="text-[length:var(--step-small)] font-semibold text-[var(--muted)] tabular-nums">
          Breakfast included daily · Cash at check-in · Free snorkel & fishing gear
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr]">
        {/* Left Printed Menu List */}
        <div className="p-6 sm:p-10">
          {/* Room rows styled like a printed tariff menu */}
          <p className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
            <Icons8Icon name="bed" color="0f5d66" size={16} />
            Room tariff (select one)
          </p>
          <div className="mt-3 space-y-2.5">
            {KUNAA_ROOMS.map((room) => {
              const active = room.id === selectedRoomId;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => onSelectRoom(room.id)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-baseline justify-between gap-4 px-5 py-4 text-left ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <div>
                    <span className="block text-[length:var(--step-body)] font-semibold">{room.name}</span>
                    <span
                      className={`mt-0.5 block text-[length:var(--step-small)] ${
                        active ? 'text-[#d9f0f2]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {room.size} · {room.beds}
                    </span>
                  </div>
                  <span className="shrink-0 text-[length:var(--step-lead)] font-semibold tabular-nums">
                    US${room.nightly}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Nights / Guests / Transfer */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="bg-[var(--bg)] p-4">
              <span className="block text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
                Nights
              </span>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease nights"
                  onClick={() => setNights((n) => Math.max(2, n - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--ink)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-[length:var(--step-lead)] font-semibold tabular-nums">{nights}</span>
                <button
                  type="button"
                  aria-label="Increase nights"
                  onClick={() => setNights((n) => Math.min(14, n + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--ink)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-[var(--bg)] p-4">
              <span className="block text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
                Guests
              </span>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--ink)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-[length:var(--step-lead)] font-semibold tabular-nums">{guests}</span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setGuests((g) => Math.min(3, g + 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center bg-[var(--ink)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-[var(--bg)] p-4">
              <span className="inline-flex items-center gap-1.5 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
                <Icons8Icon name="boat" color="0f5d66" size={15} />
                MLE transfer
              </span>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTransfer('speedboat')}
                  aria-pressed={transfer === 'speedboat'}
                  className={`cursor-pointer py-2 text-[length:var(--step-small)] font-semibold ${
                    transfer === 'speedboat'
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--card)] text-[var(--ink)]'
                  }`}
                >
                  Boat
                </button>
                <button
                  type="button"
                  onClick={() => setTransfer('ferry')}
                  aria-pressed={transfer === 'ferry'}
                  className={`cursor-pointer py-2 text-[length:var(--step-small)] font-semibold ${
                    transfer === 'ferry'
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--card)] text-[var(--ink)]'
                  }`}
                >
                  Ferry
                </button>
              </div>
            </div>
          </div>

          {/* Vaavu Excursions Menu */}
          <div className="mt-7">
            <p className="inline-flex items-center gap-2 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
              <Icons8Icon name="fish" color="0f5d66" size={16} />
              Fulidhoo & Vaavu experiences
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {VAAVU_EXCURSIONS.map((exc) => {
                const active = selectedExcursions.includes(exc.id);
                return (
                  <button
                    key={exc.id}
                    type="button"
                    onClick={() => toggleExcursion(exc.id)}
                    aria-pressed={active}
                    className={`cursor-pointer px-4 py-3 text-left ${
                      active
                        ? 'bg-[var(--deep)] text-white'
                        : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-2 text-[length:var(--step-small)] font-semibold">
                      <span>{exc.name}</span>
                      <span className="shrink-0 tabular-nums">{exc.priceLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Folio Total Slip */}
        <div className="flex flex-col justify-between bg-[var(--surface)] p-6 sm:p-10">
          <div>
            <p className="text-[length:var(--step-display)] font-semibold leading-none tracking-[-0.03em] text-[var(--accent)] tabular-nums">
              US$<CountUp to={summary.grandTotal} duration={0.45} trigger="load" />
            </p>
            <p className="mt-3 text-[length:var(--step-body)] font-semibold text-[var(--ink)] tabular-nums">
              Estimated stay total · save ~US${summary.otaSavings} vs. OTA room rates
            </p>

            <dl className="mt-6 space-y-3 text-[length:var(--step-small)] text-[var(--ink)] tabular-nums">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  {summary.room.name} ({nights} nt, B&B)
                </dt>
                <dd className="font-semibold">US${summary.roomTotal}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  {transfer === 'speedboat' ? 'MLE Speedboat' : 'Public Ferry'} ({guests} guest{guests > 1 ? 's' : ''})
                </dt>
                <dd className="font-semibold">US${summary.transferTotal}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">Vaavu Atoll excursions</dt>
                <dd className="font-semibold">US${summary.excursionsTotal}</dd>
              </div>
            </dl>

            <p className="mt-6 text-[length:var(--step-small)] text-[var(--muted)]">
              Includes daily 3-option breakfast at Kunaa Café, free snorkel gear & fishing rods, and Fulidhoo jetty welcome. Taxes confirmed directly on reply.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-teal flex h-14 w-full items-center justify-center gap-2 bg-[var(--accent)] px-5 text-[length:var(--step-body)] font-semibold text-white"
            >
              <Icons8Icon name="chat" color="ffffff" size={18} />
              Reserve with Bayezid on WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="flex h-12 w-full items-center justify-center gap-2 bg-[var(--ink)] px-5 text-[length:var(--step-small)] font-semibold text-white hover:bg-[#1e3d42]"
            >
              <Icons8Icon name="mail" color="ffffff" size={16} />
              Email {KUNAA_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
