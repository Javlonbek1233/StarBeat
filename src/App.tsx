import { useState, useRef, useEffect } from "react";
import { 
  Disc, 
  Radio, 
  Brain, 
  MessageSquare, 
  Ticket, 
  Activity, 
  Sparkles, 
  Cpu, 
  Wallet, 
  ChevronRight, 
  Music, 
  ChevronLeft,
  Volume2
} from "lucide-react";

import { ARTISTS, TRACKS, INITIAL_POSTS } from "./data";
import { Artist, Track, CommunityPost, UpcomingEvent } from "./types";

import CustomPlayer from "./components/CustomPlayer";
import AudioVisualizer from "./components/AudioVisualizer";
import ArtistProfile from "./components/ArtistProfile";
import BookingModal from "./components/BookingModal";
import CommunityFeed from "./components/CommunityFeed";
import Recommender from "./components/Recommender";

export default function App() {
  // Navigation & Active Layout States
  const [currentView, setCurrentView] = useState<"artist" | "recommendations" | "community">("artist");
  const [selectedArtist, setSelectedArtist] = useState<Artist>(ARTISTS[0]);
  
  // Back-end Data Stores
  const [posts, setPosts] = useState<CommunityPost[]>(() => {
    const saved = localStorage.getItem("starbeat_posts");
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });
  
  const [bookedTickets, setBookedTickets] = useState<any[]>(() => {
    const saved = localStorage.getItem("starbeat_tickets");
    return saved ? JSON.parse(saved) : [];
  });

  const [localEvents, setLocalEvents] = useState<UpcomingEvent[]>(() => {
    // Allows seat counters to persist when seats are booked
    const saved = localStorage.getItem("starbeat_events");
    return saved ? JSON.parse(saved) : [];
  });

  // Global Audio Streaming State
  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [visualizerPreset, setVisualizerPreset] = useState<"matrix" | "plasma" | "neonWave" | "retroBars">("neonWave");

  // Web Audio Context refs needed by analyser and generator sequencer
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Active Booking Target
  const [bookingEvent, setBookingEvent] = useState<UpcomingEvent | null>(null);

  // Synced local storage states
  useEffect(() => {
    localStorage.setItem("starbeat_posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem("starbeat_tickets", JSON.stringify(bookedTickets));
  }, [bookedTickets]);

  useEffect(() => {
    if (localEvents.length > 0) {
      localStorage.setItem("starbeat_events", JSON.stringify(localEvents));
    }
  }, [localEvents]);

  // Load appropriate event counters matching current artists
  const getArtistWithUpdatedEvents = (): Artist => {
    if (localEvents.length === 0) return selectedArtist;
    
    const updatedEvents = localEvents.filter(e => e.artistId === selectedArtist.id);
    if (updatedEvents.length === 0) return selectedArtist;

    return {
      ...selectedArtist,
      events: updatedEvents
    };
  };

  const handleOpenBooking = (event: UpcomingEvent) => {
    // If we have live allocated counters, load them instead
    const activeEv = localEvents.find(e => e.id === event.id) || event;
    setBookingEvent(activeEv);
  };

  // Perform checkout decrement on ledger
  const handleBookingSuccess = (eventId: string, ticketCount: number, tierName: string) => {
    // Instantiate local events database if pristine
    let baseEvents = localEvents.length > 0 ? [...localEvents] : JSON.parse(localStorage.getItem("starbeat_events") || "[]");
    if (baseEvents.length === 0) {
      // Load from original data
      ARTISTS.forEach(art => {
        art.events.forEach(e => {
          if (!baseEvents.some(be => be.id === e.id)) {
            baseEvents.push(e);
          }
        });
      });
    }

    const updated = baseEvents.map(e => {
      if (e.id === eventId) {
        const nextBooked = e.seatsBooked + ticketCount;
        return {
          ...e,
          seatsBooked: nextBooked,
          soldOut: nextBooked >= e.totalSeats
        };
      }
      return e;
    });

    setLocalEvents(updated);

    // Save dynamic ticket to digital wallet ledger
    const newTicket = {
      id: "TX-" + Math.floor(100000 + Math.random() * 900000),
      artistName: bookingEvent?.artistName,
      venue: bookingEvent?.venue,
      date: bookingEvent?.date,
      count: ticketCount,
      tier: tierName
    };
    setBookedTickets([newTicket, ...bookedTickets]);
  };

  // Skip Tracks Sequencer handler
  const handleNextTrack = () => {
    const idx = TRACKS.findIndex(t => t.id === currentTrack.id);
    const nextIdx = (idx + 1) % TRACKS.length;
    setCurrentTrack(TRACKS[nextIdx]);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    const idx = TRACKS.findIndex(t => t.id === currentTrack.id);
    const prevIdx = idx === 0 ? TRACKS.length - 1 : idx - 1;
    setCurrentTrack(TRACKS[prevIdx]);
    setIsPlaying(true);
  };

  // Load completely new customized playlist generated by Gemini
  const handleLoadAndPlayTrack = (track: Track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleAddPost = (newPost: CommunityPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#e0e0e0] flex flex-col selection:bg-cyan-400 selection:text-zinc-950">
      
      {/* ─── DYNAMIC TOP HOLOGRAPHIC HUD HEADER ─── */}
      <header className="border-b border-white/5 bg-[#08080a]/90 sticky top-0 z-30 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-fuchsia-600 p-0.5 shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center justify-center animate-pulse">
            <Radio className="h-4.5 w-4.5 text-zinc-950" />
          </div>
          <div>
            <h1 className="font-display text-[19px] font-black tracking-tighter text-white uppercase leading-none">
              STAR<span className="text-cyan-400">BEAT</span>
            </h1>
            <p className="font-mono text-[8px] text-zinc-500 tracking-widest leading-none mt-1">NEURAL_DECK_LINK_OS_V1.4</p>
          </div>
        </div>

        {/* Live System State HUD Indicators */}
        <div className="hidden sm:flex items-center gap-4 text-right font-mono text-[9px]">
          <div className="p-1 px-2.5 rounded-md bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-white/60 font-medium">SYS_GATEWAY: ACTIVE</span>
          </div>
          <div className="p-1 px-2.5 rounded-md bg-white/5 border border-white/5 text-fuchsia-400">
            <span>UPTIME: 99.992%</span>
          </div>
        </div>
      </header>

      {/* ─── DALL/CYBER INTERFACE GRID ─── */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 pb-32">
        
        {/* SIDEBAR PANEL NAVIGATION — LG COL 3 */}
        <aside className="lg:col-span-3 space-y-6">
          
          {/* Main Deck Nav Section */}
          <div className="rounded-xl border border-white/5 bg-[#08080a] p-4 shadow-lg backdrop-blur-sm">
            <h3 className="font-mono text-[10px] font-bold text-white/30 uppercase tracking-widest px-2 mb-3">SYSTEM MODULES</h3>
            
            <nav className="space-y-1">
              <button
                onClick={() => setCurrentView("artist")}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg font-sans text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  currentView === "artist"
                    ? "bg-cyan-400/5 text-cyan-400 border-r-2 border-cyan-400"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Disc className="h-4 w-4" />
                  <span>HOLO ARTISTS</span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </button>

              <button
                onClick={() => setCurrentView("recommendations")}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg font-sans text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  currentView === "recommendations"
                    ? "bg-cyan-400/5 text-cyan-400 border-r-2 border-cyan-400"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Brain className="h-4 w-4" />
                  <span>AI RECOMMENDER</span>
                </div>
                {process.env.GEMINI_API_KEY && (
                  <span className="rounded bg-cyan-400 text-zinc-950 text-[7px] font-mono px-1 py-0.2 animate-pulse font-black">
                    LIVE
                  </span>
                )}
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              </button>

              <button
                onClick={() => setCurrentView("community")}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg font-sans text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                  currentView === "community"
                    ? "bg-cyan-400/5 text-cyan-400 border-r-2 border-cyan-400"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-4 w-4" />
                  <span>SHIBUYA NET FEED</span>
                </div>
                <span className="rounded bg-white/5 px-1.5 py-0.2 font-mono text-[9px] text-white/40">
                  {posts.length}
                </span>
              </button>
            </nav>
          </div>

          {/* Holographic Artist Switcher Nodes */}
          {currentView === "artist" && (
            <div className="rounded-xl border border-white/5 bg-[#08080a] p-4 shadow-lg backdrop-blur-sm">
              <h3 className="font-mono text-[10px] font-bold text-white/30 uppercase tracking-widest px-2 mb-3">SELECT SPECTRUM</h3>
              <div className="space-y-1.5">
                {ARTISTS.map((artist) => (
                  <button
                    key={artist.id}
                    onClick={() => setSelectedArtist(artist)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      selectedArtist.id === artist.id
                        ? "bg-cyan-400/5 border-cyan-500/30 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                        : "bg-transparent border-white/5 hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    <img
                      src={artist.avatar}
                      alt={artist.name}
                      className="h-9 w-9 rounded-full object-cover border border-white/10"
                    />
                    <div>
                      <h4 className="font-sans text-xs font-bold text-white leading-none">{artist.name}</h4>
                      <p className="font-mono text-[8.5px] text-zinc-500 mt-1 uppercase tracking-widest">{artist.genre.split(" ")[0]}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ─── DIGITAL TICKET DECK WALLET ─── */}
          <div className="rounded-xl border border-white/5 bg-[#08080a] p-4 shadow-lg backdrop-blur-sm">
            <h3 className="font-mono text-[10px] font-bold text-white/30 uppercase tracking-widest px-2 mb-3 flex items-center gap-1.5">
              <Wallet className="h-3 w-3 text-cyan-400" />
              SECURE DECK WALLET
            </h3>
            
            {bookedTickets.length > 0 ? (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {bookedTickets.map((t) => (
                  <div key={t.id} className="p-3 rounded-lg border border-dashed border-cyan-500/20 bg-cyan-400/5 text-xs text-zinc-300">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8.5px] font-bold text-cyan-400 bg-cyan-400/10 px-1.5 py-0.2 rounded">
                        {t.id}
                      </span>
                      <span className="font-mono text-[8px] text-white/40">{t.date}</span>
                    </div>
                    <p className="font-sans text-xs font-extrabold text-white mt-2 leading-none">{t.artistName}</p>
                    <span className="text-[10px] text-white/50 mt-1 block truncate font-sans">{t.venue}</span>
                    <span className="font-mono text-[9px] text-fuchsia-400 block mt-1">{t.tier} • {t.count} Node{t.count > 1 ? "s" : ""}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 px-4 bg-white/[0.01] border border-dashed border-white/5 rounded-lg">
                <Ticket className="h-5 w-5 text-white/10 mx-auto mb-2" />
                <p className="font-sans text-[9px] text-white/40 font-bold uppercase tracking-wider leading-normal">Ledger wallet clear</p>
                <p className="font-sans text-[8.5px] text-white/20 mt-1">Book concert show nodes to generate secure digital beam codes.</p>
              </div>
            )}
          </div>

        </aside>

        {/* MAIN PANEL CONTENT BOARD — LG COL 9 */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Audio Oscilloscope Visualizer is rendered just above relevant panels */}
          <div className="space-y-2">
            <AudioVisualizer 
              analyser={analyserRef.current} 
              preset={visualizerPreset} 
            />
          </div>

          <div className="transition-all">
            {/* View Switching Decision Tree */}
            {currentView === "artist" && (
              <ArtistProfile
                artist={getArtistWithUpdatedEvents()}
                onPlayTrack={handleLoadAndPlayTrack}
                activeTrackId={currentTrack.id}
                onOpenBooking={handleOpenBooking}
              />
            )}

            {currentView === "recommendations" && (
              <Recommender
                onLoadAndPlayTrack={handleLoadAndPlayTrack}
                onSetVisualizerPreset={setVisualizerPreset}
              />
            )}

            {currentView === "community" && (
              <CommunityFeed
                posts={posts}
                onAddPost={handleAddPost}
              />
            )}
          </div>

        </main>

      </div>

      {/* ─── FIXED STREAMING CONTROLLER FOUNTAIN ─── */}
      <CustomPlayer
        currentTrack={currentTrack}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        analyserRef={analyserRef}
        audioContextRef={audioContextRef}
      />

      {/* Booking Checkout Modal element */}
      {bookingEvent && (
        <BookingModal
          event={bookingEvent}
          onClose={() => setBookingEvent(null)}
          onBookSuccess={handleBookingSuccess}
        />
      )}

    </div>
  );
}
