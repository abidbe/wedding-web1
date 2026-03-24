import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';
import { useInView } from 'react-intersection-observer';

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  index: number;
}

function TimelineItem({ year, title, description, index }: TimelineItemProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`relative pl-12 md:pl-16 pb-12 last:pb-0 transition-all duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline line */}
      <div className="absolute left-[7px] top-3 bottom-0 w-px bg-beige-dark last:hidden" />

      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-gold bg-ivory" />

      {/* Content */}
      <p className="font-sans text-xs tracking-[0.25em] uppercase text-gold mb-1.5">{year}</p>
      <h4 className="font-display text-xl md:text-2xl text-charcoal font-light mb-2">{title}</h4>
      <p className="font-sans text-sm text-warm-gray leading-relaxed">{description}</p>
    </div>
  );
}

export default function LoveStorySection() {
  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory-dark" id="love-story">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Cerita Kami
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light">
            Love Story
          </h2>
        </div>

        <div>
          {weddingData.loveStory.map((item, index) => (
            <TimelineItem key={item.year} index={index} {...item} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
