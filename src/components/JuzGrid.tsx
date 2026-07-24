import React, { useState } from 'react';
import { CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { Santri } from '../types/database';

interface JuzGridProps {
  santri: Santri;
}

// Surah metadata for each Juz to make the interactive modal authentic
const JUZ_METADATA: Record<number, { surah: string; deskripsi: string }> = {
  1: { surah: 'Al-Fatihah & Al-Baqarah (1-141)', deskripsi: 'Pondasi keimanan, kisah penciptaan Nabi Adam AS, dan hukum syariat dasar.' },
  2: { surah: 'Al-Baqarah (142-252)', deskripsi: 'Perubahan kiblat, puasa Ramadhan, haji, dan kisah Thalut & Jalut.' },
  3: { surah: 'Al-Baqarah (253-286) & Ali \'Imran (1-92)', deskripsi: 'Ayat Kursi, larangan riba, dan keteguhan keluarga Ali \'Imran.' },
  4: { surah: 'Ali \'Imran (93-200) & An-Nisa (1-23)', deskripsi: 'Pelajaran Perang Uhud, hak anak yatim, dan hukum waris.' },
  5: { surah: 'An-Nisa (24-147)', deskripsi: 'Keharmonisan rumah tangga, keadilan hukum, dan perlindungan kaum dhuafa.' },
  6: { surah: 'An-Nisa (148-176) & Al-Ma\'idah (1-81)', deskripsi: 'Makanan halal, wudhu dan tayamum, serta ketetapan perjanjian.' },
  7: { surah: 'Al-Ma\'idah (82-120) & Al-An\'am (1-110)', deskripsi: 'Kisah mukjizat Nabi Isa AS dan dalil tauhid kemahakuasaan Allah.' },
  8: { surah: 'Al-An\'am (111-165) & Al-A\'raf (1-87)', deskripsi: 'Wasiat sepuluh ajaran tauhid dan kisah Nabi Adam vs Iblis.' },
  9: { surah: 'Al-A\'raf (88-206) & Al-Anfal (1-40)', deskripsi: 'Kisah Nabi Musa AS dan Fir\'aun, serta hukum pembagian ghanimah.' },
  10: { surah: 'Al-Anfal (41-75) & At-Taubah (1-92)', deskripsi: 'Pelajaran Perang Badar dan kesucian niat dalam berjuang.' },
  11: { surah: 'At-Taubah (93-129), Yunus & Hud (1-5)', deskripsi: 'Kisah tobat tiga sahabat dan keteguhan para Rasul.' },
  12: { surah: 'Hud (6-123) & Yusuf (1-52)', deskripsi: 'Kisah kesabaran Nabi Nuh, Hud, Shalih, dan keindahan kisah Nabi Yusuf AS.' },
  13: { surah: 'Yusuf (53-111), Ar-Ra\'d & Ibrahim', deskripsi: 'Puncak ketabahan Nabi Yusuf, guruh bertasbih, dan doa Nabi Ibrahim AS.' },
  14: { surah: 'Al-Hijr & An-Nahl', deskripsi: 'Penjagaan Al-Qur\'an oleh Allah dan limpahan nikmat lebah serta alam semesta.' },
  15: { surah: 'Al-Isra\' & Al-Kahf (1-74)', deskripsi: 'Peristiwa Isra\' Mi\'raj dan kisah pemuda Ashabul Kahfi yang berlindung di gua.' },
  16: { surah: 'Al-Kahf (75-110), Maryam & Thaha', deskripsi: 'Kisah Nabi Musa dan Khidr, kelahiran Nabi Isa, dan seruan dakwah Nabi Musa.' },
  17: { surah: 'Al-Anbiya\' & Al-Hajj', deskripsi: 'Kisah para Nabi berdoa dalam kesusahan dan syariat ibadah Haji akbar.' },
  18: { surah: 'Al-Mu\'minun, An-Nur & Al-Furqan (1-20)', deskripsi: 'Karakteristik orang beriman yang beruntung dan hukum kesucian kehormatan.' },
  19: { surah: 'Al-Furqan (21-77), Asy-Syu\'ara & An-Naml (1-55)', deskripsi: 'Sifat Ibadurrahman dan mukjizat Nabi Sulaiman memahami bahasa semut.' },
  20: { surah: 'An-Naml (56-93), Al-Qashash & Al-\'Ankabut (1-45)', deskripsi: 'Kisah masa kecil Nabi Musa dan perumpamaan rumah laba-laba.' },
  21: { surah: 'Al-\'Ankabut (46-69), Ar-Rum, Luqman, As-Sajdah & Al-Ahzab (1-30)', deskripsi: 'Nasihat bijak Luqman Al-Hakim kepada putranya.' },
  22: { surah: 'Al-Ahzab (31-73), Saba\' & Fathir (1-45)', deskripsi: 'Teladan Rasulullah SAW dan kemuliaan penciptaan malaikat bersayap.' },
  23: { surah: 'Yasin, Ash-Shaffat, Shad & Az-Zumar (1-31)', deskripsi: 'Jantung Al-Qur\'an (Surah Yasin) dan kepatuhan Nabi Ismail disembelih.' },
  24: { surah: 'Az-Zumar (32-75), Ghafir & Fushshilat (1-46)', deskripsi: 'Pintu ampunan Allah seluas langit dan bumi, serta doa para malaikat pemikul \'Arsy.' },
  25: { surah: 'Fushshilat (47-54), Asy-Syura, Az-Zukhruf, Ad-Dukhan & Al-Jatsiyah', deskripsi: 'Musyawarah kaum mukmin dan keagungan wahyu Al-Qur\'an.' },
  26: { surah: 'Al-Ahqaf, Muhammad, Al-Fath, Al-Hujurat & Qaf', deskripsi: 'Kemenangan nyata (Fathun Mubin) dan adab mulia bermasyarakat dalam Surah Al-Hujurat.' },
  27: { surah: 'Adz-Dzariyat, Ath-Thur, An-Najm, Al-Qamar, Ar-Rahman & Al-Waqi\'ah', deskripsi: 'Kenikmatan surga, Surah Ar-Rahman, dan golongan orang terdepan (As-Sabiqun).' },
  28: { surah: 'Al-Mujadilah s.d. At-Tahrim', deskripsi: 'Hukum keluarga muslim, ukhuwah islamiyah, dan sifat munafik.' },
  29: { surah: 'Al-Mulk s.d. Al-Mursalat (Juz Tabarak)', deskripsi: 'Surah Al-Mulk penyelamat siksa kubur, perjuangan dakwah Nabi Nuh, dan hari Kiamat.' },
  30: { surah: 'An-Naba\' s.d. An-Nas (Juz \'Amma)', deskripsi: 'Berita besar hari kebangkitan, Surah-surah pendek Makkiyah yang sangat merdu.' }
};

export const JuzGrid: React.FC<JuzGridProps> = ({ santri }) => {
  const [selectedJuz, setSelectedJuz] = useState<number | null>(null);

  const completedCount = santri.juz_selesai;
  const inProgressJuz = completedCount < 30 ? completedCount + 1 : 30;
  const percentage = Math.round((completedCount / 30) * 100);

  return (
    <div className="bg-white rounded-2xl p-5 md:p-6 border border-emerald-100 shadow-sm">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-50">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-800">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-800">Peta Progress Hafalan 30 Juz</h3>
              <p className="text-xs text-slate-500">Visual interaktif capaian hafalan Al-Qur'an santri</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-emerald-50/80 px-4 py-2 rounded-xl border border-emerald-100">
          <div>
            <div className="text-xs text-emerald-800 font-medium">Capaian Saat Ini</div>
            <div className="text-xl font-extrabold text-emerald-900">
              {completedCount} <span className="text-xs font-semibold text-emerald-700">/ 30 Juz</span>
            </div>
          </div>
          <div className="h-9 w-[1px] bg-emerald-200" />
          <div className="text-right">
            <div className="text-xs text-amber-800 font-medium">Persentase</div>
            <div className="text-xl font-extrabold text-amber-600">{percentage}%</div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 my-4 text-xs font-medium text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-emerald-700 shadow-sm inline-block" />
          <span>Selesai & Mutqin ({completedCount} Juz)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-amber-500 shadow-sm inline-block animate-pulse" />
          <span>Sedang Berjalan (Juz {inProgressJuz})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-200 inline-block" />
          <span>Belum Dimulai ({30 - completedCount - (completedCount < 30 ? 1 : 0)} Juz)</span>
        </div>
      </div>

      {/* 30 Juz Interactive Grid */}
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2.5 pt-2">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => {
          const isCompleted = juzNum <= completedCount;
          const isInProgress = juzNum === inProgressJuz && completedCount < 30;

          let btnClass = 'bg-slate-50 border-slate-200 text-slate-500 hover:border-emerald-300';
          if (isCompleted) {
            btnClass = 'bg-emerald-700 border-emerald-800 text-white font-bold shadow-sm hover:bg-emerald-800';
          } else if (isInProgress) {
            btnClass = 'bg-amber-500 border-amber-600 text-white font-bold ring-2 ring-amber-300 ring-offset-1 animate-pulse';
          }

          return (
            <button
              key={juzNum}
              onClick={() => setSelectedJuz(juzNum)}
              title={`Klik untuk rincian Juz ${juzNum}`}
              className={`relative flex flex-col items-center justify-center py-3 px-1 rounded-xl border transition-all transform hover:scale-105 active:scale-95 cursor-pointer ${btnClass}`}
            >
              <span className="text-[10px] uppercase tracking-wider opacity-80">Juz</span>
              <span className="text-base font-extrabold">{juzNum}</span>
              {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-200 mt-0.5" />}
              {isInProgress && <Clock className="w-3 h-3 text-amber-100 mt-0.5" />}
            </button>
          );
        })}
      </div>

      {/* Modal Detail for Selected Juz */}
      {selectedJuz && (
        <div className="mt-5 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 animate-fadeIn">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-800 text-white font-bold text-sm">
                {selectedJuz}
              </span>
              <div>
                <h4 className="font-bold text-slate-800">
                  Rincian Juz {selectedJuz}: {JUZ_METADATA[selectedJuz]?.surah}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  {JUZ_METADATA[selectedJuz]?.deskripsi}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedJuz(null)}
              className="text-xs text-slate-400 hover:text-slate-700 bg-white px-2 py-1 rounded border border-slate-200"
            >
              Tutup
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-emerald-200/60 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-600">Status Capaian:</span>
              {selectedJuz <= completedCount ? (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Selesai & Telah Disetorkan (Mutqin)
                </span>
              ) : selectedJuz === inProgressJuz ? (
                <span className="inline-flex items-center gap-1 font-semibold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  <Clock className="w-3.5 h-3.5" /> Sedang Ditempuh Bulan Ini
                </span>
              ) : (
                <span className="font-semibold text-slate-500 bg-slate-200 px-2.5 py-0.5 rounded-full">
                  Belum Dimulai
                </span>
              )}
            </div>
            <div className="text-slate-500 italic">
              Evaluator: Ustadz Ahmad Fauzi, Al-Hafidz
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
