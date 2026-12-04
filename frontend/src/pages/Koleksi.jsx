import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import {
  Sparkles,
  Search,
  Calendar as CalIcon,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
} from 'lucide-react';
import {
  CATEGORY_LIST,
  BUSINESS_INFO,
  WEB_APP_URL,
  isApiConfigured,
  getBookingApiKey,
} from '../data/products';

export default function Koleksi() {
  const [activeTab, setActiveTab] = useState('kebaya');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);

  const [bookedData, setBookedData] = useState({ kebaya: {}, dress: {}, kemeja: {}, heels: {} });
  const [isLoadingDB, setIsLoadingDB] = useState(isApiConfigured());

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    if (!isApiConfigured()) {
      setIsLoadingDB(false);
      return;
    }

    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => {
        setBookedData(data || { kebaya: {}, dress: {}, kemeja: {}, heels: {} });
        setIsLoadingDB(false);
      })
      .catch(() => setIsLoadingDB(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, selectedDate]);

  const currentTabConfig = CATEGORY_LIST.find((t) => t.id === activeTab) || CATEGORY_LIST[0];
  const allItems = Object.entries(currentTabConfig.data || {}).map(([code, data]) => ({
    code,
    ...data,
  }));

  const filteredItems = allItems.filter((prod) => {
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      if (!prod.name.toLowerCase().includes(q) && !prod.code.toLowerCase().includes(q)) return false;
    }

    if (selectedDate) {
      const days = [0, 1, 2].map((i) => format(addDays(selectedDate, i), 'yyyy-MM-dd'));
      const catBooked = bookedData?.[activeTab] || {};

      if (Array.isArray(prod.sizes) && prod.sizes.length > 0) {
        // Produk bersize tetap tampil jika minimal ada 1 size yang ready di tanggal tersebut
        const hasAnyReadySize = prod.sizes.some((sz) => {
          const blocked = catBooked[getBookingApiKey(prod.code, sz)]?.blockedDates || [];
          return !days.some((d) => blocked.includes(d));
        });
        if (!hasAnyReadySize) return false;
      } else {
        const blocked = catBooked[prod.code]?.blockedDates || [];
        if (days.some((d) => blocked.includes(d))) return false;
      }
    }

    return true;
  });

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const currentItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedDate(null);
  };

  return (
    <div className="w-full bg-[#FFF8FA] min-h-screen pb-24">
      {/* HEADER */}
      <div className="bg-gradient-to-br from-[#3A1E2B] via-[#532439] to-[#8E2F55] py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#F2A7C3]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-[#F6B4CD] font-bold mb-2">LASERA.ATTIRE Catalog</p>
          <h1 className="text-3xl sm:text-5xl font-serif text-white mb-3">Koleksi Busana & Pelengkap</h1>
          <p className="text-[#F6DCE6] text-sm sm:text-base font-light">
            Sewa 3 hari (H-1, Hari H, H+1) • Free Laundry & Free Resize • Tanpa rok potong Rp 30.000.
          </p>

          {/* 4 TAB KATALOG */}
          <div className="inline-flex flex-wrap justify-center gap-1.5 bg-white/10 p-1.5 rounded-3xl sm:rounded-full border border-white/20 mt-7 backdrop-blur-sm">
            {CATEGORY_LIST.map((tab) => {
              const count = Object.keys(tab.data || {}).length;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition flex items-center gap-1.5 ${
                    isActive ? 'bg-white text-[#9E355E] shadow' : 'text-[#FDECF2] hover:text-white'
                  }`}
                >
                  {tab.label}
                  {count > 0 ? (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#FCE8F0] text-[#9E355E]' : 'bg-white/15 text-white'}`}>
                      {count}
                    </span>
                  ) : (
                    <span className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#FCE8F0] text-[#9E355E]' : 'bg-white/15 text-[#F6B4CD]'}`}>
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        {/* SEARCH & DATE FILTER BAR */}
        {allItems.length > 0 && (
          <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-lg shadow-[#C2547E]/10 border border-[#F4D6E1] mb-8">
            <div className="flex flex-col md:flex-row gap-3 items-center">
              <div className="relative w-full flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C2547E]" size={18} />
                <input
                  type="text"
                  placeholder={`Cari nama ${currentTabConfig.label.toLowerCase()} atau kode...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl text-sm outline-none focus:ring-2 focus:ring-[#D46A92]"
                />
              </div>

              <div className="flex items-center w-full md:w-64 bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl px-3.5 py-2.5 relative">
                <CalIcon size={18} className="text-[#C2547E] mr-2 shrink-0" />
                <DatePicker
                  selected={selectedDate}
                  onChange={(date) => setSelectedDate(date)}
                  placeholderText={isLoadingDB ? "Memuat jadwal..." : "Cek Tanggal Ready..."}
                  disabled={isLoadingDB}
                  minDate={new Date()}
                  className="w-full bg-transparent text-sm font-semibold text-[#3A1E2B] outline-none cursor-pointer"
                />
                {selectedDate && (
                  <button onClick={() => setSelectedDate(null)} className="text-gray-400 hover:text-rose-600">
                    <X size={16} />
                  </button>
                )}
              </div>

              {(searchTerm || selectedDate) && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-rose-600 bg-rose-50 px-4 py-3 rounded-xl hover:bg-rose-100 shrink-0"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        )}

        {/* STATE COMING SOON (DRESS / KEMEJA / HEELS BELUM ADA FOTO) */}
        {allItems.length === 0 ? (
          <div className="bg-white rounded-[2rem] border border-[#F4D6E1] shadow-lg shadow-[#C2547E]/10 p-10 sm:p-16 text-center max-w-2xl mx-auto mt-12">
            <div className="w-16 h-16 rounded-2xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center mx-auto mb-5">
              <Clock size={30} />
            </div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FCE8F0] text-[#C2547E] text-[11px] font-bold uppercase tracking-widest mb-3">
              Coming Soon
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#3A1E2B] mb-3">
              Katalog {currentTabConfig.label} Segera Hadir
            </h2>
            <p className="text-sm sm:text-base text-[#6D4758] leading-relaxed mb-7">
              Foto koleksi {currentTabConfig.label.toLowerCase()} Lasera Attire sedang dalam tahap pemotretan dan kurasi. Ingin menanyakan ketersediaan {currentTabConfig.label.toLowerCase()} lebih awal? Langsung chat admin kami.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Lasera%20Attire,%20saya%20ingin%20tanya%20koleksi%20${currentTabConfig.label}%20yang%20ready`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold text-sm px-7 py-3.5 rounded-full transition shadow-md"
              >
                <MessageCircle size={17} /> Tanya Admin via WhatsApp
              </a>
              <button
                onClick={() => setActiveTab('kebaya')}
                className="inline-flex items-center justify-center gap-2 bg-[#FFF8FA] hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-bold text-sm px-7 py-3.5 rounded-full transition"
              >
                Lihat Katalog Kebaya
              </button>
            </div>
          </div>
        ) : currentItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-[#E68DAE]">
            <h3 className="text-xl font-serif text-[#3A1E2B] mb-2">{currentTabConfig.label} tidak ditemukan</h3>
            <p className="text-sm text-[#6D4758]">Coba ganti kata kunci atau pilih tanggal acara lain.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-7">
            {currentItems.map((prod) => (
              <div
                key={prod.code}
                className="bg-white rounded-3xl p-2.5 sm:p-3.5 border border-[#F4D6E1] shadow-sm hover:shadow-xl hover:shadow-[#C2547E]/15 hover:-translate-y-1 transition-all flex flex-col group"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FCE8F0]">
                  <img
                    src={prod.images?.[0] || prod.image}
                    alt={prod.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-[#9E355E] flex items-center gap-1 shadow-sm">
                    <Sparkles size={10} className="text-[#D46A92]" /> {prod.code}
                  </span>
                </div>

                <div className="p-2 sm:p-3 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-[#3A1E2B] text-sm sm:text-lg leading-snug mb-2">
                      {prod.name}
                    </h3>
                    <span className="inline-block bg-[#FCE8F0] border border-[#F4D6E1] text-[#9E355E] text-xs font-bold px-2.5 py-1 rounded-lg">
                      {prod.priceNumber ? `${prod.priceStart} / 3 Hari` : (prod.priceStart || prod.price)}
                    </span>
                  </div>

                  <Link
                    to={`/produk/${prod.code}`}
                    className="mt-4 flex items-center justify-center gap-1.5 w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition"
                  >
                    Detail & Order <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              onClick={() => { setCurrentPage((p) => Math.max(p - 1, 1)); window.scrollTo({ top: 250, behavior: 'smooth' }); }}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-4 py-2.5 bg-white border border-[#F4D6E1] rounded-xl text-sm font-bold text-[#3A1E2B] disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <span className="text-sm font-semibold text-[#6D4758]">
              Hal <strong className="text-[#C2547E]">{currentPage}</strong> / {totalPages}
            </span>
            <button
              onClick={() => { setCurrentPage((p) => Math.min(p + 1, totalPages)); window.scrollTo({ top: 250, behavior: 'smooth' }); }}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-4 py-2.5 bg-white border border-[#F4D6E1] rounded-xl text-sm font-bold text-[#3A1E2B] disabled:opacity-40"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}