import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';
import { HiOutlineMapPin, HiOutlineClock, HiOutlineCalendar } from 'react-icons/hi2';

interface EventCardProps {
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
}

function EventCard({ title, date, time, venue, address, mapsUrl }: EventCardProps) {
  return (
    <div className="bg-white/70 backdrop-blur-sm border border-beige rounded-sm p-8 md:p-10 text-center">
      <h3 className="font-display text-2xl md:text-3xl text-charcoal font-light mb-6">
        {title}
      </h3>
      <div className="w-10 h-px bg-gold mx-auto mb-6" />

      <div className="space-y-4">
        <div className="flex items-center justify-center gap-3 text-warm-gray">
          <HiOutlineCalendar className="w-4 h-4 text-gold flex-shrink-0" />
          <span className="font-sans text-sm">{date}</span>
        </div>
        <div className="flex items-center justify-center gap-3 text-warm-gray">
          <HiOutlineClock className="w-4 h-4 text-gold flex-shrink-0" />
          <span className="font-sans text-sm">{time}</span>
        </div>
        <div className="flex items-start justify-center gap-3 text-warm-gray">
          <HiOutlineMapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-sans text-sm font-medium text-charcoal-light">{venue}</p>
            <p className="font-sans text-xs text-warm-gray-light mt-1">{address}</p>
          </div>
        </div>
      </div>

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 border border-gold text-gold
          font-sans text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-ivory
          transition-all duration-400"
      >
        <HiOutlineMapPin className="w-3.5 h-3.5" />
        Buka Maps
      </a>
    </div>
  );
}

export default function EventSection() {
  const { akad, reception } = weddingData.events;

  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory" id="event">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Waktu & Tempat
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light">
            Acara Pernikahan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <EventCard {...akad} />
          <EventCard {...reception} />
        </div>
      </div>
    </SectionWrapper>
  );
}
