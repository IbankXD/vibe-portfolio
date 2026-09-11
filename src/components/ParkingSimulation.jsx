import React, { useState } from 'react';
import { Car, CheckCircle, Clock, QrCode, AlertCircle, RefreshCw, ShieldCheck } from 'lucide-react';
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

    // Trigger confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch (err) {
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

    // Update slots
    setSlots(slots.map(s => s.id === selectedSlot.id ? { ...s, status: 'occupied' } : s));
    setBookingSuccess(booking);
    setSelectedSlot(null);
  };

  const handleReset = () => {
    setSlots(initialSlots);
    setSelectedSlot(null);
    setBookingSuccess(null);
  };

  const availableCount = slots.filter(s => s.status === 'available').length;

  return (
    <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-5 sm:p-6 text-white space-y-6">
      
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <h4 className="font-bold text-base text-white font-mono">
              Live Proof: ระบบจำลองลานจอดรถอัจฉริยะ (Interactive Demo)
            </h4>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            ทดลองเลือกช่องจอด ใส่ทะเบียนรถ และรับบัตรจอดรถ QR Pass เสมือนจริง
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>รีเซ็ตช่องจอด</span>
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-lg font-bold text-cyan-400 font-mono">{slots.length}</div>
          <div className="text-[11px] text-slate-400">ช่องจอดทั้งหมด</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-lg font-bold text-emerald-400 font-mono">{availableCount}</div>
          <div className="text-[11px] text-slate-400">ว่างพร้อมจอง</div>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-lg font-bold text-rose-400 font-mono">{slots.length - availableCount}</div>
          <div className="text-[11px] text-slate-400">ไม่ว่าง (จอดแล้ว)</div>
        </div>
      </div>

      {/* Interactive Slot Grid */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span>คลิกเลือกช่องจอดที่ว่าง (สีเขียว/ฟ้า):</span>
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> ว่าง</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> ไม่ว่าง</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> เลือกอยู่</span>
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
                className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-cyan-950/80 border-cyan-400 ring-2 ring-cyan-400 shadow-lg shadow-cyan-500/20'
                    : isOccupied
                    ? 'bg-slate-900/40 border-slate-800 opacity-50 cursor-not-allowed'
                    : 'bg-slate-900/80 border-slate-700/80 hover:border-emerald-400/80 hover:bg-slate-800/80 cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono font-bold text-sm text-white">{slot.id}</span>
                  <Car className={`w-4 h-4 ${
                    isSelected ? 'text-cyan-400' : isOccupied ? 'text-rose-400' : 'text-emerald-400'
                  }`} />
                </div>
                <div className="text-[11px] text-slate-300 font-medium truncate">{slot.type}</div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">{slot.price} ฿ / ชม.</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Booking Form if slot selected */}
      {selectedSlot && (
        <form onSubmit={handleConfirmBooking} className="bg-slate-900 p-4 rounded-xl border border-cyan-500/40 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-300 font-mono">
              เลือกช่อง: {selectedSlot.id} ({selectedSlot.type}) - {selectedSlot.price} บาท/ชม.
            </span>
            <span className="text-[11px] text-slate-400">Step 2: ระบุข้อมูล</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch">
            <div className="flex-1">
              <label className="block text-[11px] text-slate-400 mb-1">ทะเบียนรถ</label>
              <input
                type="text"
                value={licensePlate}
                onChange={(e) => setLicensePlate(e.target.value)}
                placeholder="เช่น 1กข-8899"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>
            <div className="sm:self-end">
              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-md shadow-cyan-500/30 transition-all cursor-pointer"
              >
                ยืนยันการจองช่อง {selectedSlot.id}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Booking Success Pass */}
      {bookingSuccess && (
        <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/50 p-4 rounded-xl space-y-3 animate-fadeIn">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle className="w-5 h-5" />
            <span>จองสำเร็จ! ได้รับ Smart Parking Pass แล้ว</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/70 p-3.5 rounded-lg border border-slate-800">
            <div className="space-y-1 text-xs">
              <div><span className="text-slate-400">Ticket ID:</span> <span className="font-mono font-bold text-cyan-300">{bookingSuccess.ticketId}</span></div>
              <div><span className="text-slate-400">ช่องจอด:</span> <span className="font-bold text-white">{bookingSuccess.slotId} ({bookingSuccess.type})</span></div>
              <div><span className="text-slate-400">ทะเบียนรถ:</span> <span className="font-mono text-white">{bookingSuccess.licensePlate}</span></div>
              <div><span className="text-slate-400">เวลาที่จอง:</span> <span className="text-white">{bookingSuccess.bookedAt}</span></div>
            </div>
            <div className="flex items-center justify-center sm:justify-end gap-3 border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-4">
              <div className="p-2 bg-white rounded-lg text-slate-950 flex flex-col items-center">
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
