import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight, MessageCircle, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

const ulasanData = [
  { id: 1, nama: "Aulia R.", acara: "Wisuda", rating: 5, teks: "Detail payet dan bahan kebayanya benar-benar rapi dan nyaman dipakai seharian! Free resize-nya juga pas banget di badan. Look-nya kelihatan elegan & timeless." },
  { id: 2, nama: "Dinda P.", acara: "Lamaran", rating: 5, teks: "Suka banget karena bisa langsung datang fitting tanpa ribet appointment. Petugasnya ramah bantu cek stok tanggal dan pilihin warna yang cocok." },
  { id: 3, nama: "Nabila S.", acara: "Bridesmaid", rating: 5, teks: "Koleksi kebaya di Lasera Attire cantik-cantik semua! Praktis juga karena free laundry jadi setelah dipakai tidak perlu dicuci." },
  { id: 4, nama: "Rara K.", acara: "Graduation", rating: 5, teks: "Suka banget bisa pilih opsi 1 set lengkap atau tanpa rok. Proses booking jelas, DP ringan, dan pas pengambilan boleh coba dulu hasil resize-nya." },
];

export default function Testimoni() {
  return (
    <div className="w-full min-h-screen bg-[#FFF8FA] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCE8F0] text-xs font-bold uppercase tracking-[0.2em] text-[#C2547E] mb-3">
            <Heart size={12} className="fill-[#C2547E]" /> Client Stories
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#3A1E2B] mb-3">Testimoni Klien</h1>
          <p className="text-sm sm:text-base text-[#6D4758] max-w-lg mx-auto">
            Cerita manis dari para klien yang tampil menawan bersama koleksi {BUSINESS_INFO.brand}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {ulasanData.map((t) => (
            <div key={t.id} className="bg-white p-7 rounded-3xl border border-[#F4D6E1] relative shadow-sm hover:shadow-lg hover:shadow-[#C2547E]/10 transition">
              <Quote size={34} className="text-[#FCE8F0] absolute top-6 right-6" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} className="text-[#D46A92] fill-[#D46A92]" />
                ))}
              </div>
              <p className="text-[#4A2837] italic text-sm sm:text-base leading-relaxed mb-5 relative z-10">"{t.teks}"</p>
              <div className="border-t border-[#FCE8F0] pt-3.5 flex items-center justify-between">
                <h3 className="font-serif font-bold text-[#3A1E2B]">{t.nama}</h3>
                <span className="text-[11px] font-bold text-[#C2547E] bg-[#FCE8F0] px-3 py-1 rounded-full">
                  {t.acara}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/koleksi" className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold py-4 px-8 rounded-full transition shadow-md">
            Lihat Katalog <ArrowRight size={17} />
          </Link>
          <a href={`https://wa.me/${BUSINESS_INFO.waNumber}`} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-bold py-4 px-8 rounded-full transition">
            <MessageCircle size={17} className="text-[#C2547E]" /> Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}