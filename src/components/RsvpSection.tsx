import { useState } from 'react';
import SectionWrapper from './SectionWrapper';

export default function RsvpSection() {
  const [formData, setFormData] = useState({
    name: '',
    attendance: '',
    guests: '1',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    console.log('RSVP submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses =
    'w-full px-4 py-3 bg-white border border-beige rounded-sm font-sans text-sm text-charcoal placeholder:text-warm-gray-light focus:outline-none focus:border-gold transition-colors duration-300';

  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory-dark" id="rsvp">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Konfirmasi Kehadiran
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light mb-4">
            RSVP
          </h2>
          <p className="font-sans text-sm text-warm-gray">
            Mohon konfirmasi kehadiran Anda sebelum 1 Juni 2026
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12 bg-white/70 border border-beige rounded-sm">
            <p className="font-display text-2xl text-charcoal font-light mb-2">Terima Kasih!</p>
            <p className="font-sans text-sm text-warm-gray">
              Konfirmasi Anda telah kami terima.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-sans text-xs tracking-[0.15em] uppercase text-warm-gray mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Masukkan nama Anda"
                className={inputClasses}
              />
            </div>

            <div>
              <label className="block font-sans text-xs tracking-[0.15em] uppercase text-warm-gray mb-3">
                Kehadiran
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    required
                    onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                    className="w-4 h-4 accent-gold"
                  />
                  <span className="font-sans text-sm text-charcoal-light">Hadir</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                    className="w-4 h-4 accent-gold"
                  />
                  <span className="font-sans text-sm text-charcoal-light">Tidak Hadir</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block font-sans text-xs tracking-[0.15em] uppercase text-warm-gray mb-2">
                Jumlah Tamu
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className={inputClasses + ' cursor-pointer'}
              >
                <option value="1">1 Orang</option>
                <option value="2">2 Orang</option>
                <option value="3">3 Orang</option>
                <option value="4">4 Orang</option>
                <option value="5">5 Orang</option>
              </select>
            </div>

            <div>
              <label className="block font-sans text-xs tracking-[0.15em] uppercase text-warm-gray mb-2">
                Ucapan & Doa
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tulis ucapan dan doa untuk mempelai..."
                className={inputClasses + ' resize-none'}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gold text-ivory font-sans text-xs tracking-[0.25em] uppercase
                hover:bg-gold-light hover:text-charcoal transition-all duration-400 cursor-pointer"
            >
              Kirim Konfirmasi
            </button>
          </form>
        )}
      </div>
    </SectionWrapper>
  );
}
