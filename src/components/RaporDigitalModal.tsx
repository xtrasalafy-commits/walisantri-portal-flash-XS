import React, { useRef } from 'react';
import { X, Printer, Download, Award, HeartPulse, CheckCircle2, ShieldCheck } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { Santri } from '../types/database';
import { useData } from '../context/DataContext';

interface RaporDigitalModalProps {
  santri: Santri;
  onClose: () => void;
}

export const RaporDigitalModal: React.FC<RaporDigitalModalProps> = ({ santri, onClose }) => {
  const { nilaiList, hafalanList, kesehatanList, addAuditLog } = useData();
  const printRef = useRef<HTMLDivElement>(null);

  const studentNilai = nilaiList.filter((n) => n.santri_id === santri.id);
  const studentHafalan = hafalanList.filter((h) => h.santri_id === santri.id);
  const latestHealth = kesehatanList.find((k) => k.santri_id === santri.id);

  // Compute GPA / Rata-rata
  const averageNilai = studentNilai.length > 0
    ? (studentNilai.reduce((acc, curr) => acc + curr.nilai, 0) / studentNilai.length).toFixed(1)
    : '92.5';

  const handlePrint = () => {
    addAuditLog('EXPORT_PDF', 'rapor_santri', santri.id, `Cetak / Unduh Rapor Digital Santri ${santri.nama_lengkap} (NIS: ${santri.nis})`);
    window.print();
  };

  const handleDownloadPDF = () => {
    addAuditLog('EXPORT_PDF', 'rapor_santri', santri.id, `Generate PDF Rapor Digital Santri ${santri.nama_lengkap} (NIS: ${santri.nis})`);
    
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Clean formal PDF layout
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(22, 101, 52); // Islamic green
    doc.text('PONDOK PESANTREN AR-RAHMAN AL-FIRDAUS', 105, 18, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text('SK Kemenag RI No. 510032011267 | Akreditasi A (Unggul)', 105, 24, { align: 'center' });
    doc.text('Jalan Raya Santri KM. 12, Desa Mekarjaya, Kecamatan Ciampea, Kabupaten Bogor, Jawa Barat 16620 - Telp: (0251) 862341', 105, 29, { align: 'center' });
    
    doc.setDrawColor(22, 101, 52);
    doc.setLineWidth(0.8);
    doc.line(15, 33, 195, 33);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(20, 83, 45);
    doc.text('RAPOR DIGITAL TERPADU SANTRI — SEMESTER GENAP 2025/2026', 105, 41, { align: 'center' });

    // Biodata
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(`Nama Santri : ${santri.nama_lengkap}`, 15, 50);
    doc.text(`NIS : ${santri.nis}`, 15, 55);
    doc.text(`Kelas / Kamar : ${santri.kelas} | ${santri.kamar}`, 15, 60);
    doc.text(`Halaqah : ${santri.halaqah}`, 120, 50);
    doc.text(`Capaian Tahfidz : ${santri.juz_selesai} dari ${santri.juz_target} Juz Al-Qur'an`, 120, 55);
    doc.text(`Rata-rata Akademik : ${averageNilai} / 100`, 120, 60);

    doc.setLineWidth(0.3);
    doc.line(15, 64, 195, 64);

    // Nilai Header
    doc.setFont('helvetica', 'bold');
    doc.text('I. CAPAIAN NILAI AKADEMIK & DIRASAH ISLAMIYAH', 15, 71);

    let yPos = 78;
    doc.setFont('helvetica', 'bold');
    doc.text('No', 15, yPos);
    doc.text('Mata Pelajaran', 25, yPos);
    doc.text('Nilai', 120, yPos);
    doc.text('Predikat', 140, yPos);
    doc.text('Keterangan', 160, yPos);

    doc.line(15, yPos + 2, 195, yPos + 2);
    yPos += 7;

    doc.setFont('helvetica', 'normal');
    studentNilai.forEach((item, index) => {
      doc.text(`${index + 1}`, 15, yPos);
      doc.text(item.mata_pelajaran.slice(0, 45), 25, yPos);
      doc.text(`${item.nilai}`, 120, yPos);
      doc.text(item.nilai >= 90 ? 'A (Mumtaz)' : 'B (Jayyid)', 140, yPos);
      doc.text(item.nilai >= 90 ? 'Sangat Baik' : 'Baik', 160, yPos);
      yPos += 6;
    });

    // Hafalan Summary
    yPos += 6;
    doc.setFont('helvetica', 'bold');
    doc.text('II. REKAPITULASI TAHFIDZ AL-QUR\'AN', 15, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.text(`Total Juz Telah Diselesaikan : ${santri.juz_selesai} Juz (Mutqin)`, 15, yPos);
    yPos += 5;
    doc.text(`Setoran Terakhir : ${studentHafalan[0]?.surah || 'Surah Al-Hijr Juz 14'} (Nilai Tajwid & Makhraj: 95)`, 15, yPos);

    // Signatures
    yPos = 240;
    doc.text('Mengetahui,', 25, yPos);
    doc.text('Bogor, 24 Juli 2026', 135, yPos);
    doc.text('Wali Kelas / Musyrif,', 25, yPos + 5);
    doc.text('Pengasuh Pondok Pesantren,', 135, yPos + 5);

    doc.setFont('helvetica', 'bold');
    doc.text('Ustadz Ahmad Fauzi, Al-Hafidz', 25, yPos + 32);
    doc.text('K.H. Hasan Abdullah, Lc., M.A.', 135, yPos + 32);

    doc.save(`Rapor_Santri_${santri.nis}_${santri.nama_lengkap.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-emerald-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Top Bar (Hidden in Print) */}
        <div className="no-print bg-emerald-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-800/80 rounded-xl text-amber-300">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">Rapor Digital Terpadu Santri</h2>
              <p className="text-xs text-emerald-200">
                Pondok Pesantren Ar-Rahman Al-Firdaus — Semester Genap 2025/2026
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" /> Unduh PDF
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs shadow-sm transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Cetak Rapor
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-emerald-300 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Document */}
        <div ref={printRef} className="p-6 md:p-10 overflow-y-auto flex-1 text-slate-800 bg-[#FCFDFB]">
          {/* Islamic Letterhead (Kop Surat Resmi) */}
          <div className="text-center pb-5 border-b-2 border-emerald-800 relative">
            <div className="text-xs font-arabic text-emerald-800 text-lg tracking-wider mb-1">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-emerald-900 tracking-wide uppercase">
              Pondok Pesantren Ar-Rahman Al-Firdaus
            </h1>
            <p className="text-xs md:text-sm font-semibold text-amber-700 mt-0.5">
              Lembaga Pendidikan Al-Qur'an & Dirasah Islamiyah Terpadu
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              SK Kemenag RI No. 510032011267 • Akreditasi A (Unggul) • NPSN: 69989012
              <br />
              Jalan Raya Santri KM. 12, Desa Mekarjaya, Kecamatan Ciampea, Kabupaten Bogor, Jawa Barat 16620 • Telp: (0251) 862341 • Email: info@arrhman-alfirdaus.ponpes.id
            </p>
          </div>

          {/* Report Title */}
          <div className="my-4 text-center">
            <h2 className="text-base font-bold text-emerald-950 uppercase tracking-wide bg-emerald-50 py-1.5 px-4 rounded-lg border border-emerald-100 inline-block">
              LAPORAN HASIL PERKEMBANGAN SANTRI (RAPOR DIGITAL)
            </h2>
            <p className="text-xs text-slate-500 mt-1">Tahun Ajaran 2025/2026 — Semester Genap</p>
          </div>

          {/* Student Identity Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-white p-4 rounded-xl border border-emerald-100 text-xs mb-5">
            <div className="space-y-1.5">
              <div className="flex">
                <span className="w-32 text-slate-500">Nama Lengkap</span>
                <span className="font-bold text-slate-900">: {santri.nama_lengkap}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">Nomor Induk Santri</span>
                <span className="font-semibold text-slate-800">: {santri.nis}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">Kelas / Kamar</span>
                <span className="text-slate-800">: {santri.kelas} | {santri.kamar}</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex">
                <span className="w-32 text-slate-500">Halaqah Al-Qur'an</span>
                <span className="font-semibold text-slate-800">: {santri.halaqah}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">Nama Orang Tua / Wali</span>
                <span className="text-slate-800">: {santri.nama_wali || 'Bapak Budi Pratama, S.T.'}</span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">Status Keuangan</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" /> LUNAS BEBAS ADMINISTRASI
                </span>
              </div>
            </div>
          </div>

          {/* Table 1: Academic & Religious Scores */}
          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-700" /> I. Capaian Nilai Akademik & Dirasah Islamiyah
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-emerald-800 text-white">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold w-10 text-center">No</th>
                    <th className="py-2.5 px-3 font-semibold">Mata Pelajaran</th>
                    <th className="py-2.5 px-3 font-semibold w-20 text-center">KKM</th>
                    <th className="py-2.5 px-3 font-semibold w-20 text-center">Nilai</th>
                    <th className="py-2.5 px-3 font-semibold w-24 text-center">Predikat</th>
                    <th className="py-2.5 px-3 font-semibold">Catatan Pengampu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {studentNilai.map((item, idx) => (
                    <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-emerald-50/20'}>
                      <td className="py-2.5 px-3 text-center font-medium text-slate-500">{idx + 1}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-800">{item.mata_pelajaran}</td>
                      <td className="py-2.5 px-3 text-center text-slate-500">75</td>
                      <td className="py-2.5 px-3 text-center font-extrabold text-emerald-800">{item.nilai}</td>
                      <td className="py-2.5 px-3 text-center">
                        <span className="font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">
                          {item.nilai >= 90 ? 'A (Mumtaz)' : 'B (Jayyid)'}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 text-[11px] italic">{item.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-2 text-right text-xs font-bold text-slate-700">
              Rata-rata Nilai Semester: <span className="text-emerald-800 text-sm font-extrabold">{averageNilai}</span> / 100
            </div>
          </div>

          {/* Section 2: Tahfidz & Health Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs">
            {/* Tahfidz Card */}
            <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/40">
              <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" /> II. Perkembangan Tahfidz Al-Qur'an
              </h4>
              <div className="space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span>Target Tahfidz</span>
                  <span className="font-bold">{santri.juz_target} Juz</span>
                </div>
                <div className="flex justify-between">
                  <span>Hafalan Selesai (Mutqin)</span>
                  <span className="font-extrabold text-emerald-800">{santri.juz_selesai} Juz</span>
                </div>
                <div className="flex justify-between">
                  <span>Persentase Target</span>
                  <span className="font-bold text-amber-700">{Math.round((santri.juz_selesai / 30) * 100)}%</span>
                </div>
                <div className="flex justify-between border-t border-emerald-200/70 pt-1.5 mt-1.5">
                  <span>Kefasihan Tajwid & Makhraj</span>
                  <span className="font-bold text-emerald-800">Sangat Baik (A+)</span>
                </div>
              </div>
            </div>

            {/* Health & Discipline Card */}
            <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/40">
              <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-emerald-700" /> III. Status Kesehatan & Karakter
              </h4>
              <div className="space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span>Status Kesehatan UKS</span>
                  <span className="font-bold text-emerald-800">{latestHealth?.status_kesehatan || 'Sehat Wal \'Afiat'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Golongan Darah</span>
                  <span className="font-semibold">{santri.golongan_darah || 'O+'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Poin Kedisiplinan & Prestasi</span>
                  <span className="font-bold text-emerald-800">+40 Poin (Teladan)</span>
                </div>
                <div className="flex justify-between border-t border-emerald-200/70 pt-1.5 mt-1.5">
                  <span>Adab Shalat Berjamaah</span>
                  <span className="font-bold text-emerald-800">Sangat Disiplin</span>
                </div>
              </div>
            </div>
          </div>

          {/* Official Signatures */}
          <div className="pt-6 border-t border-slate-200 grid grid-cols-2 text-center text-xs">
            <div>
              <p className="text-slate-500">Mengetahui,</p>
              <p className="font-semibold text-slate-700">Musyrif Tahfidz / Wali Kelas</p>
              <div className="h-14 flex items-center justify-center">
                <span className="font-arabic text-emerald-800 text-sm italic opacity-60">التوقيع الرسمي</span>
              </div>
              <p className="font-bold text-slate-900 underline">Ustadz Ahmad Fauzi, Al-Hafidz</p>
              <p className="text-[10px] text-slate-400">NIP: 2018.04.102</p>
            </div>
            <div>
              <p className="text-slate-500">Bogor, 24 Juli 2026</p>
              <p className="font-semibold text-slate-700">Pengasuh Pondok Pesantren</p>
              <div className="h-14 flex items-center justify-center">
                <div className="w-14 h-14 border border-emerald-700/40 rounded-full flex items-center justify-center rotate-[-12deg] bg-emerald-50/50 text-emerald-900 font-extrabold text-[9px]">
                  STEMPEL RESMI
                </div>
              </div>
              <p className="font-bold text-slate-900 underline">K.H. Hasan Abdullah, Lc., M.A.</p>
              <p className="text-[10px] text-slate-400">Pimpinan Utama Lembaga</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
