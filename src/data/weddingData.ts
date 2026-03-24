import brideImg from '../assets/images/bride.png';
import groomImg from '../assets/images/groom.png';
import gallery1 from '../assets/images/gallery-1.png';
import gallery2 from '../assets/images/gallery-2.png';
import gallery3 from '../assets/images/gallery-3.png';
import gallery4 from '../assets/images/gallery-4.png';

export const weddingData = {
  couple: {
    bride: {
      name: 'Fatimah Azzahra',
      fullName: 'Fatimah Azzahra, S.Kom',
      photo: brideImg,
      description: 'Putri kedua dari',
      parents: 'Bapak H. Muhammad Rizki & Ibu Hj. Siti Aminah',
      childOrder: 'Putri Kedua',
    },
    groom: {
      name: 'Ahmad Fauzan',
      fullName: 'Ahmad Fauzan, S.T.',
      photo: groomImg,
      description: 'Putra pertama dari',
      parents: 'Bapak H. Abdurrahman & Ibu Hj. Nur Hasanah',
      childOrder: 'Putra Pertama',
    },
  },

  weddingDate: '2026-06-15T08:00:00',

  events: {
    akad: {
      title: 'Akad Nikah',
      date: 'Senin, 15 Juni 2026',
      time: '08:00 - 10:00 WIB',
      venue: 'Masjid Agung Al-Azhar',
      address: 'Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan',
      mapsUrl: 'https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta',
    },
    reception: {
      title: 'Resepsi',
      date: 'Senin, 15 Juni 2026',
      time: '11:00 - 14:00 WIB',
      venue: 'Balai Kartini',
      address: 'Jl. Gatot Subroto Kav. 37, Jakarta Selatan',
      mapsUrl: 'https://maps.google.com/?q=Balai+Kartini+Jakarta',
    },
  },

  loveStory: [
    {
      year: '2019',
      title: 'Pertama Bertemu',
      description:
        'Kami pertama kali bertemu di sebuah seminar teknologi di kampus. Sebuah percakapan singkat tentang kecerdasan buatan menjadi awal dari segalanya.',
    },
    {
      year: '2020',
      title: 'Mulai Dekat',
      description:
        'Di tengah pandemi, kami semakin dekat melalui obrolan daring setiap malam. Jarak justru membuat kami semakin mengenal satu sama lain.',
    },
    {
      year: '2022',
      title: 'Menjalin Hubungan',
      description:
        'Setelah dua tahun mengenal, kami memutuskan untuk menjalin hubungan serius dengan restu kedua orang tua.',
    },
    {
      year: '2025',
      title: 'Lamaran',
      description:
        'Ahmad melamar Fatimah di hadapan keluarga besar. Sebuah momen penuh haru dan kebahagiaan yang tak terlupakan.',
    },
    {
      year: '2026',
      title: 'Pernikahan',
      description:
        'Kami memantapkan langkah untuk membangun rumah tangga yang sakinah, mawaddah, wa rahmah bersama.',
    },
  ],

  gallery: [
    { src: gallery1, alt: 'Pre-wedding di taman' },
    { src: gallery2, alt: 'Pre-wedding sunset' },
    { src: gallery3, alt: 'Pre-wedding tradisional' },
    { src: gallery4, alt: 'Momen kebersamaan' },
  ],

  gifts: [
    {
      bank: 'Bank Central Asia (BCA)',
      accountNumber: '1234567890',
      accountName: 'Ahmad Fauzan',
    },
    {
      bank: 'Bank Mandiri',
      accountNumber: '0987654321',
      accountName: 'Fatimah Azzahra',
    },
  ],

  wishes: [
    {
      name: 'Budi Santoso',
      message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, wa rahmah. Barakallahu lakuma wa baraka alaikuma.',
      date: '10 Jun 2026',
    },
    {
      name: 'Dewi Lestari',
      message: 'Masya Allah, bahagia sekali melihat kalian bersanding. Semoga Allah selalu melimpahkan keberkahan dalam rumah tangga kalian.',
      date: '11 Jun 2026',
    },
    {
      name: 'Rina Kartika',
      message: 'Happy wedding dear! Semoga pernikahan kalian menjadi awal dari kebahagiaan yang tak berkesudahan. Aamiin.',
      date: '12 Jun 2026',
    },
  ],
};
