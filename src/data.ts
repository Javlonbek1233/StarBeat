import { Artist, Track, CommunityPost, UpcomingEvent } from "./types";

export const TRACKS: Track[] = [
  // Aria-9
  {
    id: "t1",
    title: "Digital Horizon",
    artistId: "a1",
    artistName: "Aria-9",
    albumTitle: "Synthetic Dreams",
    duration: "2:15",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80",
    bpm: 128,
    style: "cyberpunk",
    visualizerPreset: "plasma"
  },
  {
    id: "t2",
    title: "Glass Neon Pulse",
    artistId: "a1",
    artistName: "Aria-9",
    albumTitle: "Synthetic Dreams",
    duration: "1:58",
    coverUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=300&q=80",
    bpm: 140,
    style: "hyperpop",
    visualizerPreset: "neonWave"
  },
  {
    id: "t3",
    title: "Cybernetic Heart",
    artistId: "a1",
    artistName: "Aria-9",
    albumTitle: "Future Perfect",
    duration: "2:40",
    coverUrl: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=300&q=80",
    bpm: 115,
    style: "vaporwave",
    visualizerPreset: "matrix"
  },

  // Neon Sentinel
  {
    id: "t4",
    title: "Grid Runner",
    artistId: "a2",
    artistName: "Neon Sentinel",
    albumTitle: "Cyber-Deck Sessions",
    duration: "3:05",
    coverUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=300&q=80",
    bpm: 120,
    style: "synthwave",
    visualizerPreset: "retroBars"
  },
  {
    id: "t5",
    title: "Laser Highway",
    artistId: "a2",
    artistName: "Neon Sentinel",
    albumTitle: "Cyber-Deck Sessions",
    duration: "2:30",
    coverUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=300&q=80",
    bpm: 110,
    style: "synthwave",
    visualizerPreset: "neonWave"
  },
  {
    id: "t6",
    title: "Outrun Tokyo",
    artistId: "a2",
    artistName: "Neon Sentinel",
    albumTitle: "Outrun Overdrive",
    duration: "2:50",
    coverUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80",
    bpm: 132,
    style: "synthwave",
    visualizerPreset: "retroBars"
  },

  // V01D-W4LKER
  {
    id: "t7",
    title: "Orbital Cold Station",
    artistId: "a3",
    artistName: "V01D-W4LKER",
    albumTitle: "Absolute Zero",
    duration: "3:24",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80",
    bpm: 80,
    style: "ambient",
    visualizerPreset: "matrix"
  },
  {
    id: "t8",
    title: "Quantum Event Horizon",
    artistId: "a3",
    artistName: "V01D-W4LKER",
    albumTitle: "Absolute Zero",
    duration: "4:00",
    coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80",
    bpm: 90,
    style: "ambient",
    visualizerPreset: "plasma"
  }
];

export const EVENTS: UpcomingEvent[] = [
  {
    id: "e1",
    artistId: "a1",
    artistName: "Aria-9",
    city: "Neo-Tokyo",
    venue: "Shibuya Prism Dome",
    date: "2026-07-15",
    time: "21:00",
    ticketPrice: 85,
    totalSeats: 150,
    seatsBooked: 134,
    soldOut: false
  },
  {
    id: "e2",
    artistId: "a1",
    artistName: "Aria-9",
    city: "Neo-Berlin",
    venue: "Zero Gravity Club",
    date: "2026-08-02",
    time: "23:00",
    ticketPrice: 95,
    totalSeats: 100,
    seatsBooked: 98,
    soldOut: false
  },
  {
    id: "e3",
    artistId: "a2",
    artistName: "Neon Sentinel",
    city: "New San Francisco",
    venue: "Silicon Plaza Amphitheatre",
    date: "2026-06-30",
    time: "20:30",
    ticketPrice: 65,
    totalSeats: 250,
    seatsBooked: 248,
    soldOut: false
  },
  {
    id: "e4",
    artistId: "a2",
    artistName: "Neon Sentinel",
    city: "Neo-London",
    venue: "Charing Cross VR Stadium",
    date: "2026-07-28",
    time: "22:00",
    ticketPrice: 75,
    totalSeats: 300,
    seatsBooked: 300,
    soldOut: true
  },
  {
    id: "e5",
    artistId: "a3",
    artistName: "V01D-W4LKER",
    city: "Orbit Base 4",
    venue: "The Star Deck Experience",
    date: "2026-09-01",
    time: "02:00",
    ticketPrice: 150,
    totalSeats: 50,
    seatsBooked: 21,
    soldOut: false
  }
];

export const ARTISTS: Artist[] = [
  {
    id: "a1",
    name: "Aria-9",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    coverImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80",
    bio: "The world's premium fully cybernetic bio-holo vocalist. Engineered with dual quantum vocal processing chips and real-time biometric mood matching. Aria-9 blends extreme hyperpop, soaring future-bass harmonies, and glitch micro-beats to create high-octane neon cyber anthems.",
    genre: "Glitch Hyperpop / Cybersynthetic Vocaloid",
    tags: ["Cybernetic", "Vocaloid", "Quantum-Beats", "Neon"],
    subscribers: 1245000,
    popularTracks: TRACKS.filter((t) => t.artistId === "a1"),
    albums: [
      {
        id: "al1",
        title: "Synthetic Dreams",
        cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80",
        year: 2025,
        tracksCount: 12
      },
      {
        id: "al2",
        title: "Future Perfect",
        cover: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=300&q=80",
        year: 2026,
        tracksCount: 8
      }
    ],
    events: EVENTS.filter((e) => e.artistId === "a1")
  },
  {
    id: "a2",
    name: "Neon Sentinel",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    coverImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
    bio: "Formed in the deepest cyber-alleys of Neo-Berlin, Neon Sentinel uses modified old-world modular components connected to neural synthesizer deck boards. Specializing in high-BPM cinematic outrun synthwave and heavy digital bassline pulses that represent the mechanical heart of the machine.",
    genre: "Retro Outrun / Heavy Modular Synthwave",
    tags: ["Modular", "110-BPM", "Analog", "Outrun"],
    subscribers: 852000,
    popularTracks: TRACKS.filter((t) => t.artistId === "a2"),
    albums: [
      {
        id: "al3",
        title: "Cyber-Deck Sessions",
        cover: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=300&q=80",
        year: 2024,
        tracksCount: 10
      },
      {
        id: "al4",
        title: "Outrun Overdrive",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80",
        year: 2026,
        tracksCount: 9
      }
    ],
    events: EVENTS.filter((e) => e.artistId === "a2")
  },
  {
    id: "a3",
    name: "V01D-W4LKER",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    bio: "Operating strictly from an orbital space deck floating in the low-Earth ionosphere. V01D-W4LKER uses radio cosmic wave telemetry, quantum decay algorithms, and sub-zero oscillators to create cold, majestic synth ambient tracks that feel like endless void drift.",
    genre: "Space Ambient / Cosmic Drone / Glitch Ambient",
    tags: ["Orbital", "Cosmic", "Glitch", "Ambient"],
    subscribers: 412000,
    popularTracks: TRACKS.filter((t) => t.artistId === "a3"),
    albums: [
      {
        id: "al5",
        title: "Absolute Zero",
        cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=300&q=80",
        year: 2025,
        tracksCount: 6
      }
    ],
    events: EVENTS.filter((e) => e.artistId === "a3")
  }
];

export const INITIAL_POSTS: CommunityPost[] = [
  {
    id: "p1",
    author: "Tetsuo_77",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80",
    role: "fan",
    text: "Just pre-booked my tickets for Aria-9 at Shibuya Dome! The visualizer update looks so insane. Anyone else going to the Shibuya Prism Dome show?! Let's set up a pre-show net-link meet!",
    timestamp: "2 hours ago",
    likes: 42,
    comments: [
      {
        id: "c1",
        author: "CyberKitten",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
        text: "Yes!! Me and my crew are beaming in from Neo-Osaka. Let's register a lobby on the holoplanet!",
        timestamp: "1 hour ago"
      },
      {
        id: "c2",
        author: "Aria-9",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80",
        text: "ACCESS PROTOCOL ENABLED: See you on the high-nodes, Tetsuo_77! Shibuya Dome will have custom-calibrated sensory triggers this time. Bring your optic rigs cleared.",
        timestamp: "45 mins ago",
        isArtist: true
      }
    ],
    artistReplied: true
  },
  {
    id: "p2",
    author: "S0und_Geek",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=80&q=80",
    role: "fan",
    text: "Can we talk about the modular patch Neon Sentinel used on 'Laser Highway'?! That filter sweep at 1:15 feels like a neural-link surge. Anybody know what physical module he's piping into the deck?",
    timestamp: "4 hours ago",
    likes: 18,
    comments: [
      {
        id: "c3",
        author: "Neon Sentinel",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80",
        text: "SENTINEL AUDIO LOG: It's a reconstructed 1984 Eurorack VCO combined with custom high-pass frequency dampeners feedbacked through our cyberdeck's local audio buffer. Glad you noticed the grit.",
        timestamp: "3 hours ago",
        isArtist: true
      }
    ],
    artistReplied: true
  },
  {
    id: "p3",
    author: "Cosmo_Drifter",
    avatar: "https://images.unsplash.com/photo-1527983359383-4758693f760c?auto=format&fit=crop&w=80&q=80",
    role: "fan",
    text: "Beaming in while drifting above Kepler orbit. V01D-W4LKER's 'Orbital Cold Station' is pure atmospheric transcendence. Highly recommended for zero-g solar shield hacking.",
    timestamp: "1 day ago",
    likes: 56,
    comments: []
  }
];
