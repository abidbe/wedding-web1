import { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - new Date().getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function TimeBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center px-4 sm:px-6">
      <div className="font-display text-4xl sm:text-5xl md:text-6xl text-charcoal font-light leading-none">
        {String(value).padStart(2, '0')}
      </div>
      <div className="mt-2 font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase text-warm-gray">
        {label}
      </div>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(weddingData.weddingDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingData.weddingDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory-dark" id="countdown">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
          Menghitung Hari
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light mb-4">
          Menuju Hari Bahagia
        </h2>
        <div className="w-12 h-px bg-gold mx-auto mb-12" />

        <div className="flex justify-center items-start">
          <TimeBlock value={timeLeft.days} label="Hari" />
          <div className="font-display text-3xl sm:text-4xl text-gold mt-1 px-1">:</div>
          <TimeBlock value={timeLeft.hours} label="Jam" />
          <div className="font-display text-3xl sm:text-4xl text-gold mt-1 px-1">:</div>
          <TimeBlock value={timeLeft.minutes} label="Menit" />
          <div className="font-display text-3xl sm:text-4xl text-gold mt-1 px-1">:</div>
          <TimeBlock value={timeLeft.seconds} label="Detik" />
        </div>
      </div>
    </SectionWrapper>
  );
}
