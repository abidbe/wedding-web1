import floralDivider from '../assets/images/floral-divider.png';

export default function FooterSection() {
  return (
    <footer className="py-20 md:py-28 px-6 bg-ivory text-center">
      <div className="max-w-lg mx-auto">
        <img src={floralDivider} alt="" className="w-48 md:w-56 opacity-40 mx-auto mb-10" />

        <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-4">
          Terima kasih atas doa dan restu Anda
        </p>

        <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light mb-2">
          Ahmad & Fatimah
        </h2>

        <div className="w-10 h-px bg-gold mx-auto my-6" />

        <p className="font-sans text-xs text-warm-gray-light tracking-wider">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
          pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya,
          dan dijadikan-Nya di antaramu rasa kasih dan sayang."
        </p>
        <p className="mt-3 font-sans text-xs text-gold tracking-wider">
          — QS. Ar-Rum: 21
        </p>

        <div className="mt-12 pt-6 border-t border-beige">
          <p className="font-sans text-[10px] text-warm-gray-light tracking-wider uppercase">
            Made with ♡
          </p>
        </div>
      </div>
    </footer>
  );
}
