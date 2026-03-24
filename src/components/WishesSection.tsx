import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';

interface WishCardProps {
  name: string;
  message: string;
  date: string;
}

function WishCard({ name, message, date }: WishCardProps) {
  return (
    <div className="bg-white/70 border border-beige rounded-sm p-6">
      <p className="font-sans text-sm text-charcoal-light leading-relaxed mb-4 italic">
        "{message}"
      </p>
      <div className="flex items-center justify-between">
        <p className="font-display text-base text-charcoal">{name}</p>
        <p className="font-sans text-xs text-warm-gray-light">{date}</p>
      </div>
    </div>
  );
}

export default function WishesSection() {
  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory-dark" id="wishes">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Ucapan & Doa
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light">
            Doa Restu
          </h2>
        </div>

        <div className="space-y-4">
          {weddingData.wishes.map((wish, index) => (
            <WishCard key={index} {...wish} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
