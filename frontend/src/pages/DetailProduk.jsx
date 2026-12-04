import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import {
  CalendarCheck,
  ArrowLeft,
  Tag,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Package,
  Plus,
  X,
  Trash2,
  Search,
  ShoppingBag,
  Check,
} from 'lucide-react';
import {
  CATEGORY_LIST,
  BUSINESS_INFO,
  WEB_APP_URL,
  isApiConfigured,
  findProductByCode,
  getBookingApiKey,
} from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export default function DetailProduk() {
  const { code } = useParams();
  const product = useMemo(() => findProductByCode(code), [code]);

  const [apiData, setApiData] = useState({ kebaya: {}, dress: {}, kemeja: {}, heels: {} });
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPackageIdx, setSelectedPackageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [notif, setNotif] = useState({ type: '', message: '' });

  // Multi-produk tambahan
  const [showAddModal, setShowAddModal] = useState(false);
  const [addTab, setAddTab] = useState('semua');
  const [addSearch, setAddSearch] = useState('');
  const [extraItems, setExtraItems] = useState([]); // [{ uid, category, categoryLabel, code, name, size, packageLabel, price, image }]

  // Reset state saat pindah produk
  useEffect(() => {
    setSelectedDate(null);
    setSelectedPackageIdx(0);
    setSelectedSize(product?.sizes?.[0] || '');
    setExtraItems([]);
    setShowAddModal(false);
    setNotif({ type: '', message: '' });
  }, [code, product]);

  useEffect(() => {
    if (!isApiConfigured()) return;

    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => setApiData(data || { kebaya: {}, dress: {}, kemeja: {}, heels: {} }))
      .catch(() => {});
  }, [code]);

  const mainApiKey = useMemo(() => {
    if (!product) return '';
    return getBookingApiKey(product.code, product.sizes ? selectedSize : '-');
  }, [product, selectedSize]);

  const bookedMainDates = useMemo(() => {
    if (!product) return [];
    return apiData?.[product.category]?.[mainApiKey]?.blockedDates || [];
  }, [apiData, product, mainApiKey]);

  const excludeDateObjects = useMemo(
    () => bookedMainDates.map(parseLocalDate),
    [bookedMainDates]
  );

  // Cek apakah sebuah item (dan sizenya) tersedia pada tanggal 3 hari terpilih
  const isItemAvailableOnDate = (category, itemCode, size, dateObj) => {
    if (!dateObj) return true;
    const days = [0, 1, 2].map((i) => format(addDays(dateObj, i), 'yyyy-MM-dd'));
    const key = getBookingApiKey(itemCode, size);
    const blocked = apiData?.[category]?.[key]?.blockedDates || [];
    return !days.some((d) => blocked.includes(d));
  };

  // Daftar semua produk dari seluruh kategori yang READY di tanggal yang dipilih
  const readyAddOnProducts = useMemo(() => {
    if (!selectedDate || !product) return [];
    const results = [];

    CATEGORY_LIST.forEach((cat) => {
      if (addTab !== 'semua' && addTab !== cat.id) return;

      Object.entries(cat.data || {}).forEach(([itemCode, itemData]) => {
        const q = addSearch.toLowerCase();
        if (q && !itemData.name.toLowerCase().includes(q) && !itemCode.toLowerCase().includes(q)) {
          return;
        }

        const hasSizes = Array.isArray(itemData.sizes) && itemData.sizes.length > 0;

        if (hasSizes) {
          const availableSizes = itemData.sizes.filter((sz) => {
            const isMainSame = itemCode === product.code && sz === selectedSize;
            return !isMainSame && isItemAvailableOnDate(cat.id, itemCode, sz, selectedDate);
          });
          if (availableSizes.length > 0) {
            results.push({
              category: cat.id,
              categoryLabel: cat.label,
              code: itemCode,
              ...itemData,
              availableSizes,
            });
          }
        } else {
          if (itemCode === product.code) return;
          if (isItemAvailableOnDate(cat.id, itemCode, '-', selectedDate)) {
            results.push({
              category: cat.id,
              categoryLabel: cat.label,
              code: itemCode,
              ...itemData,
              availableSizes: [],
            });
          }
        }
      });
    });

    return results;
  }, [selectedDate, product, selectedSize, addTab, addSearch, apiData]);

  if (!product) {
    return (
      <div className="p-20 text-center">
        <p className="text-xl font-serif text-[#3A1E2B] mb-4">Produk tidak ditemukan.</p>
        <Link to="/koleksi" className="text-sm font-bold text-[#C2547E] underline">Kembali ke Katalog</Link>
      </div>
    );
  }

  const handleDateSelect = (date) => {
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => bookedMainDates.includes(d))) {
      setNotif({ type: 'error', message: 'Rentang sewa 3 hari bentrok dengan jadwal lain. Silakan pilih tanggal lain.' });
      setSelectedDate(null);
      setExtraItems([]);
      setShowAddModal(false);
    } else {
      setNotif({ type: 'success', message: '' });
      setSelectedDate(date);
      // Hapus extra items yang bentrok dengan tanggal baru
      setExtraItems((prev) =>
        prev.filter((it) => isItemAvailableOnDate(it.category, it.code, it.size, date))
      );
    }
  };

  const toggleExtraItem = (item, size = '-') => {
    const uid = `${item.category}-${item.code}-${size}`;
    const exists = extraItems.some((e) => e.uid === uid);

    if (exists) {
      setExtraItems((prev) => prev.filter((e) => e.uid !== uid));
      return;
    }

    const defaultPkg = item.packages?.[0];
    setExtraItems((prev) => [
      ...prev,
      {
        uid,
        category: item.category,
        categoryLabel: item.categoryLabel,
        code: item.code,
        name: item.name,
        size,
        packages: item.packages || null,
        selectedPkgIdx: 0,
        packageLabel: defaultPkg ? defaultPkg.label : 'Sewa 3 Hari',
        price: defaultPkg ? defaultPkg.price : item.priceStart || item.price || 'Hubungi Admin',
        image: item.images?.[0] || item.image || '',
      },
    ]);
  };

  const changeExtraItemPackage = (uid, pkgIdx) => {
    setExtraItems((prev) =>
      prev.map((it) => {
        if (it.uid !== uid || !it.packages?.[pkgIdx]) return it;
        return {
          ...it,
          selectedPkgIdx: pkgIdx,
          packageLabel: it.packages[pkgIdx].label,
          price: it.packages[pkgIdx].price,
        };
      })
    );
  };

  const handlePesanWA = () => {
    if (!selectedDate) {
      return setNotif({ type: 'error', message: 'Pilih tanggal mulai sewa (H-1) terlebih dahulu ya!' });
    }
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const startStr = `${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    const endD = addDays(selectedDate, 2);
    const endStr = `${endD.getDate()} ${months[endD.getMonth()]} ${endD.getFullYear()}`;

    const mainPkg = product.packages?.[selectedPackageIdx];
    const mainPrice = mainPkg ? `${mainPkg.label} (${mainPkg.price})` : (product.priceStart || product.price || 'Hubungi Admin');
    const mainSizeText = product.sizes && selectedSize ? ` | Size ${selectedSize}` : '';

    let textWa =
      `Halo Admin Lasera Attire! Saya ingin booking untuk tanggal:%0A` +
      `Tanggal Sewa 3 Hari : ${startStr} s/d ${endStr}%0A%0A` +
      `Daftar Item Booking:%0A` +
      `1. [${product.categoryLabel}] ${product.code} - ${product.name}${mainSizeText} | ${mainPrice}`;

    extraItems.forEach((it, idx) => {
      const szText = it.size && it.size !== '-' ? ` | Size ${it.size}` : '';
      textWa += `%0A${idx + 2}. [${it.categoryLabel}] ${it.code} - ${it.name}${szText} | ${it.packageLabel} (${it.price})`;
    });

    textWa += `%0A%0AApakah seluruh item di atas available pada tanggal tersebut?`;
    window.open(`https://wa.me/${BUSINESS_INFO.waNumber}?text=${textWa}`, '_blank');
  };

  const mainImage = product.images?.[0] || product.image || '';

  return (
    <div className="min-h-screen bg-[#FFF8FA] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link to="/koleksi" className="inline-flex items-center gap-2 text-[#6D4758] hover:text-[#C2547E] font-bold mb-6 uppercase text-xs tracking-widest transition">
          <ArrowLeft size={16} /> Kembali ke Katalog
        </Link>

        <div className="bg-white rounded-[2rem] shadow-xl shadow-[#C2547E]/10 border border-[#F4D6E1] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* FOTO PRODUK */}
          <div className="lg:col-span-5 bg-[#FCE8F0] relative min-h-[420px] lg:min-h-full">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* DETAIL & BOOKING */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FCE8F0] text-[#C2547E] border border-[#F4D6E1]">
                  {product.categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FFF8FA] text-[#3A1E2B] border border-[#F4D6E1]">
                  <Tag size={11} /> Kode: {product.code}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#3A1E2B] mb-2">{product.name}</h1>
              <p className="text-sm text-[#6D4758] leading-relaxed">
                {product.description || 'Sewa 3 hari (H-1, Hari H, H+1). Free laundry dan free resize.'}
              </p>
            </div>

            {/* SPESIFIKASI & INCLUDE */}
            <div className="bg-[#FFF8FA] p-4 sm:p-5 rounded-2xl border border-[#F4D6E1] space-y-3 text-xs sm:text-sm">
              {product.include && (
                <div className="flex items-start gap-2.5">
                  <Package size={17} className="text-[#C2547E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Kelengkapan 1 Set</p>
                    <p className="font-semibold text-[#3A1E2B] mt-0.5">{product.include}</p>
                  </div>
                </div>
              )}
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${product.include ? 'pt-2 border-t border-[#FCE8F0]' : ''}`}>
                <div className="flex items-start gap-2">
                  <Sparkles size={15} className="text-[#C2547E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Ukuran / Detail</p>
                    <p className="font-semibold text-[#3A1E2B]">
                      {product.ld || (product.sizes ? `Size: ${product.sizes.join(', ')}` : 'Free Resize')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#C2547E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Fasilitas</p>
                    <p className="font-semibold text-[#3A1E2B]">Free Laundry & Free Resize</p>
                  </div>
                </div>
              </div>
            </div>

            {/* PILIH SIZE (JIKA PRODUK MEMILIKI SIZE, MISAL KEMEJA / HEELS) */}
            {Array.isArray(product.sizes) && product.sizes.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#3A1E2B] mb-2.5">Pilih Ukuran</h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => {
                        setSelectedSize(sz);
                        setSelectedDate(null);
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-bold border transition ${
                        selectedSize === sz
                          ? 'bg-[#3A1E2B] text-white border-[#3A1E2B]'
                          : 'bg-white text-[#3A1E2B] border-[#F4D6E1] hover:bg-[#FCE8F0]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PILIH PAKET SEWA (JIKA ADA) */}
            {Array.isArray(product.packages) && product.packages.length > 0 && (
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#3A1E2B] mb-2.5">1. Pilih Paket Sewa</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.packages.map((pkg, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPackageIdx(idx)}
                      className={`p-3.5 rounded-2xl border text-left transition ${
                        selectedPackageIdx === idx
                          ? 'bg-[#3A1E2B] text-white border-[#3A1E2B] shadow-md'
                          : 'bg-white text-[#3A1E2B] border-[#F4D6E1] hover:bg-[#FFF8FA]'
                      }`}
                    >
                      <p className="text-xs opacity-85">{pkg.label}</p>
                      <p className="text-base font-bold mt-0.5">{pkg.price}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PILIH TANGGAL SEWA */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#3A1E2B] mb-2.5">
                {product.packages ? '2.' : '1.'} Pilih Tanggal Mulai Sewa / H-1 (Durasi 3 Hari)
              </h3>
              <div className="bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl p-4 flex flex-col items-center">
                <DatePicker
                  selected={selectedDate}
                  onChange={handleDateSelect}
                  inline
                  minDate={new Date()}
                  excludeDates={excludeDateObjects}
                  dayClassName={(date) =>
                    bookedMainDates.includes(format(date, 'yyyy-MM-dd'))
                      ? "text-rose-500 line-through bg-rose-50 font-bold rounded-full"
                      : "rounded-full"
                  }
                />
              </div>

              {notif.type === 'error' && (
                <div className="mt-3 p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-rose-700">
                  <AlertCircle size={16} className="shrink-0" /> {notif.message}
                </div>
              )}

              {selectedDate && (
                <div className="mt-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
                  <CalendarCheck className="text-emerald-700 shrink-0" size={20} />
                  <div>
                    <p className="text-sm font-bold text-emerald-950">Jadwal Tersedia!</p>
                    <p className="text-xs text-emerald-800">
                      Masa Sewa 3 Hari: <strong>{format(selectedDate, 'dd MMM yyyy')}</strong> s/d <strong>{format(addDays(selectedDate, 2), 'dd MMM yyyy')}</strong> (Kembali H+1 pukul 11.00 – 13.00 WIB)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* === FITUR ADD PRODUK LAIN YANG READY DI TANGGAL TERSEBUT === */}
            {selectedDate && (
              <div className="border-t border-[#FCE8F0] pt-5 space-y-4">
                {!showAddModal ? (
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="w-full py-3.5 px-5 rounded-2xl border-2 border-dashed border-[#D46A92] bg-[#FFF8FA] hover:bg-[#FCE8F0] text-[#3A1E2B] font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Plus size={18} className="text-[#C2547E]" /> Tambah Produk Lain (Kebaya / Dress / Kemeja / Heels)
                  </button>
                ) : (
                  <div className="bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif font-bold text-lg text-[#3A1E2B] flex items-center gap-1.5">
                          <Sparkles size={16} className="text-[#C2547E]" /> Produk Ready di Tanggal Pilihanmu
                        </h4>
                        <p className="text-xs text-[#7A5665]">
                          Pilih kebaya, dress, kemeja, atau heels tambahan untuk disewa bersamaan.
                        </p>
                      </div>
                      <button
                        onClick={() => setShowAddModal(false)}
                        className="text-xs font-bold text-[#6D4758] hover:text-rose-600 flex items-center gap-1 shrink-0"
                      >
                        <X size={15} /> Tutup
                      </button>
                    </div>

                    {/* Filter Kategori + Search */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          onClick={() => setAddTab('semua')}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                            addTab === 'semua'
                              ? 'bg-[#C2547E] text-white'
                              : 'bg-white text-[#6D4758] border border-[#F4D6E1]'
                          }`}
                        >
                          Semua
                        </button>
                        {CATEGORY_LIST.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setAddTab(cat.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                              addTab === cat.id
                                ? 'bg-[#C2547E] text-white'
                                : 'bg-white text-[#6D4758] border border-[#F4D6E1]'
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>

                      <div className="relative">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C2547E]" />
                        <input
                          type="text"
                          placeholder="Cari kode atau nama produk tambahan..."
                          value={addSearch}
                          onChange={(e) => setAddSearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 bg-white border border-[#F4D6E1] rounded-xl text-xs outline-none focus:border-[#D46A92]"
                        />
                      </div>
                    </div>

                    {/* Daftar Produk Ready */}
                    {readyAddOnProducts.length === 0 ? (
                      <p className="text-xs text-center text-[#7A5665] py-6 bg-white rounded-xl border border-dashed border-[#EAB8CC]">
                        Belum ada produk tersedia di kategori / pencarian ini untuk tanggal tersebut.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {readyAddOnProducts.map((item) => {
                          const hasSizes = item.availableSizes.length > 0;
                          const singleUid = `${item.category}-${item.code}--`;
                          const isPickedSingle = extraItems.some((e) => e.uid === singleUid);

                          return (
                            <div
                              key={`${item.category}-${item.code}`}
                              className="bg-white p-3 rounded-xl border border-[#F4D6E1] flex gap-3 items-center"
                            >
                              <img
                                src={item.images?.[0] || item.image}
                                alt={item.name}
                                className="w-14 h-16 rounded-lg object-cover object-top shrink-0 bg-[#FCE8F0]"
                              />
                              <div className="flex-1 min-w-0">
                                <span className="text-[9px] font-bold uppercase tracking-wider text-[#C2547E]">
                                  {item.categoryLabel} • {item.code}
                                </span>
                                <p className="text-xs font-bold text-[#3A1E2B] truncate">{item.name}</p>
                                <p className="text-[11px] text-[#7A5665] mb-1.5">{item.priceStart || item.price}</p>

                                {hasSizes ? (
                                  <div className="flex flex-wrap gap-1">
                                    {item.availableSizes.map((sz) => {
                                      const uid = `${item.category}-${item.code}-${sz}`;
                                      const isPicked = extraItems.some((e) => e.uid === uid);
                                      return (
                                        <button
                                          key={sz}
                                          onClick={() => toggleExtraItem(item, sz)}
                                          className={`px-2 py-0.5 rounded text-[11px] font-bold border transition ${
                                            isPicked
                                              ? 'bg-[#C2547E] text-white border-[#C2547E]'
                                              : 'bg-[#FFF8FA] text-[#3A1E2B] border-[#EAB8CC] hover:bg-[#FCE8F0]'
                                          }`}
                                        >
                                          {sz}
                                        </button>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => toggleExtraItem(item, '-')}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                      isPickedSingle
                                        ? 'bg-[#3A1E2B] text-white'
                                        : 'bg-[#FCE8F0] text-[#9E355E] hover:bg-[#C2547E] hover:text-white'
                                    }`}
                                  >
                                    {isPickedSingle ? <><Check size={12} /> Ditambahkan</> : <><Plus size={12} /> Tambah</>}
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* RINGKASAN KERANJANG BOOKING (JIKA ADA PRODUK TAMBAHAN) */}
                {extraItems.length > 0 && (
                  <div className="bg-[#FCE8F0]/70 border border-[#EAB8CC] rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9E355E] flex items-center gap-1.5">
                        <ShoppingBag size={14} /> Total Item Booking ({1 + extraItems.length} Produk)
                      </p>
                    </div>

                    <div className="space-y-2">
                      {/* Item Utama */}
                      <div className="bg-white/90 px-3.5 py-2.5 rounded-xl border border-[#F4D6E1] flex items-center justify-between gap-2 text-xs">
                        <div>
                          <span className="font-bold text-[#3A1E2B]">1. {product.code} - {product.name}</span>
                          <p className="text-[11px] text-[#7A5665]">
                            {product.packages?.[selectedPackageIdx]?.label || 'Sewa 3 Hari'}
                            {product.sizes && selectedSize ? ` • Size ${selectedSize}` : ''}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#FCE8F0] text-[#9E355E]">Utama</span>
                      </div>

                      {/* Item Tambahan */}
                      {extraItems.map((it, idx) => (
                        <div
                          key={it.uid}
                          className="bg-white px-3.5 py-2.5 rounded-xl border border-[#F4D6E1] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex-1">
                            <span className="font-bold text-[#3A1E2B]">
                              {idx + 2}. [{it.categoryLabel}] {it.code} - {it.name}
                              {it.size !== '-' ? ` (Size ${it.size})` : ''}
                            </span>
                            {it.packages ? (
                              <div className="flex flex-wrap gap-1.5 mt-1">
                                {it.packages.map((p, pIdx) => (
                                  <button
                                    key={pIdx}
                                    onClick={() => changeExtraItemPackage(it.uid, pIdx)}
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                                      it.selectedPkgIdx === pIdx
                                        ? 'bg-[#3A1E2B] text-white border-[#3A1E2B]'
                                        : 'bg-[#FFF8FA] text-[#6D4758] border-[#F4D6E1]'
                                    }`}
                                  >
                                    {p.label} ({p.price})
                                  </button>
                                ))}
                              </div>
                            ) : (
                              <p className="text-[11px] text-[#7A5665]">{it.price}</p>
                            )}
                          </div>
                          <button
                            onClick={() => setExtraItems((prev) => prev.filter((e) => e.uid !== it.uid))}
                            className="text-rose-500 hover:text-rose-700 p-1.5 rounded-lg hover:bg-rose-50 self-end sm:self-center"
                            title="Hapus item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TOMBOL BOOKING WHATSAPP */}
            <button
              onClick={handlePesanWA}
              className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-4 rounded-2xl font-bold text-base tracking-wide shadow-xl shadow-[#C2547E]/25 transition-all hover:-translate-y-0.5"
            >
              {extraItems.length > 0
                ? `Booking ${1 + extraItems.length} Produk via WhatsApp`
                : 'Booking Sekarang via WhatsApp'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}