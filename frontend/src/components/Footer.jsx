import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, Heart, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#2B1420] text-[#FDECF2] pt-16 pb-8 px-4 border-t border-[#D46A92]/30 relative overflow-hidden">
      <div className="absolute -top-24 right-10 w-72 h-72 bg-[#D46A92]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10 relative z-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.webp"
              alt="Lasera Attire"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#E68DAE]"
            />
            <div>
              <h3 className="font-serif text-2xl font-bold text-white tracking-wide">LASERA.ATTIRE</h3>
              <p className="text-[11px] text-[#F2A7C3] tracking-[0.2em] uppercase">Elegant & Timeless Kebaya</p>
            </div>
          </div>
          <p className="text-sm text-[#E5C8D4] leading-relaxed">
            {BUSINESS_INFO.tagline}
          </p>
        </div>

        {/* Kontak & Lokasi */}
        <div className="space-y-3 text-sm">
          <h4 className="font-serif text-lg font-bold text-[#F9C7D9] mb-3">Kontak & Fitting</h4>
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-[#FDECF2] hover:text-[#F2A7C3] transition"
          >
            <Phone size={16} className="text-[#E68DAE]" /> {BUSINESS_INFO.waDisplay}
          </a>
          <a
            href={BUSINESS_INFO.igUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-[#FDECF2] hover:text-[#F2A7C3] transition"
          >
            <Instagram size={16} className="text-[#E68DAE]" /> Instagram & TikTok: {BUSINESS_INFO.igHandle}
          </a>
          <p className="flex items-start gap-2.5 text-[#E5C8D4] pt-1">
            <MapPin size={16} className="text-[#E68DAE] shrink-0 mt-0.5" />
            <span>{BUSINESS_INFO.addressNote}</span>
          </p>
        </div>

        {/* Informasi & Navigasi */}
        <div className="space-y-4 text-sm">
          <h4 className="font-serif text-lg font-bold text-[#F9C7D9]">Info Pembayaran & Menu</h4>
          <div className="bg-white/5 border border-[#E68DAE]/30 rounded-2xl p-4 backdrop-blur-sm space-y-1.5">
            <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#F2A7C3] font-bold">
              <Clock size={14} /> Walk-In Fitting
            </p>
            <p className="text-xs text-[#E5C8D4] leading-relaxed">
              Tanpa appointment, terakhir kedatangan pukul 19.30 WIB. Detail pembayaran DP dikonfirmasi langsung melalui WhatsApp resmi admin.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-[#E5C8D4] pt-1">
            <Link to="/koleksi" className="hover:text-white transition">Katalog</Link>
            <Link to="/snk" className="hover:text-white transition">Rules & S&K</Link>
            <Link to="/testimoni" className="hover:text-white transition">Testimoni</Link>
            <Link to="/dashboard-admin" className="hover:text-white transition">Admin</Link>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-[#B993A4] mt-8 flex items-center justify-center gap-1.5">
        © {new Date().getFullYear()} Lasera Attire ({BUSINESS_INFO.igHandle}). Crafted with <Heart size={12} className="text-[#E68DAE] fill-[#E68DAE]" /> for your special moments.
      </p>
    </footer>
  );
}