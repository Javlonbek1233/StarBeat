import { useState } from "react";
import { X, Calendar, MapPin, Sparkles, CreditCard, Check, Ticket, QrCode } from "lucide-react";
import { UpcomingEvent } from "../types";

interface BookingModalProps {
  event: UpcomingEvent;
  onClose: () => void;
  onBookSuccess: (eventId: string, ticketsCount: number, tierName: string) => void;
}

export default function BookingModal({ event, onClose, onBookSuccess }: BookingModalProps) {
  const [ticketCount, setTicketCount] = useState<number>(1);
  const [selectedTier, setSelectedTier] = useState<"standard" | "vip" | "neural">("standard");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [ticketIssued, setTicketIssued] = useState<any>(null);

  const tierPrices = {
    standard: event.ticketPrice,
    vip: Math.round(event.ticketPrice * 1.6),
    neural: Math.round(event.ticketPrice * 2.8)
  };

  const tierNames = {
    standard: "Standard VIP Access Node",
    vip: "Quantum Front-Row Sensory Link",
    neural: "Virtual Neural Projection"
  };

  const totalPrice = tierPrices[selectedTier] * ticketCount;
  const seatsLeft = event.totalSeats - event.seatsBooked;

  const handleBooking = () => {
    setIsProcessing(true);
    
    // Simulate high-tech ledger validation
    setTimeout(() => {
      setIsProcessing(false);
      const bookingId = "TX-" + Math.floor(100000 + Math.random() * 900000);
      setTicketIssued({
        id: bookingId,
        artistName: event.artistName,
        venue: event.venue,
        city: event.city,
        date: event.date,
        time: event.time,
        count: ticketCount,
        tier: tierNames[selectedTier],
        totalPrice: totalPrice
      });
      // Fire success callback to update seats counters globally
      onBookSuccess(event.id, ticketCount, tierNames[selectedTier]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Dim Backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#08080a] p-6 shadow-[0_10px_50px_rgba(0,0,0,0.8)] z-10 transition-all animate-fade-in">
        {/* Glow accent headers */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-fuchsia-600" />

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-white/40 hover:text-white transition-colors bg-white/5 border border-white/5 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!ticketIssued ? (
          <div>
            {/* Header Description */}
            <div className="mb-5 pr-6">
              <span className="font-mono text-[8.5px] font-bold text-cyan-400 bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-500/15 uppercase tracking-widest">
                Ledger Seat Allocation
              </span>
              <h3 className="font-display text-lg font-black text-white mt-2 leading-tight uppercase">
                Secure Stadium Node Access
              </h3>
              <p className="font-sans text-[11px] text-white/50 mt-1">{event.artistName} live stage event.</p>
            </div>

            {/* Event Meta Line */}
            <div className="rounded-lg bg-[#050507] border border-white/5 p-3.5 space-y-2.5 mb-5 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-fuchsia-400" />
                <span className="font-mono">{event.date} @ {event.time} Standard Time</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span className="font-sans">{event.venue}, {event.city}</span>
              </div>
            </div>

            {/* Select Seating Level / Link Tiers */}
            <div className="space-y-2 mb-5">
              <label className="font-mono text-[9px] font-bold text-white/30 uppercase tracking-widest block">
                Select Sensory Node Level
              </label>

              {/* Standard tier */}
              <div
                onClick={() => setSelectedTier("standard")}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                  selectedTier === "standard"
                    ? "bg-cyan-400/5 border-cyan-400/30 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                    : "bg-white/[0.01] border-white/5 hover:bg-white/5 hover:border-white/10"
                }`}
              >
                <div>
                  <h4 className={`font-sans text-xs font-bold ${selectedTier === "standard" ? "text-cyan-400" : "text-white"}`}>
                    Standard VIP access
                  </h4>
                  <p className="font-sans text-[10px] text-white/40 mt-1">Physical general entry seat</p>
                </div>
                <span className="font-mono text-xs text-white font-bold">${tierPrices.standard}</span>
              </div>

              {/* VIP tier */}
              <div
                onClick={() => setSelectedTier("vip")}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                  selectedTier === "vip"
                    ? "bg-cyan-400/5 border-cyan-400/30 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                    : "bg-white/[0.01] border-white/5 hover:bg-white/5 hover:border-white/10"
                }`}
              >
                <div>
                  <h4 className={`font-sans text-xs font-bold ${selectedTier === "vip" ? "text-cyan-400" : "text-white"}`}>
                    Front Rows Sensory Link
                  </h4>
                  <p className="font-sans text-[10px] text-white/40 mt-1">Haptic feedback wrist bands</p>
                </div>
                <span className="font-mono text-xs text-white font-bold">${tierPrices.vip}</span>
              </div>

              {/* Neural projection tier */}
              <div
                onClick={() => setSelectedTier("neural")}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                  selectedTier === "neural"
                    ? "bg-cyan-400/5 border-cyan-400/30 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                    : "bg-white/[0.01] border-white/5 hover:bg-white/5 hover:border-white/10"
                }`}
              >
                <div>
                  <h4 className={`font-sans text-xs font-bold ${selectedTier === "neural" ? "text-cyan-400" : "text-white"}`}>
                    Holo Neural Projection
                  </h4>
                  <p className="font-sans text-[10px] text-white/40 mt-1">Full 3D beam directly to optic focus</p>
                </div>
                <span className="font-mono text-xs text-white font-bold">${tierPrices.neural}</span>
              </div>
            </div>

            {/* Ticket count selectors */}
            <div className="flex items-center justify-between mb-6 bg-white/[0.01] p-3 rounded-lg border border-white/5">
              <div className="text-left">
                <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block">Access Nodes</span>
                <span className="font-mono text-[10px] text-white/50 leading-none">Max 5 standard per link</span>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                  className="h-8 w-8 rounded-full border border-white/5 bg-[#050507] flex items-center justify-center font-mono font-bold text-white/60 hover:border-cyan-400/50 hover:text-cyan-400 hover:bg-white/5 active:scale-90 cursor-pointer"
                >
                  -
                </button>
                <span className="font-mono text-sm text-white font-bold w-4 text-center">{ticketCount}</span>
                <button
                  onClick={() => setTicketCount(Math.min(5, Math.min(seatsLeft, ticketCount + 1)))}
                  className="h-8 w-8 rounded-full border border-white/5 bg-[#050507] flex items-center justify-center font-mono font-bold text-white/60 hover:border-cyan-400/50 hover:text-cyan-400 hover:bg-white/5 active:scale-90 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total summary and payload actions */}
            <div className="flex items-center justify-between border-t border-white/5 pt-5 mt-4">
              <div>
                <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block font-bold">Ledger Total</span>
                <span className="font-mono text-lg text-cyan-400 font-extrabold shadow-[rgba(0,240,255,0.2)]">${totalPrice}</span>
              </div>

              <button
                onClick={handleBooking}
                disabled={isProcessing || seatsLeft === 0}
                className="flex items-center gap-1.5 font-sans text-[10px] font-black uppercase tracking-widest bg-white text-black hover:bg-white/90 py-3.5 px-6 rounded-lg transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] shadow disabled:scale-100 disabled:opacity-40 cursor-pointer"
              >
                <CreditCard className="h-4 w-4" />
                {isProcessing ? "DECRYPTING LEDGER..." : "SIGN LEDGER"}
              </button>
            </div>
          </div>
        ) : (
          /* DIGITAL TICKET SUMMARY EMBEDDED DYNAMIC OVERLAY */
          <div className="text-center py-2">
            <div className="mx-auto h-11 w-11 rounded-full bg-cyan-400/5 border border-cyan-400 flex items-center justify-center text-cyan-400 mb-4 animate-[bounce_1s]">
              <Check className="h-6 w-6" />
            </div>

            <h3 className="font-display text-base font-black text-white leading-tight uppercase">LEDGER ACCESS PORT CONFIRMED</h3>
            <p className="font-sans text-[11px] text-white/50 mt-1">Holographic spectrum ticket generated successfully.</p>

            {/* Cyber physical Ticket style */}
            <div className="my-6 relative rounded-xl border border-white/10 bg-[#050507] p-5 overflow-hidden text-left shadow-[inset_0_0_15px_rgba(255,255,255,0.01)]">
              {/* Ticket side indent cutouts */}
              <div className="absolute top-1/2 -mt-2 -left-2 h-4 w-4 rounded-full bg-[#08080a] border-r border-white/10" />
              <div className="absolute top-1/2 -mt-2 -right-2 h-4 w-4 rounded-full bg-[#08080a] border-l border-white/10" />

              {/* Dashed segment separator */}
              <div className="absolute top-1/2 left-4 right-4 border-t border-dashed border-white/5" />

              {/* Upper Section */}
              <div className="pb-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-cyan-400 bg-cyan-400/5 border border-cyan-500/10 px-1.5 py-0.5 rounded">
                    {ticketIssued.id}
                  </span>
                  <Ticket className="h-4 w-4 text-cyan-400" />
                </div>
                <h4 className="font-display text-base font-black text-white mt-2 leading-none">{ticketIssued.artistName}</h4>
                <p className="font-sans text-[11px] text-white/70 mt-2">{ticketIssued.venue}</p>
                <p className="font-mono text-[9.5px] text-white/40 mt-1">{ticketIssued.city} • {ticketIssued.date} @ {ticketIssued.time}</p>
              </div>

              {/* Lower Section */}
              <div className="pt-5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest block font-bold">Entry Tier</span>
                  <span className="font-sans text-[11px] text-white font-bold block">{ticketIssued.tier}</span>
                  <span className="font-mono text-[9.5px] text-cyan-400 mt-1.5 block font-bold">{ticketIssued.count} Cyber-Node link{ticketIssued.count > 1 ? "s" : ""}</span>
                </div>

                {/* Cyber style QR generated code using styled vectors grid */}
                <div className="h-20 w-20 rounded-lg bg-cyan-400/5 p-1.5 border border-cyan-400/20 flex flex-col items-center justify-center relative group">
                  <QrCode className="h-full w-full text-cyan-400" />
                  <div className="absolute inset-0 bg-cyan-400/5 mix-blend-overlay group-hover:scale-105 duration-300" />
                </div>
              </div>
            </div>

            <p className="font-mono text-[8px] text-white/20 mb-5 uppercase tracking-widest leading-relaxed">
              Scan ledger block at Shibuya prism or local orbit gate for physical beam loading. Ticket stored in local ledger.
            </p>

            <button
              onClick={onClose}
              className="font-sans text-[10px] font-black uppercase tracking-widest text-black bg-white rounded-lg w-full py-3 hover:bg-white/90 cursor-pointer shadow-lg transition-all hover:scale-[1.01]"
            >
              CLOSE SYSTEM MODULE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
