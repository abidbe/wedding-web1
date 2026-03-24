import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';
import floralDivider from '../assets/images/floral-divider.png';

export default function CoupleSection() {
  const { bride, groom } = weddingData.couple;

  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory" id="couple">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Bismillahirrahmanirrahim
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light mb-6">
            Mempelai
          </h2>
          <p className="font-sans text-warm-gray text-sm leading-relaxed max-w-md mx-auto">
            Assalamu'alaikum Warahmatullahi Wabarakatuh. Dengan memohon rahmat dan ridho Allah SWT,
            kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami.
          </p>
        </div>

        {/* Couple cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Groom */}
          <div className="text-center">
            <div className="w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden mb-8 shadow-sm border-2 border-beige">
              <img
                src={groom.photo}
                alt={groom.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-gray mb-2">
              {groom.childOrder}
            </p>
            <h3 className="font-display text-2xl md:text-3xl text-charcoal font-light mb-3">
              {groom.fullName}
            </h3>
            <p className="font-sans text-warm-gray text-sm mb-1">
              {groom.description}
            </p>
            <p className="font-sans text-charcoal-light text-sm font-light">
              {groom.parents}
            </p>
          </div>

          {/* Bride */}
          <div className="text-center">
            <div className="w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden mb-8 shadow-sm border-2 border-beige">
              <img
                src={bride.photo}
                alt={bride.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-gray mb-2">
              {bride.childOrder}
            </p>
            <h3 className="font-display text-2xl md:text-3xl text-charcoal font-light mb-3">
              {bride.fullName}
            </h3>
            <p className="font-sans text-warm-gray text-sm mb-1">
              {bride.description}
            </p>
            <p className="font-sans text-charcoal-light text-sm font-light">
              {bride.parents}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 md:mt-20 flex justify-center">
          <img src={floralDivider} alt="" className="w-48 md:w-64 opacity-50" />
        </div>
      </div>
    </SectionWrapper>
  );
}
