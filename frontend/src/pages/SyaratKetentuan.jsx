import { useState } from 'react';
import {
  Heart,
  Clock,
  Shirt,
  Ban,
  ShieldAlert,
  Search,
  Layers,
  AlertTriangle,
  Sparkles,
  Banknote,
  CreditCard,
  UserCheck,
  RotateCcw,
  XCircle,
  Scissors,
  Info,
  Copy,
  Check,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

const fittingRules = [
  {
    no: "01",
    icon: Clock,
    text: "Fitting dilakukan tanpa appointment, sesuai jam operasional. Terakhir kedatangan pukul 19.30.",
  },
  {
    no: "02",
    icon: Shirt,
    text: "Wajib menggunakan inner/manset yang menutupi area ketiak.",
  },
  {
    no: "03",
    icon: Ban,
    text: "Tidak diperkenankan fitting memakai tanktop.",
  },
  {
    no: "04",
    icon: ShieldAlert,
    text: "Apabila kurang sehat, flu/batuk, mohon memakai masker.",
  },
  {
    no: "05",
    icon: Search,
    text: "Tanyakan stok kepada petugas sebelum kebaya di-try on untuk mengecek ketersediaan pada tanggal yang kamu pilih. Jika kebaya sudah ter-booking pada tanggal tersebut, kebaya tidak dapat di-try on.",
  },
  {
    no: "06",
    icon: Layers,
    text: "Maksimal fitting 3 kebaya per kedatangan. Jika ingin datang kembali di hari lain, diperbolehkan.",
  },
  {
    no: "07",
    icon: AlertTriangle,
    text: "Mohon berhati-hati saat mencoba kebaya. Hindari aksesoris dan benda tajam yang dapat merusak kebaya.",
  },
  {
    no: "08",
    icon: Sparkles,
    text: "Setelah selesai dicoba, mohon gantungkan kembali kebaya ke tempat semula dengan rapi agar tetap terjaga kondisinya untuk penyewa selanjutnya.",
  },
];

const rentalTerms = [
  {
    no: "1",
    title: "Biaya Sewa",
    icon: Banknote,
    points: [
      "Biaya sewa untuk 3 hari terhitung dari H-1, Hari H, dan H+1.",
      "Apabila request extra day harus memastikan kebaya tersedia dengan biaya Rp 100.000/day.",
    ],
  },
  {
    no: "2",
    title: "Down Payment (DP)",
    icon: CreditCard,
    points: [
      "Fix booking bisa melakukan pembayaran DP minimal Rp 150.000.",
      "Apabila cancel, DP hangus tidak bisa kembali.",
    ],
  },
  {
    no: "3",
    title: "Identitas",
    icon: UserCheck,
    points: [
      "Penyewa wajib meninggalkan identitas seperti KTP dan kartu identitas lainnya dengan nama yang sama.",
      "Informasi pribadi milik penyewa hanya digunakan untuk keperluan sewa kebaya dan segala informasi akan kami simpan dengan aman.",
    ],
  },
  {
    no: "4",
    title: "Pengembalian",
    icon: RotateCcw,
    points: [
      "Pengembalian maksimal H+1 pada pukul 11.00 s.d. maksimal pukul 13.00.",
      "Keterlambatan akan dikenakan charge Rp 10.000/jam dan apabila melebihi pukul 20.00 akan dikenakan charge extra day.",
      "Dikembalikan sesuai packaging saat awal sewa (termasuk totebag wajib dikembalikan).",
      "Biaya pengembalian menggunakan GoSend/ojek online maka biaya pengiriman ditanggung penyewa.",
    ],
  },
  {
    no: "5",
    title: "Pembatalan",
    icon: XCircle,
    points: [
      "Jika penyewa membatalkan menyewa maka DP hangus atau biaya sewa yang sudah terbayarkan hangus.",
      "Item yang sudah di-booking tidak bisa diganti.",
      "Reschedule atau ganti tanggal bisa dilakukan apabila tanggal dan item yang dikehendaki masih tersedia.",
    ],
  },
  {
    no: "6",
    title: "Resize",
    icon: Scissors,
    points: [
      "Free resize.",
      "Pengukuran dilakukan ketika penyewa fix booking.",
      "Saat pengambilan kebaya diperbolehkan mencoba kebaya yang sudah kami resize.",
    ],
  },
  {
    no: "7",
    title: "Ketentuan Lain",
    icon: Info,
    fullWidth: true,
    points: [
      "Dilarang mencuci kebaya (setelah dipakai tidak perlu dicuci).",
      "Apabila ingin menyetrika jilbab/inner menggunakan suhu rendah.",
      "Dilarang merubah bentuk kebaya (menjahit, melepas payet/kancing).",
      "Lasera Attire tidak melayani pengiriman melalui ekspedisi.",
      "Penyewa berhak memilih item lain apabila item yang di-booking belum dikembalikan oleh penyewa sebelumnya atau terjadi kerusakan pada kebaya yang di-booking.",
      "Ketika pengambilan mohon cek kembali kebaya dan kelengkapan sewa.",
    ],
  },
];

export default function SyaratKetentuan() {
  const [copied, setCopied] = useState(false);

  const copyRekening = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.bank.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-[#FFF8FA] py-14 px-4">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCE8F0] border border-[#F2C6D8] text-xs font-bold uppercase tracking-[0.2em] text-[#C2547E] mb-3">
            <Heart size={13} className="fill-[#C2547E]" /> Lasera Attire Guide
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#3A1E2B] mb-3">
            Rules Fitting & Ketentuan Sewa
          </h1>
          <p className="text-sm sm:text-base text-[#6D4758] max-w-xl mx-auto">
            Mohon membaca panduan fitting dan seluruh syarat & ketentuan penyewaan dengan teliti sebelum datang fitting atau melakukan pembayaran DP.
          </p>
        </div>

        {/* REKENING CARD */}
        <div className="bg-gradient-to-r from-[#3A1E2B] via-[#532439] to-[#8E2F55] text-white rounded-3xl p-6 sm:p-8 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-[#3A1E2B]/15">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3.5 rounded-2xl bg-white/10 text-[#F6B4CD] hidden sm:block">
              <CreditCard size={28} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#F6B4CD] font-bold">
                Rekening Resmi Bank {BUSINESS_INFO.bank.name}
              </p>
              <p className="text-2xl sm:text-3xl font-mono font-bold tracking-wider my-1">
                {BUSINESS_INFO.bank.number}
              </p>
              <p className="text-xs text-[#E5C8D4]">a.n. {BUSINESS_INFO.bank.holder}</p>
            </div>
          </div>
          <button
            onClick={copyRekening}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] font-bold text-xs px-5 py-3 rounded-xl transition shrink-0 shadow"
          >
            {copied ? <Check size={16} className="text-[#C2547E]" /> : <Copy size={16} className="text-[#C2547E]" />}
            {copied ? 'Nomor Tersalin!' : 'Salin No. Rekening'}
          </button>
        </div>

        {/* SECTION 1: RULES FITTING KEBAYA */}
        <section className="mb-14">
          <div className="bg-gradient-to-br from-[#FCE8F0] via-[#FFF4F8] to-[#FADCE8] rounded-[2.2rem] p-6 sm:p-10 border border-[#F2C6D8] shadow-sm">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white text-[#C2547E] shadow-sm mb-3">
                <Heart size={22} className="fill-[#FCE8F0]" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A1E2B]">
                Rules Fitting Kebaya
              </h2>
              <p className="text-sm text-[#A83C66] font-medium mt-1">
                Mohon membaca sebelum fitting ya ♡
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fittingRules.map((rule) => (
                <div
                  key={rule.no}
                  className="bg-white/95 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-[#F4D6E1] flex items-start gap-4 hover:border-[#D46A92] transition shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center shrink-0">
                    <rule.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C2547E]">
                      Rule {rule.no}
                    </span>
                    <p className="text-sm text-[#4A2837] leading-relaxed mt-0.5">{rule.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: SYARAT & KETENTUAN SEWA */}
        <section className="mb-10">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2547E] mb-1.5">
              Terms & Conditions
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3A1E2B]">
              Syarat & Ketentuan Sewa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rentalTerms.map((term) => (
              <div
                key={term.no}
                className={`bg-white p-6 sm:p-7 rounded-3xl border border-[#F4D6E1] shadow-sm hover:shadow-md hover:border-[#E68DAE] transition ${
                  term.fullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#FCE8F0]">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center shrink-0">
                    <term.icon size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C2547E]">
                      Poin 0{term.no}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-[#3A1E2B] leading-tight">
                      {term.title}
                    </h3>
                  </div>
                </div>

                <ul className={`space-y-3 text-sm text-[#573444] ${term.fullWidth ? 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 space-y-0' : ''}`}>
                  {term.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 size={17} className="text-[#D46A92] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* AGREEMENT NOTICE BANNER */}
        <div className="bg-[#FCE8F0] border-2 border-dashed border-[#D46A92] rounded-3xl p-6 text-center mb-10">
          <p className="text-sm sm:text-base font-serif font-bold text-[#3A1E2B]">
            “Dengan melakukan DP/payment dianggap sudah memahami dan menyetujui syarat dan ketentuan sewa.”
          </p>
        </div>

        {/* CTA WHATSAPP */}
        <div className="text-center">
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Lasera%20Attire,%20saya%20sudah%20membaca%20rules%20fitting%20dan%20syarat%20ketentuan%20sewa`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-[#C2547E]/25 transition"
          >
            <MessageCircle size={18} /> Saya Paham, Lanjut Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}