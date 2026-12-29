import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { FolioMenuPlanner } from './components/FolioMenuPlanner';
import { Icons8Icon } from './components/Icons8Icon';
import {
  GALLERY_MOMENTS,
  GUEST_LETTERS,
  ISLAND_SLIPS,
  KUNAA_FAQS,
  KUNAA_INFO,
  KUNAA_ROOMS,
  type KunaaRoom,
} from './data/kunaa';

const EASE = [0.16, 1, 0.3, 1] as const;

export function App() {
  const [selectedRoomId, setSelectedRoomId] = useState<KunaaRoom['id']>('double');
  const [activeLetterIdx, setActiveLetterIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePickRoom = (id: KunaaRoom['id']) => {
    setSelectedRoomId(id);
    const el = document.getElementById('rates');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLetter = GUEST_LETTERS[activeLetterIdx];

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <main id="top">
        {/* HERO — Card over a dim room (Page is the Printed Welcome Card) */}
        <section
          aria-label="Kunaa Beach Inn welcome folio"
          className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--deep)] px-4 py-8 sm:px-8"
        >
          <img
            src="/images/double-room-sliding-door-93dbac.jpg"
            alt="Kunaa Beach Inn Fulidhoo carved timber headboard and woven rattan pendant room"
            width={1600}
            height={1200}
            className="lagoon-drift absolute inset-0 h-full w-full object-cover brightness-[0.62]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative z-10 flex w-full max-w-[820px] flex-col justify-between bg-[var(--card)] p-6 text-[var(--ink)] sm:p-10 md:min-h-[62svh]"
          >
            {/* Card top edge: Title + quick internal links */}
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h1 className="text-[length:var(--step-display)] font-semibold tracking-[-0.03em] text-[var(--ink)]">
                Kunaa Beach Inn
              </h1>
              <nav aria-label="Primary navigation" className="flex items-center gap-5 text-[length:var(--step-small)] font-semibold">
                <a href="#rooms" className="nav-link text-[var(--ink)]">
                  Rooms
                </a>
                <a href="#island" className="nav-link text-[var(--ink)]">
                  Fulidhoo
                </a>
                <a href="#rates" className="nav-link text-[var(--ink)]">
                  Rates
                </a>
                <a href="#visit" className="nav-link text-[var(--ink)]">
                  Visit
                </a>
              </nav>
            </div>

            {/* Card body: exact island facts + supporting statement */}
            <div className="my-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end">
              <div className="space-y-1.5 text-[length:var(--step-lead)] font-semibold leading-[1.2] text-[var(--ink)] tabular-nums">
                <p>Fulidhoo, Vaavu Atoll</p>
                <p>50 m to Bikini Beach</p>
                <p>6 rooms · Breakfast daily</p>
              </div>

              <p className="max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                Woven timber rooms, wild shoreline stingrays, free snorkeling and fishing gear, and Bayezid waiting at the Fulidhoo jetty.
              </p>
            </div>

            {/* Card bottom edge: credit left, primary button center, link right */}
            <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-[length:var(--step-small)] font-semibold text-[var(--muted)] tabular-nums">
                Booking.com 8.8/10 · Staff 9.4
              </p>

              <a
                href="#rates"
                className="btn-teal inline-flex h-13 items-center justify-center gap-2 bg-[var(--accent)] px-7 text-[length:var(--step-body)] font-semibold text-white"
              >
                <Icons8Icon name="beach" color="ffffff" size={18} />
                Plan your Fulidhoo stay
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#rooms"
                className="nav-link text-center text-[length:var(--step-small)] font-semibold text-[var(--ink)] underline underline-offset-4 sm:text-right"
              >
                View 3 room types
              </a>
            </div>
          </motion.div>
        </section>

        {/* SECTION 1: SHOWCASE — Output Slips (The 6 Boutique Rooms) */}
        <section
          id="rooms"
          aria-labelledby="rooms-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1340px]">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <motion.h2
                id="rooms-heading"
                initial={{ opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)] lg:col-span-6"
              >
                Six rattan island rooms
              </motion.h2>
              <p className="max-w-[44ch] text-[length:var(--step-body)] text-[var(--ink)] lg:col-span-5 lg:col-start-8">
                Compact, spotless 11 m² rooms crafted with carved wood headboards, woven orb pendants, sliding barn doors, and daily breakfast included.
              </p>
            </div>

            <div className="mt-14 space-y-10">
              {KUNAA_ROOMS.map((room, index) => (
                <motion.article
                  key={room.id}
                  initial={{ opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="grid grid-cols-1 overflow-hidden bg-[var(--card)] lg:grid-cols-12"
                >
                  <div
                    className={`aspect-[4/3] overflow-hidden bg-[var(--surface)] lg:col-span-7 lg:aspect-auto lg:h-[460px] ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.alt}
                      width={1600}
                      height={1200}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <h3 className="text-[length:var(--step-lead)] font-semibold text-[var(--ink)]">
                        {room.name}
                      </h3>
                      <p className="mt-2 text-[length:var(--step-small)] font-semibold text-[var(--accent)] tabular-nums">
                        Direct from US${room.nightly} / night · {room.size}
                      </p>
                      <p className="mt-5 text-[length:var(--step-body)] text-[var(--ink)]">
                        {room.note}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4">
                      <span className="text-[length:var(--step-small)] text-[var(--muted)]">
                        {room.beds}
                      </span>
                      <button
                        type="button"
                        onClick={() => handlePickRoom(room.id)}
                        className="btn-teal inline-flex h-12 cursor-pointer items-center gap-2 bg-[var(--accent)] px-5 text-[length:var(--step-small)] font-semibold text-white"
                      >
                        Select room
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURES — Fulidhoo Island Stationery Sheets */}
        <section
          id="island"
          aria-labelledby="island-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1340px]">
            <motion.h2
              id="island-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)]"
            >
              Life on Fulidhoo
            </motion.h2>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {ISLAND_SLIPS.map((slip, idx) => (
                <motion.article
                  key={slip.title}
                  initial={{ opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                  className="flex flex-col justify-between bg-[var(--card)]"
                >
                  <div className="aspect-[16/11] overflow-hidden bg-[var(--deep)]">
                    <img
                      src={slip.image}
                      alt={slip.alt}
                      width={1440}
                      height={1080}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <h3 className="text-[length:var(--step-lead)] font-semibold text-[var(--ink)]">
                      {slip.title}
                    </h3>
                    <p className="mt-3 text-[length:var(--step-body)] text-[var(--ink)]">
                      {slip.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW-IT-WORKS — Row of Island Moments */}
        <section
          aria-labelledby="moments-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto max-w-[1340px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="moments-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)]"
              >
                Around the inn
              </h2>
              <p className="text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
                Real guest and property photographs on Banafsaa Magu
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {GALLERY_MOMENTS.map((moment) => (
                <figure key={moment.caption} className="m-0 bg-[var(--card)]">
                  <div className="aspect-[4/5] overflow-hidden bg-[var(--surface)]">
                    <img
                      src={moment.image}
                      alt={moment.alt}
                      width={900}
                      height={1125}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3.5 text-[length:var(--step-small)] font-semibold text-[var(--ink)]">
                    {moment.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: PRICING — Prices like a Menu (Interactive Stay & Excursion Folio) */}
        <section
          id="rates"
          aria-labelledby="rates-heading"
          className="w-full bg-[var(--deep)] px-5 py-20 md:px-10 md:py-32"
        >
          <FolioMenuPlanner
            selectedRoomId={selectedRoomId}
            onSelectRoom={setSelectedRoomId}
          />
        </section>

        {/* SECTION 5: TESTIMONIAL — One Long Letter */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto grid max-w-[1340px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="reviews-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)]"
              >
                Guest notes
              </h2>
              <p className="mt-4 max-w-[38ch] text-[length:var(--step-body)] text-[var(--ink)] tabular-nums">
                8.8 out of 10 across 161 Booking.com reviews (Staff 9.4, Cleanliness 9.4, Comfort 9.4) and 4.4 out of 5 on Google Maps.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {GUEST_LETTERS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLetterIdx(idx)}
                    aria-pressed={activeLetterIdx === idx}
                    className={`cursor-pointer px-4 py-2 text-[length:var(--step-small)] font-semibold ${
                      activeLetterIdx === idx
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    {item.author.split(' · ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <motion.blockquote
              key={activeLetter.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="bg-[var(--card)] p-8 sm:p-10 lg:col-span-7"
            >
              <p className="text-[length:var(--step-lead)] italic leading-[1.45] text-[var(--ink)]">
                “{activeLetter.quote}”
              </p>
              <footer className="mt-6 text-[length:var(--step-small)] font-semibold text-[var(--accent)]">
                {activeLetter.author} · {activeLetter.origin}
              </footer>
            </motion.blockquote>
          </div>
        </section>

        {/* SECTION 6: FAQ — Answers as Reading Text */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto grid max-w-[1340px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="faq-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.026em] text-[var(--ink)]"
              >
                Island handbook
              </h2>
              <p className="mt-4 max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                Practical details on Fulidhoo speedboats, breakfast hours, cash payments, and complimentary gear.
              </p>
            </div>

            <div className="md:columns-2 md:gap-12 lg:col-span-8">
              {KUNAA_FAQS.map((item) => (
                <p
                  key={item.question}
                  className="mb-6 break-inside-avoid text-[length:var(--step-body)] leading-[1.55] text-[var(--ink)]"
                >
                  <strong className="font-semibold text-[var(--ink)]">{item.question}</strong>{' '}
                  {item.answer}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CONTACT — Visit Card on a Photograph */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="relative w-full bg-[var(--deep)]"
        >
          <div className="relative h-[48svh] w-full overflow-hidden md:h-[82svh]">
            <img
              src="/images/kunaa-building-palms-4c674b.jpg"
              alt="Kunaa Beach Inn white three-story building framed by coconut palms on Fulidhoo"
              width={960}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1340px] px-5 pb-14 md:pointer-events-none md:absolute md:inset-0 md:flex md:items-start md:justify-end md:px-10 md:pt-14 md:pb-0">
            <div className="-mt-16 w-full bg-[var(--card)] p-7 text-[var(--ink)] md:pointer-events-auto md:mt-0 md:w-[400px] md:p-9">
              <h2
                id="visit-heading"
                className="text-[length:var(--step-lead)] font-semibold text-[var(--ink)]"
              >
                Visit Kunaa Beach Inn
              </h2>

              <address className="mt-4 not-italic text-[length:var(--step-body)] text-[var(--ink)]">
                {KUNAA_INFO.addressLine1}
                <br />
                {KUNAA_INFO.addressLine2}
              </address>

              <dl className="mt-6 space-y-2.5 text-[length:var(--step-small)] tabular-nums">
                <div className="flex justify-between gap-4">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                    <Icons8Icon name="clock" color="0f5d66" size={15} />
                    Check-in / Front desk
                  </dt>
                  <dd className="font-semibold">14:00 to 22:00 / 24h</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--muted)]">Bikini Beach & jetty</dt>
                  <dd className="font-semibold">50 m · 1-min walk</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[var(--muted)]">MLE Airport transfer</dt>
                  <dd className="font-semibold">60 to 90 min boat</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-1 text-[length:var(--step-small)] tabular-nums">
                <p className="font-semibold text-[var(--ink)]">
                  {KUNAA_INFO.phonePrimary} / {KUNAA_INFO.phoneSecondary}
                </p>
                <p className="text-[var(--muted)]">
                  <a href={`mailto:${KUNAA_INFO.email}`}>{KUNAA_INFO.email}</a>
                </p>
              </div>

              <a
                href={`https://wa.me/${KUNAA_INFO.whatsappDigits}?text=${encodeURIComponent(
                  'Hello Kunaa Beach Inn Fulidhoo, I would like to check room dates and speedboat transfers.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-teal mt-7 flex h-13 w-full items-center justify-center gap-2 bg-[var(--accent)] text-[length:var(--step-body)] font-semibold text-white"
              >
                <Icons8Icon name="chat" color="ffffff" size={18} />
                WhatsApp Kunaa Desk
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8: FOOTER — The Back of the Card */}
      <footer className="bg-[var(--deep)] px-5 py-16 text-white md:px-10 md:py-20">
        <div className="mx-auto flex max-w-[1340px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[length:var(--step-head)] font-semibold text-white">
              Kunaa Beach Inn
            </p>
            <p className="mt-2 text-[length:var(--step-small)] text-[var(--deep-muted)]">
              {KUNAA_INFO.registration} · Banafsaa Magu, Fulidhoo, Vaavu Atoll, Maldives ·{' '}
              <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
                Icons by Icons8
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[length:var(--step-small)] font-semibold">
            <a
              href={`https://wa.me/${KUNAA_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--deep-muted)] hover:text-white"
            >
              <Icons8Icon name="chat" color="cde2e4" size={15} />
              WhatsApp {KUNAA_INFO.phonePrimary}
            </a>
            <a href={`mailto:${KUNAA_INFO.email}`} className="inline-flex items-center gap-1.5 text-[var(--deep-muted)] hover:text-white">
              <Icons8Icon name="mail" color="cde2e4" size={15} />
              {KUNAA_INFO.email}
            </a>
            <a
              href={KUNAA_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--deep-muted)] hover:text-white"
            >
              <Icons8Icon name="beach" color="cde2e4" size={15} />
              Instagram {KUNAA_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
