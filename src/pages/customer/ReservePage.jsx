import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  Phone,
  Navigation,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { SEATING_ZONES, TIME_SLOTS } from '../../data/seedData';
import { CAFE_INFO } from '../../data/cafeInfo';
import { getTodayISO, formatDateReadable } from '../../utils/formatters';
import { WhatsAppIcon } from '../../components/WhatsAppFloat';

const CAFE_WHATSAPP_NUMBER = '919748135155';

function getSlotLabel(slotId) {
  const slot = TIME_SLOTS.find((s) => s.id === slotId);
  return slot ? `${slot.label} (${slot.hours})` : slotId;
}

function getZoneLabel(zoneId) {
  const zone = SEATING_ZONES.find((z) => z.id === zoneId);
  return zone ? zone.label : zoneId;
}

function buildReservationWhatsAppUrl(reservation) {
  const lines = [
    `*New Table Reservation — ${CAFE_INFO.name}*`,
    '',
    `*Reference ID:* ${reservation.id}`,
    `*Guest Name:* ${reservation.guestName}`,
    `*Phone:* ${reservation.phone}`,
    `*Date:* ${formatDateReadable(reservation.date)}`,
    `*Time Slot:* ${getSlotLabel(reservation.timeSlot)}`,
    `*Seating Zone:* ${getZoneLabel(reservation.seatingZone)}`,
    `*Party Size:* ${reservation.partySize} ${reservation.partySize === 1 ? 'Guest' : 'Guests'}`,
  ];

  if (reservation.occasion) {
    lines.push(`*Special Occasion / Note:* ${reservation.occasion}`);
  }

  lines.push('', 'Please confirm my table reservation. Thank you!');

  return `https://wa.me/${CAFE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export default function ReservePage() {
  const [searchParams] = useSearchParams();
  const initialZone = searchParams.get('zone') || SEATING_ZONES[0].id;

  const { createReservation } = useCafe();

  const [date, setDate] = useState(getTodayISO());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1].id);
  const [partySize, setPartySize] = useState(2);
  const [seatingZone, setSeatingZone] = useState(initialZone);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = createReservation({
      date,
      timeSlot,
      partySize,
      seatingZone,
      guestName,
      phone,
      occasion,
    });
    if (res.reservation) {
      setConfirmedReservation(res.reservation);
      const waUrl = buildReservationWhatsAppUrl(res.reservation);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const confirmationWhatsAppUrl = confirmedReservation
    ? buildReservationWhatsAppUrl(confirmedReservation)
    : '#';

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#1E130D]">
      {/* Full-Bleed Background Photo Behind Form Cards */}
      <img
        src="/images/hero-glasshouse-night.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#160D08]/82 via-[#1A100B]/74 to-[#160D08]/86"
      />

      {confirmedReservation ? (
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div
            key="reservation-confirmation"
            data-scroll-reveal
            className="is-revealed"
          >
            <div className="reservation-confirmation ticket-card bg-[#F2EAE0]/96 backdrop-blur-md rounded-3xl border border-[#B8860B]/35 shadow-2xl p-8 sm:p-12 text-center space-y-7">
              <div className="w-16 h-16 rounded-full bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                  Table Reserved
                </p>
                <h1 className="ticket-id font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
                  {confirmedReservation.id}
                </h1>
                <p className="text-sm text-[#4A3525]/85">
                  We look forward to welcoming you,{' '}
                  <span className="font-semibold text-[#2C1E16]">
                    {confirmedReservation.guestName}
                  </span>
                  .
                </p>
              </div>

              <div aria-hidden="true" className="ticket-divider" />

              <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#B8860B]/15 text-left grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#4A3525]/75">Date</p>
                  <p className="font-semibold">{formatDateReadable(confirmedReservation.date)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#4A3525]/75">Time Slot</p>
                  <p className="font-semibold">{getSlotLabel(confirmedReservation.timeSlot)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#4A3525]/75">Seating Zone</p>
                  <p className="font-semibold">{getZoneLabel(confirmedReservation.seatingZone)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#4A3525]/75">Party Size</p>
                  <p className="font-semibold">{confirmedReservation.partySize} Guests</p>
                </div>
                {confirmedReservation.occasion && (
                  <div className="col-span-2">
                    <p className="text-xs text-[#4A3525]/75">Special Note</p>
                    <p className="font-medium italic">{confirmedReservation.occasion}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center pt-2">
                <a
                  href={confirmationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Send Details on WhatsApp
                </a>
                <Link
                  to="/menu"
                  className="px-6 py-3 rounded-full bg-[#FAF6F0] hover:bg-[#E8DAC6] text-[#2C1E16] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Explore Menu
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedReservation(null);
                    setGuestName('');
                    setPhone('');
                    setOccasion('');
                  }}
                  className="px-6 py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Make Another Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div data-scroll-reveal className="max-w-2xl">
            <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#F2EAE0] font-semibold mb-1.5">
              Table &amp; Seat Reservations
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF6F0]">
              Reserve Your Corner at La Letizia
            </h1>
            <p className="text-sm text-[#FAF6F0]/85 mt-1.5">
              Choose your preferred seating zone and time window, and send your booking
              directly on WhatsApp for quick confirmation.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            data-scroll-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {/* Left: Selection Controls */}
            <div className="lg:col-span-7 bg-[#F2EAE0]/95 backdrop-blur-md rounded-3xl border border-[#B8860B]/25 p-7 sm:p-9 space-y-7 shadow-xl">
              {/* Date & Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#2C1E16]" />
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    min={getTodayISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm font-medium focus:outline-none focus:border-[#C86D51]"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-2">
                    <Users className="w-3.5 h-3.5 text-[#2C1E16]" />
                    Party Size
                  </label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm font-medium focus:outline-none focus:border-[#C86D51]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Time Slot Pills */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-[#2C1E16]" />
                  Time Slot
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setTimeSlot(slot.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16] shadow-xs'
                            : 'bg-[#FAF6F0]/80 text-[#2C1E16] border-[#B8860B]/15 hover:bg-[#FAF6F0]'
                        }`}
                      >
                        <p className="text-sm font-semibold">{slot.label}</p>
                        <p
                          className={`text-xs ${
                            active ? 'text-[#2C1E16]/75' : 'text-[#4A3525]/75'
                          }`}
                        >
                          {slot.hours}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seating Zone */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-2.5">
                  <MapPin className="w-3.5 h-3.5 text-[#2C1E16]" />
                  Seating Zone
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SEATING_ZONES.map((zone) => {
                    const active = seatingZone === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSeatingZone(zone.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#FAF6F0] text-[#2C1E16] border-[#2C1E16] shadow-xs'
                            : 'bg-[#FAF6F0]/80 border-[#B8860B]/15 text-[#2C1E16] hover:bg-[#FAF6F0]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm">{zone.label}</span>
                        </div>
                        <p
                          className={`text-xs mt-1 ${
                            active ? 'text-[#2C1E16]/75' : 'text-[#4A3525]/75'
                          }`}
                        >
                          {zone.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Guest Details */}
            <div className="lg:col-span-5 bg-[#F2EAE0]/95 backdrop-blur-md rounded-3xl border border-[#B8860B]/25 p-7 sm:p-9 space-y-6 shadow-xl">
              <h2 className="font-serif text-xl font-semibold text-[#2C1E16]">
                Guest Details
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g., Aarav Sen"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98300 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1.5">
                  Special Occasion / Note
                </label>
                <textarea
                  rows={3}
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  placeholder="Birthday celebration, quiet corner, rooftop table..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] shadow-sm cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Confirm &amp; Send via WhatsApp
              </button>

              <div className="pt-4 border-t border-[#B8860B]/15 space-y-2 text-xs text-[#4A3525]/85">
                <p className="font-semibold text-[#2C1E16]">{CAFE_INFO.name}</p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#2C1E16] shrink-0 mt-0.5" />
                  <span>{CAFE_INFO.address}</span>
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2C1E16] hover:text-[#C86D51] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#2C1E16]" />
                    {CAFE_INFO.phone}
                  </a>
                  <a
                    href={CAFE_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2C1E16] hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get directions
                  </a>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
