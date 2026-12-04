import { useState, useEffect, useMemo } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import {
  ShieldCheck,
  Search,
  Calendar as CalIcon,
  User,
  Info,
  History,
  Filter,
  AlertCircle,
  Sparkles,
  Plus,
  Trash2,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import {
  CATEGORY_LIST,
  WEB_APP_URL,
  isApiConfigured,
  getBookingApiKey,
} from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export default function Dashboard() {
  const [isLogin, setIsLogin] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  const [apiData, setApiData] = useState({ kebaya: {}, dress: {}, kemeja: {}, heels: {} });
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('input');
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // Builder untuk menambah produk ke daftar booking
  const [pickerCategory, setPickerCategory] = useState('kebaya');
  const [searchProduct, setSearchProduct] = useState('');
  const [pickerCode, setPickerCode] = useState('K-001');
  const [pickerSize, setPickerSize] = useState('-');
  const [pickerPkgIdx, setPickerPkgIdx] = useState(0);

  // Daftar produk dalam 1 transaksi booking
  const [cartItems, setCartItems] = useState([]);

  // Data Klien + Tanggal (1x isi untuk semua item di cart)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    note: '',
    eventDate: null,
  });

  // Tab List
  const [searchClient, setSearchClient] = useState('');
  const [filterCat, setFilterCat] = useState('semua');
  const [viewHistory, setViewHistory] = useState(false);

  useEffect(() => {
    if (isLogin) fetchData();
  }, [isLogin]);

  const currentCatObj = useMemo(
    () => CATEGORY_LIST.find((c) => c.id === pickerCategory) || CATEGORY_LIST[0],
    [pickerCategory]
  );

  const filteredProductEntries = useMemo(() => {
    const q = searchProduct.toLowerCase();
    return Object.entries(currentCatObj.data || {}).filter(
      ([code, data]) => code.toLowerCase().includes(q) || data.name.toLowerCase().includes(q)
    );
  }, [currentCatObj, searchProduct]);

  useEffect(() => {
    if (filteredProductEntries.length > 0) {
      const stillValid = filteredProductEntries.some(([c]) => c === pickerCode);
      if (!stillValid) {
        setPickerCode(filteredProductEntries[0][0]);
      }
    } else {
      setPickerCode('');
    }
  }, [filteredProductEntries, pickerCode]);

  const selectedProductObj = currentCatObj.data?.[pickerCode] || null;

  useEffect(() => {
    if (selectedProductObj?.sizes?.length > 0) {
      setPickerSize(selectedProductObj.sizes[0]);
    } else {
      setPickerSize('-');
    }
    setPickerPkgIdx(0);
  }, [pickerCode, selectedProductObj]);

  const fetchData = () => {
    if (!isApiConfigured()) {
      setApiData({ kebaya: {}, dress: {}, kemeja: {}, heels: {} });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => {
        setApiData(data || { kebaya: {}, dress: {}, kemeja: {}, heels: {} });
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  // Gabungan tanggal terblokir dari SEMUA item di cart (atau item yang sedang dipilih jika cart masih kosong)
  const activeBlockedDates = useMemo(() => {
    const blockedSet = new Set();

    if (cartItems.length > 0) {
      cartItems.forEach((it) => {
        const key = getBookingApiKey(it.code, it.size);
        const dates = apiData?.[it.category]?.[key]?.blockedDates || [];
        dates.forEach((d) => blockedSet.add(d));
      });
    } else if (pickerCode) {
      const key = getBookingApiKey(pickerCode, pickerSize);
      const dates = apiData?.[pickerCategory]?.[key]?.blockedDates || [];
      dates.forEach((d) => blockedSet.add(d));
    }

    return Array.from(blockedSet);
  }, [apiData, cartItems, pickerCategory, pickerCode, pickerSize]);

  const excludeDateObjects = useMemo(
    () => activeBlockedDates.map(parseLocalDate),
    [activeBlockedDates]
  );

  // Validasi bentrok tanggal terhadap seluruh item di cart
  const dateConflictMessage = useMemo(() => {
    if (!form.eventDate || cartItems.length === 0) return '';
    const selected3Days = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));

    const conflicts = cartItems
      .filter((it) => {
        const key = getBookingApiKey(it.code, it.size);
        const blocked = apiData?.[it.category]?.[key]?.blockedDates || [];
        return selected3Days.some((d) => blocked.includes(d));
      })
      .map((it) => `${it.code}${it.size !== '-' ? ` (Size ${it.size})` : ''}`);

    if (conflicts.length > 0) {
      return `Bentrok jadwal 3 hari pada item: ${conflicts.join(', ')}.`;
    }
    return '';
  }, [form.eventDate, cartItems, apiData]);

  // Daftar jadwal klien (dikelompokkan per ID Booking agar 1 transaksi multi-produk tampil rapi)
  const groupedBookings = useMemo(() => {
    const flat = [];
    CATEGORY_LIST.forEach((cat) => {
      Object.values(apiData?.[cat.id] || {}).forEach((obj) => {
        (obj.details || []).forEach((d) => flat.push({ ...d, category: d.category || cat.id }));
      });
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const groupsMap = {};
    flat.forEach((item) => {
      const gid = item.id || `${item.name}-${item.bookingStart}`;
      if (!groupsMap[gid]) {
        groupsMap[gid] = {
          id: gid,
          name: item.name,
          phone: item.phone,
          bookingStart: item.bookingStart,
          blocks: item.blocks,
          dateISO: item.dateISO,
          items: [],
        };
      }
      groupsMap[gid].items.push(item);
    });

    return Object.values(groupsMap)
      .filter((g) => {
        if (filterCat !== 'semua' && !g.items.some((i) => i.category === filterCat)) return false;
        if (searchClient) {
          const q = searchClient.toLowerCase();
          const matchClient = (g.name || '').toLowerCase().includes(q) || (g.id || '').toLowerCase().includes(q);
          const matchItem = g.items.some(
            (i) => (i.code || '').toLowerCase().includes(q) || (i.productName || '').toLowerCase().includes(q)
          );
          if (!matchClient && !matchItem) return false;
        }
        const d = new Date(g.dateISO || g.bookingStart);
        return viewHistory ? d < today : d >= today;
      })
      .sort((a, b) => {
        const da = new Date(a.dateISO || a.bookingStart);
        const db = new Date(b.dateISO || b.bookingStart);
        return viewHistory ? db - da : da - db;
      });
  }, [apiData, filterCat, searchClient, viewHistory]);

  const handleLogin = () => {
    if (pin === 'adminlasera') {
      setIsLogin(true);
      setPinError('');
    } else {
      setPinError('PIN Admin tidak valid.');
    }
  };

  if (!isLogin) {
    return (
      <div className="flex justify-center items-center min-h-[75vh] bg-[#FFF8FA] px-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-[#C2547E]/10 max-w-sm w-full border border-[#F4D6E1] text-center">
          <ShieldCheck size={48} className="text-[#C2547E] mx-auto mb-3" />
          <h2 className="text-2xl font-serif text-[#3A1E2B] mb-5">Admin Lasera Attire</h2>
          <input
            type="password"
            placeholder="Masukkan PIN Admin"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full p-3.5 border border-[#F4D6E1] rounded-xl mb-3 text-center tracking-widest outline-none focus:ring-2 focus:ring-[#D46A92] bg-[#FFF8FA]"
          />
          {pinError && <p className="text-xs font-bold text-rose-600 mb-3">{pinError}</p>}
          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] text-white p-3.5 rounded-xl font-bold hover:from-[#3A1E2B] hover:to-[#3A1E2B] transition"
          >
            Masuk Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedProductObj || !pickerCode) return;
    const uid = `${pickerCategory}-${pickerCode}-${pickerSize}`;

    if (cartItems.some((it) => it.uid === uid)) {
      setStatusMsg({ type: 'error', text: `Item ${pickerCode} sudah ada di daftar booking.` });
      return;
    }

    const pkg = selectedProductObj.packages?.[pickerPkgIdx];
    setCartItems((prev) => [
      ...prev,
      {
        uid,
        category: pickerCategory,
        categoryLabel: currentCatObj.label,
        code: pickerCode,
        name: selectedProductObj.name,
        size: pickerSize,
        packageLabel: pkg ? pkg.label : '',
        image: selectedProductObj.images?.[0] || selectedProductObj.image || '',
      },
    ]);
    setStatusMsg({ type: '', text: '' });
  };

  const handleRemoveFromCart = (uid) => {
    setCartItems((prev) => prev.filter((it) => it.uid !== uid));
  };

  const handleDateChange = (date) => {
    if (!date) return;
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => activeBlockedDates.includes(d))) {
      setStatusMsg({ type: 'error', text: 'Rentang 3 hari bentrok dengan jadwal terbooking pada salah satu item.' });
      setForm((prev) => ({ ...prev, eventDate: null }));
    } else {
      setStatusMsg({ type: '', text: '' });
      setForm((prev) => ({ ...prev, eventDate: date }));
    }
  };

  const handleSimpan = () => {
    if (!isApiConfigured()) {
      return setStatusMsg({
        type: 'error',
        text: 'WEB_APP_URL di src/data/products.js belum diisi. Deploy Google Apps Script terlebih dahulu.',
      });
    }
    if (cartItems.length === 0) {
      return setStatusMsg({
        type: 'error',
        text: 'Tambahkan minimal 1 produk ke Daftar Item Booking terlebih dahulu.',
      });
    }
    if (!form.eventDate || !form.name.trim()) {
      return setStatusMsg({
        type: 'error',
        text: 'Lengkapi Nama Klien dan Tanggal Mulai Sewa terlebih dahulu.',
      });
    }
    if (dateConflictMessage) {
      return setStatusMsg({ type: 'error', text: dateConflictMessage });
    }

    const datesToBlock = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const startBlock = form.eventDate;
    const endBlock = addDays(form.eventDate, 2);
    const bookingId = `LSR-${new Date().getTime()}`;

    const payload = {
      items: cartItems.map((it) => ({
        category: it.category,
        code: it.code,
        size: it.size || '-',
        dates: datesToBlock,
        detail: {
          id: bookingId,
          productName: it.name,
          name: form.name.trim(),
          phone: form.phone.trim(),
          note: [it.packageLabel, form.note.trim()].filter(Boolean).join(' | '),
          bookingStart: format(startBlock, 'dd MMM yyyy'),
          dateISO: startBlock.toISOString(),
          blocks: `${format(startBlock, 'dd/MM')} - ${format(endBlock, 'dd/MM')}`,
        },
      })),
    };

    setIsLoading(true);
    fetch(WEB_APP_URL, { method: 'POST', body: JSON.stringify(payload) })
      .then(() => {
        setStatusMsg({
          type: 'success',
          text: `Berhasil! ${cartItems.length} produk untuk ${form.name} sudah tersimpan & diblokir 3 hari (ID: ${bookingId}).`,
        });
        setForm({ name: '', phone: '', note: '', eventDate: null });
        setCartItems([]);
        setSearchProduct('');
        fetchData();
      })
      .catch(() => {
        setStatusMsg({ type: 'error', text: 'Gagal menyimpan. Cek koneksi atau URL Google Apps Script.' });
        setIsLoading(false);
      });
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 min-h-screen">
      {/* TABS UTAMA */}
      <div className="flex flex-col sm:flex-row gap-2 mb-8 bg-white p-2 rounded-2xl border border-[#F4D6E1] w-full sm:w-max mx-auto shadow-sm">
        <button
          onClick={() => setActiveTab('input')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'input' ? 'bg-[#C2547E] text-white' : 'text-[#6D4758] hover:bg-[#FFF8FA]'
          }`}
        >
          1. Input Booking Multi-Produk
        </button>
        <button
          onClick={() => setActiveTab('list')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'list' ? 'bg-[#C2547E] text-white' : 'text-[#6D4758] hover:bg-[#FFF8FA]'
          }`}
        >
          2. Daftar Jadwal Klien
        </button>
      </div>

      {!isApiConfigured() && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-center gap-2.5">
          <AlertCircle size={18} className="shrink-0 text-amber-600" />
          <span>
            <strong>Mode Preview:</strong> <code className="font-mono font-bold">WEB_APP_URL</code> di <code className="font-mono">src/data/products.js</code> masih kosong. Isi URL Apps Script untuk mengaktifkan simpan jadwal.
          </span>
        </div>
      )}

      {statusMsg.text && (
        <div
          className={`mb-6 p-4 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle2 size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <div className="bg-white rounded-[2rem] shadow-xl shadow-[#C2547E]/10 border border-[#F4D6E1] p-5 sm:p-8">
        {activeTab === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* KIRI: BUILDER PRODUK + CART + DATA KLIEN */}
            <div className="space-y-5">
              <div className="border-b border-[#FCE8F0] pb-3">
                <h3 className="text-xl font-serif text-[#3A1E2B]">Form Order Multi-Produk</h3>
                <p className="text-xs text-[#7A5665] mt-0.5">
                  Tambahkan 1 atau beberapa produk (Kebaya, Dress, Kemeja, Heels) untuk 1 klien dalam sekali input.
                </p>
              </div>

              {/* BUILDER TAMBAH PRODUK */}
              <div className="p-4 bg-[#FFF8FA] rounded-2xl border border-[#F4D6E1] space-y-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORY_LIST.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setPickerCategory(cat.id);
                        setSearchProduct('');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        pickerCategory === cat.id
                          ? 'bg-[#3A1E2B] text-white'
                          : 'bg-white text-[#6D4758] border border-[#F4D6E1] hover:bg-[#FCE8F0]'
                      }`}
                    >
                      {cat.label} ({Object.keys(cat.data || {}).length})
                    </button>
                  ))}
                </div>

                {Object.keys(currentCatObj.data || {}).length === 0 ? (
                  <p className="text-xs text-[#7A5665] bg-white p-4 rounded-xl border border-dashed border-[#EAB8CC] text-center">
                    Belum ada produk di kategori {currentCatObj.label}. Isi data di <code className="font-mono">products.js</code> saat foto siap.
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2547E] flex items-center gap-1">
                        <Sparkles size={13} /> Pilih {currentCatObj.label}
                      </span>
                      <input
                        type="text"
                        placeholder="Cari kode/nama..."
                        value={searchProduct}
                        onChange={(e) => setSearchProduct(e.target.value)}
                        className="w-40 px-2.5 py-1 text-xs bg-white border border-[#F4D6E1] rounded-lg outline-none focus:border-[#D46A92]"
                      />
                    </div>

                    <div className="flex gap-3.5 items-start">
                      {selectedProductObj && (
                        <img
                          src={selectedProductObj.images?.[0] || selectedProductObj.image}
                          alt="preview"
                          className="w-16 h-20 rounded-xl object-cover object-top border border-[#F4D6E1] shrink-0 bg-white"
                        />
                      )}
                      <div className="flex-1 space-y-2">
                        <select
                          value={pickerCode}
                          onChange={(e) => setPickerCode(e.target.value)}
                          className="w-full p-2.5 bg-white border border-[#F4D6E1] rounded-xl text-sm font-semibold outline-none"
                        >
                          {filteredProductEntries.length > 0 ? (
                            filteredProductEntries.map(([c, d]) => (
                              <option key={c} value={c}>{c} - {d.name}</option>
                            ))
                          ) : (
                            <option value="">Tidak ditemukan...</option>
                          )}
                        </select>

                        {/* Opsi Paket jika ada */}
                        {selectedProductObj?.packages && (
                          <div className="flex flex-wrap gap-1.5">
                            {selectedProductObj.packages.map((p, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setPickerPkgIdx(idx)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                                  pickerPkgIdx === idx
                                    ? 'bg-[#C2547E] text-white border-[#C2547E]'
                                    : 'bg-white text-[#6D4758] border-[#F4D6E1]'
                                }`}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Opsi Size jika ada */}
                        {selectedProductObj?.sizes?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {selectedProductObj.sizes.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setPickerSize(sz)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                                  pickerSize === sz
                                    ? 'bg-[#C2547E] text-white border-[#C2547E]'
                                    : 'bg-white text-[#3A1E2B] border-[#EAB8CC]'
                                }`}
                              >
                                Size {sz}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!pickerCode}
                      className="w-full py-2.5 rounded-xl bg-[#FCE8F0] hover:bg-[#C2547E] text-[#9E355E] hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition"
                    >
                      <Plus size={16} /> Tambah ke Daftar Item Booking
                    </button>
                  </>
                )}
              </div>

              {/* DAFTAR ITEM DALAM BOOKING INI */}
              <div className="p-4 rounded-2xl border border-[#EAB8CC] bg-[#FCE8F0]/40 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9E355E] flex items-center gap-1.5">
                  <ShoppingBag size={14} /> Daftar Item Booking ({cartItems.length})
                </p>

                {cartItems.length === 0 ? (
                  <p className="text-xs text-[#7A5665] italic">
                    Belum ada produk ditambahkan. Pilih produk di atas lalu klik "Tambah ke Daftar Item Booking".
                  </p>
                ) : (
                  <div className="space-y-2">
                    {cartItems.map((it, idx) => (
                      <div
                        key={it.uid}
                        className="bg-white p-2.5 rounded-xl border border-[#F4D6E1] flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {it.image && (
                            <img src={it.image} alt={it.name} className="w-10 h-12 rounded-lg object-cover object-top shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#3A1E2B] truncate">
                              {idx + 1}. [{it.categoryLabel}] {it.code} - {it.name}
                            </p>
                            <p className="text-[11px] text-[#7A5665]">
                              {it.packageLabel || 'Sewa 3 Hari'}
                              {it.size !== '-' ? ` • Size ${it.size}` : ''}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFromCart(it.uid)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DATA KLIEN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#6D4758] mb-1">Nama Klien *</label>
                  <input
                    type="text"
                    placeholder="Nama penyewa"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6D4758] mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    placeholder="08..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6D4758] mb-1">Catatan (DP / Resize / Keterangan)</label>
                <input
                  type="text"
                  placeholder="Misal: DP 150k, resize LD 92"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                />
              </div>
            </div>

            {/* KANAN: KALENDER BLOKIR 3 HARI */}
            <div className="bg-[#FFF8FA] p-6 rounded-3xl border border-[#F4D6E1] flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-xl font-serif text-[#3A1E2B] border-b border-[#F4D6E1] pb-3 mb-2">
                  Tanggal Mulai / H-1 (Blokir 3 Hari)
                </h3>
                <p className="text-xs text-[#7A5665] mb-4">
                  Tanggal <span className="text-rose-500 line-through font-bold">merah tercoret</span> adalah gabungan jadwal terbooking dari{' '}
                  <strong>{cartItems.length > 0 ? `${cartItems.length} item di daftar booking` : `preview ${pickerCode || '-'}`}</strong>.
                </p>

                <div className="flex justify-center bg-white p-4 rounded-2xl border border-[#F4D6E1]">
                  <DatePicker
                    selected={form.eventDate}
                    onChange={handleDateChange}
                    inline
                    excludeDates={excludeDateObjects}
                    dayClassName={(date) =>
                      activeBlockedDates.includes(format(date, 'yyyy-MM-dd'))
                        ? "text-rose-500 line-through bg-rose-50 font-bold rounded-full"
                        : "rounded-full"
                    }
                  />
                </div>

                {dateConflictMessage && (
                  <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-xs font-semibold text-rose-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" /> {dateConflictMessage}
                  </div>
                )}

                {form.eventDate && !dateConflictMessage && (
                  <div className="mt-4 p-4 bg-white border border-[#F4D6E1] rounded-2xl flex items-start gap-3">
                    <Info size={18} className="text-[#C2547E] shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold uppercase text-[#C2547E]">Ringkasan Blokir 3 Hari</p>
                      <p className="text-sm font-bold text-[#3A1E2B]">
                        {format(form.eventDate, 'dd MMM yyyy')} s/d {format(addDays(form.eventDate, 2), 'dd MMM yyyy')}
                      </p>
                      <p className="text-[#6D4758]">
                        Total {cartItems.length} produk akan diblokir serentak pada rentang ini.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleSimpan}
                disabled={isLoading || Boolean(dateConflictMessage)}
                className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50 transition"
              >
                {isLoading
                  ? 'Menyimpan...'
                  : `Simpan Booking (${cartItems.length} Produk • 3 Hari)`}
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DAFTAR JADWAL KLIEN (DIKELOMPOKKAN PER TRANSAKSI) */}
        {activeTab === 'list' && (
          <div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 mb-6 pb-4 border-b border-[#FCE8F0]">
              <div className="flex flex-wrap gap-1.5">
                {['semua', 'kebaya', 'dress', 'kemeja', 'heels'].map((ft) => (
                  <button
                    key={ft}
                    onClick={() => setFilterCat(ft)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                      filterCat === ft ? 'bg-[#C2547E] text-white' : 'bg-[#FFF8FA] text-[#6D4758] border border-[#F4D6E1]'
                    }`}
                  >
                    {ft}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <div className="relative flex-1 sm:w-60">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C2547E]" />
                  <input
                    type="text"
                    placeholder="Cari nama klien / kode..."
                    value={searchClient}
                    onChange={(e) => setSearchClient(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-[#F4D6E1] rounded-xl text-sm outline-none"
                  />
                </div>
                <button
                  onClick={() => setViewHistory(!viewHistory)}
                  className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#FFF8FA] border border-[#EAB8CC] text-[#3A1E2B]"
                >
                  {viewHistory ? <Filter size={14} /> : <History size={14} />}
                  {viewHistory ? 'Lihat Aktif' : 'History'}
                </button>
              </div>
            </div>

            {isLoading ? (
              <p className="text-center py-10 text-sm text-[#7A5665]">Memuat jadwal...</p>
            ) : groupedBookings.length === 0 ? (
              <p className="text-center py-14 text-sm text-[#7A5665] bg-[#FFF8FA] rounded-2xl border border-dashed border-[#EAB8CC]">
                Belum ada jadwal di kategori ini.
              </p>
            ) : (
              <div className="space-y-4">
                {groupedBookings.map((group) => (
                  <div
                    key={group.id}
                    className="p-4 sm:p-5 rounded-2xl border border-[#F4D6E1] bg-[#FFF8FA]/70 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#FCE8F0]">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-white border border-[#F4D6E1] text-[#C2547E]">
                          <CalIcon size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-[#3A1E2B] flex items-center gap-1.5">
                            <User size={15} className="text-[#C2547E]" /> {group.name}
                            <span className="text-xs font-normal text-[#7A5665]">({group.phone || '-'})</span>
                          </p>
                          <p className="text-[11px] text-[#7A5665] font-mono">ID: {group.id}</p>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-xs font-bold text-[#3A1E2B]">{group.bookingStart}</p>
                        <span className="inline-block text-[11px] font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded mt-0.5">
                          Blokir 3 Hari: {group.blocks}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {group.items.map((it, i) => (
                        <div key={i} className="bg-white p-3 rounded-xl border border-[#F4D6E1] text-xs space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#3A1E2B] text-white">
                              {it.category}
                            </span>
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#FCE8F0] text-[#9E355E]">
                              {it.code}{it.size && it.size !== '-' ? ` • Size ${it.size}` : ''}
                            </span>
                            <span className="font-bold text-[#3A1E2B]">{it.productName}</span>
                          </div>
                          {it.note && it.note !== '-' && (
                            <p className="text-[11px] text-[#7A5665]">Catatan: {it.note}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}