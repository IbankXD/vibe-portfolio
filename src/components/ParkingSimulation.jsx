import React, { useState } from 'react';
import { Car, CheckCircle2, QrCode, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ParkingSimulation() {
  const initialSlots = [
    { id: 'A1', status: 'available', type: 'Normal', price: 20 },
    { id: 'A2', status: 'occupied', type: 'Normal', price: 20 },
    { id: 'A3', status: 'available', type: 'VIP', price: 40 },
    { id: 'A4', status: 'occupied', type: 'Normal', price: 20 },
    { id: 'B1', status: 'available', type: 'EV Charging', price: 30 },
    { id: 'B2', status: 'available', type: 'Normal', price: 20 },
    { id: 'B3', status: 'occupied', type: 'Normal', price: 20 },
    { id: 'B4', status: 'available', type: 'EV Charging', price: 30 },
  ];

  const [slots, setSlots] = useState(initialSlots);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [licensePlate, setLicensePlate] = useState('1กข-8899');
  const [bookingSuccess, setBookingSuccess] = useState(null);

  const handleSelectSlot = (slot) => {
    if (slot.status === 'occupied') return;
    setSelectedSlot(slot);
    setBookingSuccess(null);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!selectedSlot) return;

    try {
      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.8 }
      });
    } catch {
      // ignore
    }

    const ticketId = 'PK-' + Math.floor(100000 + Math.random() * 900000);
    const booking = {
      ticketId,
      slotId: selectedSlot.id,
      type: selectedSlot.type,
      licensePlate: licensePlate || '1กข-8899',
      bookedAt: new Date().toLocaleTimeString('th-TH'),
      fee: selectedSlot.price
    };

    setSlots(slots.map((s) => (s.id === selectedSlot.id ? { ...s, status: 'occupied' } : s)));
    setBookingSuccess(booking);
    setSelectedSlot(null);
  };

  const handleReset = () => {
    setSlots(initialSlots);
    setSelectedSlot(null);
    setBookingSuccess(null);
  };

  const availableCount = slots.filter((s) => s.status === 'available').length;

  return (
    <div className="calm-surface-subtle rounded-2xl p-5 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 font-mono">
              Live Proof: ระบบจำลองลานจอดรถอัจฉริยะ
            </h4>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            ทดลองเลือกช่องจอด ใส่ทะเบียนรถ และรับบัตรจอดรถ QR Pass เสมือนจริง
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono calm-card text-slate-600 dark:text-slate-300 hover:border-sky-400 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>รีเซ็ตช่องจอด</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="calm-card p-2.5 rounded-xl">
          <div className="text-lg font-bold text-sky-600 dark:text-sky-400 font-mono">{slots.length}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">ช่องจอดทั้งหมด</div>
        </div>
        <div className="calm-card p-2.5 rounded-xl">
          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 font-mono">{availableCount}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">ว่างพร้อมจอง</div>
        </div>
        <div className="calm-card p-2.5 rounded-xl">
          <div className="text-lg font-bold text-rose-600 dark:text-rose-400 font-mono">{slots.length - availableCount}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">ไม่ว่าง</div>
        </div>
      </div>

      {/* Slot Grid */}
      <div className="space-y-2.5">
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>คลิกเลือกช่องจอดที่ว่าง:</span>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> ว่าง</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> ไม่ว่าง</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-500"></span> เลือกอยู่</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {slots.map((slot) => {
            const isSelected = selectedSlot?.id === slot.id;
            const isOccupied = slot.status === 'occupied';

            return (
              <button
                key={slot.id}
                onClick={() => handleSelectSlot(slot)}
                disabled={isOccupied}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-sky-50 dark:bg-sky-500/15 border-sky-500 ring-2 ring-sky-500/40'
                    : isOccupied
                    ? 'bg-slate-100 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-50 cursor-not-allowed'
                    : 'calm-card hover:border-emerald-400 dark:hover:border-emerald-500/50 cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono font-bold text-sm text-slate-900 dark:text-slate-100">{slot.id}</span>
                  <Car className={`w-4 h-4 ${
                    isSelected ? 'text-sky-600 dark:text-sky-400' : isOccupied ? 'text-rose-500' : 'text-emerald-500'
                  }`} />
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 font-medium truncate">{slot.type}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">{slot.price} ฿ / ชม.</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Booking Form */}
      {selectedSlot && (
        <form onSubmit={handleConfirmBooking} className="calm-card p-4 rounded-xl border-sky-300 dark:border-sky-500/40 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 font-mono">
              เลือกช่อง: {selectedSlot.id} ({selectedSlot.type}) · {selectedSlot.price} บาท/ชม.
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">ระบุทะเบียนรถ</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch">
            <div className="flex-1">
              <label htmlFor="license-plate-input" className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">ทะเบียนรถ</label>
              <input
                id="license-plate-input"
                type="text"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value)}
                placeholder="เช่น 1กข-8899"
                required
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 font-mono"
              />
            </div>
            <div className="sm:self-end">
              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
              >
                ยืนยันการจองช่อง {selectedSlot.id}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Booking Success Pass */}
      {bookingSuccess && (
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 p-4 rounded-xl space-y-3 animate-fadeIn">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>จองสำเร็จ! ได้รับ Smart Parking Pass แล้ว</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 calm-card p-3.5 rounded-lg">
            <div className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
              <div><span className="text-slate-500 dark:text-slate-400">Ticket ID:</span> <span className="font-mono font-bold text-sky-600 dark:text-sky-400">{bookingSuccess.ticketId}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">ช่องจอด:</span> <span className="font-semibold text-slate-900 dark:text-white">{bookingSuccess.slotId} ({bookingSuccess.type})</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">ทะเบียนรถ:</span> <span className="font-mono">{bookingSuccess.licensePlate}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">เวลาที่จอง:</span> <span>{bookingSuccess.bookedAt}</span></div>
            </div>
            <div className="flex items-center justify-center sm:justify-end border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-2 sm:pt-0 sm:pl-4">
              <div className="p-2 bg-white rounded-lg text-slate-900 border border-slate-200 flex flex-col items-center">
                <QrCode className="w-14 h-14" />
                <span className="text-[9px] font-mono font-bold mt-1">SCAN CHECK-OUT</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
