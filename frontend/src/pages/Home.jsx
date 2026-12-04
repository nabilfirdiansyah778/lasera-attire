import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CalendarCheck,
  Heart,
  Scissors,
  MessageCircle,
  Clock,
  Shirt,
  Layers,
  ShieldCheck,
  Gem,
  CheckCircle2,
} from 'lucide-react';
import { kebayaData, BUSINESS_INFO } from '../data/products';

export default function Home() {
  const featuredKebaya = [
    { code: "K-004", ...kebayaData["K-004"] },
    { code: "K-001", ...kebayaData["K-001"] },
    { code: "K-015", ...kebayaData["K-015"] },
    { code: "K-008", ...kebayaData["K-008"] },
  ];

  const quickFittingRules = [
    { icon: Clock, title: "Tanpa Appointment", desc: "Walk-in sesuai jam operasional. Terakhir kedatangan pukul 19.30 WIB." },
    { icon: Shirt, title: "Wajib Inner / Manset", desc: "Menutupi area ketiak. Tidak diperkenankan fitting memakai tanktop." },
    { icon: Layers, title: "Maksimal 3 Kebaya", desc: "Maksimal try-on 3 kebaya per kedatangan. Boleh datang kembali di hari lain." },
    { icon: CheckCircle2, title: "Cek Stok Dulu", desc: "Tanyakan ketersediaan tanggal ke petugas sebelum kebaya di-try on." },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#FFF8FA]">
      {/* 1. EDITORIAL BOUTIQUE HERO SECTION */}
      <section className="relative pt-8 pb-20 lg:pt-14 lg:pb-28 px-4 overflow-hidden bg-gradient-to-br from-[#FDEBF2] via-[#FFF8FA] to-[#FCE4EE]">
        <div className="absolute -top-32 right-0 w-[28rem] h-[28rem] bg-[#F3A8C3]/35 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 bg-[#E68DAE]/25 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Kiri: Editorial Copy */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#F2C6D8] text-[#A83C66] text-xs font-bold tracking-widest uppercase shadow-sm">
                <Sparkles size={14} className="text-[#D46A92]" /> Walk-In Fitting • Free Laundry & Resize
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-serif text-[#3A1E2B] leading-[1.12] tracking-tight">
                Keindahan Detail &{' '}
                <span className="italic font-light text-[#C2547E] block sm:inline">
                  Sentuhan Timeless
                </span>{' '}
                di Setiap Momen Spesial.
              </h1>

              <p className="text-[#6D4758] text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                <strong className="text-[#3A1E2B]">LASERA.ATTIRE</strong> hadir sebagai pilihan busana kebaya yang mengutamakan keindahan desain, detail, dan kenyamanan. Menghadirkan kebaya dengan sentuhan elegan dan timeless untuk menemani berbagai momen spesialmu.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/koleksi"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-[#C2547E]/25 transition-all hover:-translate-y-0.5"
                >
                  Eksplorasi Katalog <ArrowRight size={18} />
                </Link>
                <Link
                  to="/snk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-semibold px-7 py-4 rounded-full transition"
                >
                  <Heart size={17} className="text-[#C2547E]" /> Rules Fitting & S&K
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg mx-auto lg:mx-0">
                <div className="bg-white/80 backdrop-blur-sm border border-[#F4D6E1] rounded-2xl p-3.5 text-center shadow-sm">
                  <p className="font-serif font-bold text-lg sm:text-xl text-[#9E355E]">3 Hari</p>
                  <p className="text-[11px] text-[#7A5665] font-medium">Sewa H-1 s/d H+1</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm border border-[#F4D6E1] rounded-2xl p-3.5 text-center shadow-sm">
                  <p className="font-serif font-bold text-lg sm:text-xl text-[#9E355E]">Free</p>
                  <p className="text-[11px] text-[#7A5665] font-medium">Laundry & Resize</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm border border-[#F4D6E1] rounded-2xl p-3.5 text-center shadow-sm">
                  <p className="font-serif font-bold text-lg sm:text-xl text-[#9E355E]">-30k</p>
                  <p className="text-[11px] text-[#7A5665] font-medium">Opsi Tanpa Rok</p>
                </div>
              </div>
            </div>

            {/* Kanan: Staggered Editorial Photo Collage */}
            <div className="lg:col-span-6 relative pt-4 lg:pt-0">
              <div className="relative max-w-lg mx-auto">
                <div className="absolute -inset-3 rounded-[2.5rem] border border-[#EAB8CC]/70 pointer-events-none hidden sm:block" />

                <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
                  <div className="col-span-7 relative">
                    <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl shadow-[#C2547E]/20 bg-[#FCE8F0]">
                      <img
                        src="/kebaya/K-004.webp"
                        alt="Jantung Hati Pink Fuchsia"
                        className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                      />
                    </div>
                  </div>

                  <div className="col-span-5 space-y-3 sm:space-y-4">
                    <div className="bg-[#3A1E2B] text-white p-4 rounded-3xl shadow-xl border border-[#D46A92]/40">
                      <div className="flex items-center gap-1.5 text-[#F6B4CD] text-[10px] font-bold uppercase tracking-widest mb-1">
                        <Clock size={12} /> Walk-In Fitting
                      </div>
                      <p className="font-serif text-base font-bold leading-snug">Tanpa Appointment</p>
                      <p className="text-[11px] text-[#E5C8D4] mt-0.5">Last entry 19.30 WIB</p>
                    </div>

                    <div className="aspect-[3/4] rounded-[1.8rem] overflow-hidden border-4 border-white shadow-xl shadow-[#C2547E]/15 bg-[#FCE8F0]">
                      <img
                        src="/kebaya/K-015.webp"
                        alt="Florence Navy on Burgundy"
                        className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 sm:mt-0 sm:absolute -bottom-5 left-6 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-[#F4D6E1] flex items-center gap-3 max-w-xs mx-auto sm:mx-0">
                  <div className="w-11 h-11 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center shrink-0">
                    <Gem size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#C2547E]">Signature Service</p>
                    <p className="text-xs font-serif font-bold text-[#3A1E2B]">Free Laundry & Free Resize</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RIBBON HIGHLIGHT STRIP */}
      <div className="bg-[#3A1E2B] text-[#FDECF2] py-3.5 px-4 border-y border-[#D46A92]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2"><Sparkles size={13} className="text-[#F2A7C3]" /> Elegan & Timeless</span>
          <span className="flex items-center gap-2"><Scissors size={13} className="text-[#F2A7C3]" /> Free Resize</span>
          <span className="flex items-center gap-2"><CalendarCheck size={13} className="text-[#F2A7C3]" /> Sewa 3 Hari (H-1, H, H+1)</span>
          <span className="flex items-center gap-2"><ShieldCheck size={13} className="text-[#F2A7C3]" /> Free Laundry</span>
        </div>
      </div>

      {/* 3. BENTO VALUE SECTION */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Gem,
              title: "Paket 1 Set Lengkap",
              desc: "Sudah termasuk Kebaya, Rok, Kamisol, Hijab, dan Selendang (jika ada). Tanpa rok? Potong Rp 30.000 dari harga 1 set.",
            },
            {
              icon: Scissors,
              title: "Free Laundry & Free Resize",
              desc: "Pengukuran dilakukan saat fix booking, bebas dicoba kembali saat pengambilan, dan setelah dipakai tidak perlu dicuci.",
            },
            {
              icon: CalendarCheck,
              title: "Cek Tanggal Real-Time",
              desc: "Cek ketersediaan kebaya langsung untuk periode sewa 3 hari (H-1, Hari H, dan H+1) sebelum booking via WhatsApp.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-3xl bg-white border border-[#F4D6E1] hover:border-[#D46A92] shadow-sm hover:shadow-lg hover:shadow-[#C2547E]/10 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FCE8F0] text-[#C2547E] group-hover:bg-[#C2547E] group-hover:text-white flex items-center justify-center mb-4 transition">
                <item.icon size={22} />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#3A1E2B] mb-2">{item.title}</h3>
              <p className="text-sm text-[#6D4758] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. KOLEKSI KEBAYA TERFAVORIT */}
      <section className="py-14 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 gap-4 text-center md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C2547E] mb-2">Curated Selection</p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#3A1E2B]">Koleksi Kebaya Terfavorit</h2>
          </div>
          <Link
            to="/koleksi"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#C2547E] hover:text-[#3A1E2B] border-b-2 border-[#E68DAE] pb-1 transition"
          >
            Lihat Semua 15 Koleksi <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {featuredKebaya.map((prod) => (
            <Link
              key={prod.code}
              to={`/produk/${prod.code}`}
              className="group bg-white rounded-3xl p-2.5 sm:p-3 border border-[#F4D6E1] shadow-sm hover:shadow-xl hover:shadow-[#C2547E]/15 hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FCE8F0] mb-3.5">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-[#9E355E] tracking-wider shadow-sm">
                  {prod.code}
                </span>
              </div>
              <div className="px-1.5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-[#3A1E2B] text-sm sm:text-lg leading-snug mb-1">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-bold text-[#C2547E]">{prod.priceStart} / 3 Hari</p>
                </div>
                <span className="mt-3 block text-center text-xs font-bold py-2.5 rounded-xl bg-[#FCE8F0] text-[#9E355E] group-hover:bg-[#C2547E] group-hover:text-white transition">
                  Cek Tanggal & Order
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. HIGHLIGHT RULES FITTING KEBAYA */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#FCE8F0] via-[#FFF3F7] to-[#FADCE8] rounded-[2.5rem] p-6 sm:p-12 border border-[#F2C6D8] relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/50 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 relative z-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#C2547E] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
                <Heart size={13} className="fill-[#C2547E]" /> Mohon Dibaca Sebelum Fitting
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#3A1E2B]">Rules Fitting Kebaya</h2>
              <p className="text-sm text-[#6D4758] mt-1.5 max-w-xl">
                Agar pengalaman fitting tetap nyaman dan kondisi kebaya selalu terjaga untuk seluruh klien Lasera Attire.
              </p>
            </div>
            <Link
              to="/snk"
              className="inline-flex items-center justify-center gap-2 bg-[#3A1E2B] hover:bg-[#C2547E] text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full transition shadow-md shrink-0"
            >
              Baca 8 Rules & S&K Lengkap <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
            {quickFittingRules.map((rule, idx) => (
              <div key={idx} className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl border border-[#F4D6E1] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center mb-3.5">
                  <rule.icon size={20} />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#3A1E2B] mb-1">{rule.title}</h3>
                <p className="text-xs sm:text-sm text-[#6D4758] leading-relaxed">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GRAND BOUTIQUE CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#3A1E2B] via-[#512438] to-[#8E2F55] text-white rounded-[2.5rem] p-8 sm:p-14 text-center relative overflow-hidden shadow-2xl shadow-[#3A1E2B]/20">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#F2A7C3]/20 rounded-full blur-3xl pointer-events-none" />
          <Heart size={32} className="text-[#F6B4CD] fill-[#F6B4CD]/30 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-serif mb-3">Siap Tampil Memukau Bersama Lasera Attire?</h2>
          <p className="text-[#F6DCE6] text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-8">
            Langsung datang untuk walk-in fitting tanpa appointment (terakhir pukul 19.30 WIB) atau konsultasikan warna & ukuran kebaya bersama admin kami.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Lasera%20Attire,%20saya%20ingin%20tanya%20lokasi%20dan%20ketersediaan%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] font-bold px-8 py-4 rounded-full transition shadow-lg"
          >
            <MessageCircle size={18} className="text-[#C2547E]" /> Hubungi Admin via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}