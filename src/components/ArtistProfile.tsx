import { useState } from "react";
import { Users, Calendar, Music, Disc, ChevronRight, AlertCircle, Ticket } from "lucide-react";
import { Artist, Track, UpcomingEvent } from "../types";

interface ArtistProfileProps {
  artist: Artist;
  onPlayTrack: (track: Track) => void;
  activeTrackId: string;
  onOpenBooking: (event: UpcomingEvent) => void;
}

export default function ArtistProfile({
  artist,
  onPlayTrack,
  activeTrackId,
  onOpenBooking
}: ArtistProfileProps) {
  const [activeTab, setActiveTab] = useState<"tracks" | "albums" | "tours">("tracks");
  const [subCount, setSubCount] = useState<number>(artist.subscribers);
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false);

  const toggleSubscribe = () => {
    if (isSubscribed) {
      setSubCount((prev) => prev - 1);
    } else {
      setSubCount((prev) => prev + 1);
    }
    setIsSubscribed(!isSubscribed);
  };

  return (
    <div className="rounded-xl border border-white/5 bg-[#08080a] backdrop-blur-sm overflow-hidden shadow-2xl">
      {/* Cover Image Header */}
      <div className="h-44 w-full relative overflow-hidden bg-[#050507]">
        <img
          src={artist.coverImage}
          alt={artist.name}
          className="h-full w-full object-cover opacity-50 filter saturate-100 hover:scale-102 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/40 to-transparent" />
        
        {/* Genre Tags */}
        <div className="absolute bottom-4 left-6 flex flex-wrap gap-2">
          {artist.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-[#050507]/60 px-2.5 py-0.5 font-mono text-[8.5px] text-cyan-400 border border-cyan-500/20 uppercase tracking-wider font-bold"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Stats Block */}
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="flex items-center gap-4">
            <img
              src={artist.avatar}
              alt={artist.name}
              className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover border-2 border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            />
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 leading-none tracking-tighter mb-1 uppercase select-none">
                {artist.name}
              </h2>
              <p className="font-sans text-xs font-medium text-cyan-400">{artist.genre.toUpperCase()}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6 self-start md:self-center">
            <div className="text-left md:text-right">
              <span className="font-mono text-xl font-bold text-white tracking-tight">
                {subCount.toLocaleString()}
              </span>
              <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest mt-0.5 font-bold">Quantum Subscribers</p>
            </div>
            <button
              onClick={toggleSubscribe}
              className={`rounded-lg px-6 py-2.5 font-sans text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                isSubscribed
                  ? "bg-white/5 text-white/70 border border-white/10"
                  : "bg-white text-black hover:bg-white/90 hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              }`}
            >
              {isSubscribed ? "NODE LINKED" : "LINK MIND"}
            </button>
          </div>
        </div>

        {/* Bio Text */}
        <div className="my-5">
          <p className="font-sans text-xs text-white/60 leading-relaxed">{artist.bio}</p>
        </div>

        {/* Grid Navigation Tabs */}
        <div className="flex border-b border-white/5 mb-6">
          <button
            onClick={() => setActiveTab("tracks")}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
              activeTab === "tracks"
                ? "border-cyan-400 text-cyan-400 bg-cyan-400/5"
                : "border-transparent text-white/40 hover:text-white/80"
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            VIRTUAL TRACKS
          </button>
          <button
            onClick={() => setActiveTab("albums")}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
              activeTab === "albums"
                ? "border-cyan-400 text-cyan-400 bg-cyan-400/5"
                : "border-transparent text-white/40 hover:text-white/80"
            }`}
          >
            <Disc className="h-3.5 w-3.5" />
            SYNTH PORTALS
          </button>
          <button
            onClick={() => setActiveTab("tours")}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 font-mono text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer relative ${
              activeTab === "tours"
                ? "border-cyan-400 text-cyan-400 bg-cyan-400/5"
                : "border-transparent text-white/40 hover:text-white/80"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            LIGHT SHADA TOURS
            {artist.events.some(e => !e.soldOut) && (
              <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
            )}
          </button>
        </div>

        {/* Tab content renderer */}
        <div className="min-h-48">
          
          {/* Tracks Listing */}
          {activeTab === "tracks" && (
            <div className="space-y-2">
              {artist.popularTracks.map((track, i) => (
                <div
                  key={track.id}
                  onClick={() => onPlayTrack(track)}
                  className={`group flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${
                    activeTrackId === track.id
                      ? "bg-cyan-400/5 border-cyan-400/30 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                      : "bg-[#050507]/40 border-white/5 hover:bg-white/[0.02] hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/30 group-hover:text-cyan-400 w-4 pl-1 text-center">
                      {activeTrackId === track.id ? "▶" : `0${i + 1}`}
                    </span>
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="h-10 w-10 rounded object-cover border border-white/10"
                    />
                    <div>
                      <p className={`font-sans text-xs font-semibold transition-colors ${
                        activeTrackId === track.id ? "text-cyan-400" : "text-white"
                      }`}>
                        {track.title}
                      </p>
                      <p className="font-mono text-[9px] text-white/40 mt-0.5">
                        {track.bpm} BPM • {track.style.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-white/40">{track.duration}</span>
                    <span className="rounded bg-cyan-400/5 px-2 py-0.5 text-[8px] font-mono font-bold text-cyan-400 border border-cyan-500/15 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline-block">
                      STREAM NODE
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Album Portals */}
          {activeTab === "albums" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {artist.albums.map((al) => (
                <div key={al.id} className="group relative rounded-lg border border-white/5 p-4 bg-[#050507]/40 hover:border-cyan-400/20 transition-all flex items-center gap-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img
                    src={al.cover}
                    alt={al.title}
                    className="h-16 w-16 rounded object-cover border border-white/10 filter duration-500 group-hover:scale-102"
                  />
                  <div>
                    <h4 className="font-sans text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{al.title}</h4>
                    <p className="font-mono text-[9px] text-white/40 mt-1">{al.year} • {al.tracksCount} TRACK_NODES</p>
                    <span className="inline-block mt-2 font-mono text-[8px] font-bold text-cyan-400/80 bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-500/15">
                      SECURE PORTAL PORT_8080
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Concert Showcases */}
          {activeTab === "tours" && (
            <div className="space-y-3">
              {artist.events.map((ev) => (
                <div key={ev.id} className="p-4 rounded-lg border border-white/5 bg-[#050507]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[8px] text-fuchsia-400 font-bold bg-fuchsia-400/5 px-2 py-0.5 rounded border border-fuchsia-400/15">
                        STADIUM HUB
                      </span>
                      <h4 className="font-sans text-xs font-bold text-white leading-none">{ev.venue}</h4>
                    </div>
                    <p className="font-sans text-[11px] text-white/60 mt-2">{ev.city} — orbital coords 43.12•N</p>
                    <p className="font-mono text-[9px] text-white/40 mt-1">
                      {ev.date} @ {ev.time} ST
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                    <div className="text-left sm:text-right mr-2">
                      <span className="font-mono text-xs text-cyan-400 font-bold">💳 ${ev.ticketPrice}</span>
                      <p className="font-mono text-[9px] text-white/30 mt-0.5">
                        {ev.soldOut ? "SOLD OUT" : `${ev.totalSeats - ev.seatsBooked} seats left`}
                      </p>
                    </div>

                    <button
                      disabled={ev.soldOut}
                      onClick={() => onOpenBooking(ev)}
                      className={`flex items-center gap-1.5 font-sans text-[10px] font-black uppercase tracking-widest px-4 py-2.5 rounded-lg cursor-pointer transition-all ${
                        ev.soldOut
                          ? "bg-white/5 text-white/20 border border-white/5 cursor-not-allowed"
                          : "bg-white text-black hover:bg-white/90 hover:scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                      }`}
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      {ev.soldOut ? "FULL_ACCESS" : "Book Access"}
                    </button>
                  </div>
                </div>
              ))}
              {artist.events.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center bg-[#050507]/20 rounded-lg border border-dashed border-white/5">
                  <AlertCircle className="h-8 w-8 text-white/10 mb-2" />
                  <p className="font-sans text-xs text-white/40 font-semibold uppercase tracking-wider">ALL LIGHT SHADA TOUR LINKS ARE CURRENTLY SUSPENDED</p>
                  <p className="font-mono text-[8.5px] text-white/20 mt-1">Awaiting system reboot scheduling from orbital deck.</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
