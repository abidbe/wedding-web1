import { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';
import { HiOutlineClipboardDocument, HiCheck } from 'react-icons/hi2';

interface GiftCardProps {
  bank: string;
  accountNumber: string;
  accountName: string;
}

function GiftCard({ bank, accountNumber, accountName }: GiftCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = accountNumber;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white/70 border border-beige rounded-sm p-8 text-center">
      <p className="font-sans text-xs tracking-[0.15em] uppercase text-warm-gray mb-1">{bank}</p>
      <p className="font-sans text-sm text-warm-gray-light mb-4">a.n. {accountName}</p>

      <div className="flex items-center justify-center gap-3">
        <span className="font-display text-xl md:text-2xl text-charcoal tracking-wider">
          {accountNumber}
        </span>
        <button
          onClick={copyToClipboard}
          className="p-2 text-warm-gray hover:text-gold transition-colors duration-300 cursor-pointer"
          title="Salin nomor rekening"
        >
          {copied ? (
            <HiCheck className="w-5 h-5 text-green-600" />
          ) : (
            <HiOutlineClipboardDocument className="w-5 h-5" />
          )}
        </button>
      </div>

      {copied && (
        <p className="mt-2 font-sans text-xs text-gold animate-pulse">Nomor rekening disalin!</p>
      )}
    </div>
  );
}

export default function GiftSection() {
  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory" id="gift">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
            Hadiah Pernikahan
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light mb-4">
            Amplop Digital
          </h2>
          <p className="font-sans text-sm text-warm-gray leading-relaxed max-w-sm mx-auto">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
            Namun jika Anda ingin memberikan tanda kasih, kami menyediakan amplop digital berikut.
          </p>
        </div>

        <div className="space-y-4">
          {weddingData.gifts.map((gift, index) => (
            <GiftCard key={index} {...gift} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
