export interface PortfolioProject {
  id: number;
  title: string;
  category: "WEDDING" | "CORPORATE" | "EVENT" | "DOCUMENTARY" | "MUSIC";
  year: number;
  location?: string;
  image: string;
  slug?: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  included: string[];
  startingPrice: string;
  image: string;
  slug: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  duration: string;
  format: string;
  timeline: string;
  crewSize: string;
  locations: string[];
  equipment: string[];
  challenge: string;
  solution: string;
  results: string;
  image: string;
  stats: { label: string; value: string }[];
  tags: string[];
}

export interface TeamMember {
  id: number;
  name: string;
  title: string;
  bio: string;
  image: string;
}

export interface Milestone {
  year: number;
  event: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: "The Rawat Wedding, Mussoorie",
    category: "WEDDING",
    year: 2024,
    location: "Mussoorie",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
    slug: "rawat-wedding-mussoorie",
  },
  {
    id: 2,
    title: "ShivalikTech Product Launch",
    category: "CORPORATE",
    year: 2024,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    slug: "shivaliktech-brand-film",
  },
  {
    id: 3,
    title: "Char Dham Cultural Documentary",
    category: "DOCUMENTARY",
    year: 2023,
    location: "Uttarkashi",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
  },
  {
    id: 4,
    title: "ITBP Foundation Day",
    category: "EVENT",
    year: 2023,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
  },
  {
    id: 5,
    title: "Arjun Rawat Music Video",
    category: "MUSIC",
    year: 2023,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
  },
  {
    id: 6,
    title: "Pahadi Seb Orchards Brand Film",
    category: "CORPORATE",
    year: 2023,
    location: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  },
  {
    id: 7,
    title: "The Clement Hotel Promo",
    category: "CORPORATE",
    year: 2022,
    location: "Mussoorie",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
  },
  {
    id: 8,
    title: "Negi-Bisht Wedding, Dehradun",
    category: "WEDDING",
    year: 2022,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
  },
  {
    id: 9,
    title: "Uttarakhand Tourism Short Film",
    category: "DOCUMENTARY",
    year: 2022,
    location: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: 10,
    title: "Lohri Night Concert Coverage",
    category: "EVENT",
    year: 2022,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
  },
  {
    id: 11,
    title: "Real Estate Walkthrough — Dehradun Villas",
    category: "CORPORATE",
    year: 2021,
    location: "Dehradun",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  },
  {
    id: 12,
    title: "Uttarkashi Heritage Project",
    category: "DOCUMENTARY",
    year: 2021,
    location: "Uttarkashi",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
  },
  {
    id: 13,
    title: "Corporate Retreat Coverage",
    category: "EVENT",
    year: 2021,
    location: "Mussoorie",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    id: 14,
    title: "Himalayan Trekking Brand Film",
    category: "CORPORATE",
    year: 2020,
    location: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
  },
  {
    id: 15,
    title: "Pre-Wedding: Valley of Flowers",
    category: "WEDDING",
    year: 2020,
    location: "Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "RB Production transformed our brand narrative. The corporate film they created for us won us three new enterprise clients within a month of release.",
    name: "Arjun Mehta",
    title: "CMO, TechVista Solutions",
    avatar: "https://i.pravatar.cc/80?img=1",
  },
  {
    id: 2,
    quote:
      "Their eye for detail is unmatched. Every frame was intentional. The documentary they made about our factory workers brought us to tears — and it went viral.",
    name: "Priya Sharma",
    title: "Head of Communications, IndoSteel Group",
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: 3,
    quote:
      "We've worked with production companies across Mumbai, Delhi and Bangalore. None come close to RB Production's creative vision and professional delivery.",
    name: "Rahul Kapoor",
    title: "Brand Director, Nexus Retail",
    avatar: "https://i.pravatar.cc/80?img=8",
  },
  {
    id: 4,
    quote:
      "The TVC they produced for us aired on primetime and our sales numbers spoke for themselves. 27% increase in the first quarter post-campaign.",
    name: "Sunita Agarwal",
    title: "VP Marketing, NutriPlus Foods",
    avatar: "https://i.pravatar.cc/80?img=10",
  },
  {
    id: 5,
    quote:
      "From concept to final cut, they were with us every step. The event coverage reel was delivered the same night — our team was blown away.",
    name: "Dev Anand Krishnan",
    title: "Events Head, Infosys",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    id: 6,
    quote:
      "Cinematic quality that rivals Bollywood production values, at a fraction of the cost and with ten times the personal attention.",
    name: "Meera Pillai",
    title: "Founder, Bloom Wellness",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
  {
    id: 7,
    quote:
      "Our YouTube channel went from 10K to 400K subscribers in six months after RB Production started creating our content strategy and films.",
    name: "Karan Bajaj",
    title: "CEO, LearnFast EdTech",
    avatar: "https://i.pravatar.cc/80?img=17",
  },
  {
    id: 8,
    quote:
      "The aerial cinematography they captured for our real estate project made our inventory sell out in 48 hours. Absolutely stunning work.",
    name: "Vikram Singh",
    title: "MD, Pinnacle Realty",
    avatar: "https://i.pravatar.cc/80?img=20",
  },
  {
    id: 9,
    quote:
      "They made our annual report film feel like a feature documentary. The board was moved. Clients shared it without being asked to.",
    name: "Anjali Nair",
    title: "Director of Strategy, FinEdge Capital",
    avatar: "https://i.pravatar.cc/80?img=3",
  },
  {
    id: 10,
    quote:
      "Professional, creative, punctual, and always exceeding expectations. RB Production is our only production partner — for everything.",
    name: "Rohit Verma",
    title: "Head of Marketing, AutoDrive Motors",
    avatar: "https://i.pravatar.cc/80?img=6",
  },
  {
    id: 11,
    quote:
      "The behind-the-scenes content they created for our fashion show generated more buzz than the show itself. Social media went wild.",
    name: "Simran Kaur",
    title: "Creative Director, Aura Fashion House",
    avatar: "https://i.pravatar.cc/80?img=9",
  },
  {
    id: 12,
    quote:
      "Working with RB Production felt like collaborating with a partner who cared about our vision as much as we did — or more.",
    name: "Ashish Tiwari",
    title: "Co-Founder, GreenBuild Constructions",
    avatar: "https://i.pravatar.cc/80?img=14",
  },
];

export const services: Service[] = [
  {
    id: 1,
    slug: "wedding-films",
    title: "Wedding & Pre-Wedding Films",
    description:
      "We transform your most sacred day into a cinematic legacy. From the intimate morning rituals to the grand reception, every tear, laugh, and stolen glance is preserved with the precision of a feature film. Our team brings cinema-grade equipment and documentary sensibility to every wedding we cover.",
    icon: "Heart",
    included: [
      "Pre-shoot consultation & creative brief",
      "Full-day coverage (up to 16 hours)",
      "2 professional cinematographers",
      "Drone aerial shots",
      "Highlight reel (3–5 minutes)",
      "Full-length cinematic edit",
      "Professional color grading",
      "Delivered in 4K resolution",
    ],
    startingPrice: "₹75,000",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
  },
  {
    id: 2,
    slug: "corporate-brand-films",
    title: "Corporate & Brand Films",
    description:
      "Your brand has a story that deserves to be told cinematically. We create visual identity films, product launch videos, internal communications, and executive portraits that communicate authority, trust, and vision — not just features and benefits.",
    icon: "Briefcase",
    included: [
      "Creative brief & concept development",
      "Scriptwriting support",
      "1–2 professional shoot days",
      "Director + full crew",
      "Voice-over arrangement",
      "Color grade & sound design",
      "3 revision rounds included",
      "Final cut in all formats",
    ],
    startingPrice: "₹50,000",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  },
  {
    id: 3,
    slug: "event-coverage",
    title: "Event & Live Coverage",
    description:
      "Concerts, conferences, political rallies, award nights, sports events — our multi-camera event teams capture everything with professional precision. Nothing is missed, nothing is over-produced. Raw, real, and broadcast-ready.",
    icon: "Calendar",
    included: [
      "Pre-event briefing & walkthrough",
      "Multi-camera setup (2–4 cameras)",
      "Live monitoring",
      "Full event recording",
      "Same-day highlight (optional add-on)",
      "Final edit within 5 working days",
    ],
    startingPrice: "₹35,000",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80",
  },
  {
    id: 4,
    slug: "documentaries",
    title: "Documentaries",
    description:
      "We make documentaries that matter. Social impact films, government commissions, NGO stories, and Pahadi heritage projects — our editorial approach brings academic rigor and cinematic beauty to every subject we tackle.",
    icon: "Film",
    included: [
      "Research & pre-production",
      "Location scouting",
      "Multi-day shoot schedule",
      "Professional interview setup",
      "Archival research support",
      "Narration & sound design",
      "Color grade",
      "Broadcast-ready master file",
    ],
    startingPrice: "₹1,00,000",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=80",
  },
  {
    id: 5,
    slug: "commercial-photography",
    title: "Commercial Photography",
    description:
      "Products, real estate, food, fashion, and editorial photography for print and digital. We bring the same cinematic eye to stills that we bring to motion — every frame is composed with intention.",
    icon: "Aperture",
    included: [
      "Concept & prop arrangement",
      "Location or studio setup",
      "100+ edited images delivered",
      "Professional retouching",
      "Print-ready formats",
      "Digital-ready formats",
    ],
    startingPrice: "₹25,000",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80",
  },
  {
    id: 6,
    slug: "music-video-production",
    title: "Music Video Production",
    description:
      "Full-service music video production from concept to release. We've helped artists hit hundreds of thousands of views by combining strong visual storytelling with technical excellence in cinematography, color, and editing.",
    icon: "Music",
    included: [
      "Concept development & storyboard",
      "Location scouting",
      "Full shoot day with crew",
      "Choreography support",
      "Professional color grade",
      "VFX & motion title design",
      "YouTube & Reel-ready export",
    ],
    startingPrice: "₹40,000",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    slug: "hdfc-bank-corporate-film",
    title: "Rebranding Through Cinema",
    client: "HDFC Bank",
    category: "Corporate Brand Film",
    duration: "3:45 min",
    format: "4K UHD, Dolby Audio",
    timeline: "6 weeks",
    crewSize: "35 members",
    locations: ["Mumbai", "Delhi", "Bengaluru"],
    equipment: [
      "RED Komodo 6K",
      "Arri Alexa Mini LF",
      "DJI Inspire 2",
      "Steadicam Archer 2",
      "Ronin 4D",
    ],
    challenge:
      "Communicate HDFC Bank's 50-year legacy while feeling modern and aspirational to millennials. The brand needed to feel both trustworthy and innovative simultaneously.",
    solution:
      "Developed a 'Then vs Now' narrative arc — archival-style black-and-white footage intercut with vibrant 4K color present-day scenes. Cast real HDFC employees alongside actors. Used drone aerials of iconic branches. Composed an original orchestral score blending classical Indian ragas with contemporary strings. Color graded in DaVinci Resolve 18, VFX in After Effects, audio mix at Dolby Atmos standard.",
    results:
      "4.2 million views in 30 days. 38% increase in brand recall score. Won Gold at Promax India Awards 2023. Used in 600+ HDFC branches as lobby film.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Views in 30 Days", value: "4.2M" },
      { label: "Brand Recall", value: "+38%" },
      { label: "Branches", value: "600+" },
      { label: "Award", value: "Gold" },
    ],
    tags: ["Corporate", "Brand Film", "4K", "Award-Winning"],
  },
  {
    id: "2",
    slug: "tata-tea-tvc-campaign",
    title: "The Chai That Changed Everything",
    client: "Tata Tea",
    category: "Television Commercial",
    duration: "30s + 60s versions",
    format: "4K HDR, broadcast master",
    timeline: "4 weeks",
    crewSize: "42 on-set + 8 post-production",
    locations: ["Rajasthan", "Assam", "Mumbai"],
    equipment: [
      "ARRI Alexa 35",
      "Cooke S7/i lenses",
      "Technocrane 22ft",
      "Underwater housing rig",
    ],
    challenge:
      "Capture the emotional ritual of morning chai in Indian households — the moment of quiet before the world begins. Not a product demo — an emotional truth. Broadcast on Star Plus, Sony, Colors, Zee TV pan-India.",
    solution:
      "3 rounds of script workshops, 2 rounds of storyboard revisions. Location scouted Rajasthan havelis, Assam tea gardens, Mumbai chawl rooftops. Hybrid LED + tungsten setup for warm golden-hour feel any time of day. Original music by a Filmfare Award-winning composer.",
    results:
      "95% ad recall in post-campaign research. 22% sales uplift in Q3. Shortlisted at Cannes Lions 2024 — Film Craft. 18 million YouTube views.",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Ad Recall", value: "95%" },
      { label: "Sales Uplift", value: "+22%" },
      { label: "YouTube Views", value: "18M" },
      { label: "Festival", value: "Cannes" },
    ],
    tags: ["TVC", "Commercial", "Broadcast", "Cannes"],
  },
  {
    id: "3",
    slug: "tata-steel-documentary",
    title: "Inside the Machine",
    client: "Tata Steel",
    category: "Industrial Documentary",
    duration: "28 minutes",
    format: "4K, 5.1 Surround",
    timeline: "10 weeks",
    crewSize: "Custom specialist crew",
    locations: ["Jamshedpur Plant"],
    equipment: [
      "Sony FX9 (thermally shielded)",
      "Blackmagic URSA (night-vision config)",
      "Custom furnace housing rigs",
    ],
    challenge:
      "Filming inside 1500°C furnace environments with restricted zones. Coordinating with 4 plant departments. No actors — all real employees including a furnace operator (30 years), a young female engineer (first year), and a safety supervisor.",
    solution:
      "Thermally shielded Sony FX9 rigs for furnace zones. Night-vision Blackmagic URSA for low-light mill floor. All-natural sound interviews — no studio voiceover. 380 hours of raw footage cut to 28 minutes. Motion graphics explaining steel process. Subtitles in 4 languages. Dolby 5.1 audio mix.",
    results:
      "Screened at World Steel Association Annual Congress. 500,000 internal views. Won Best Industrial Film at Mumbai International Film Festival (MIFF) 2024.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Raw Footage", value: "380hrs" },
      { label: "Internal Views", value: "500K" },
      { label: "Award", value: "MIFF 2024" },
      { label: "Languages", value: "4" },
    ],
    tags: ["Documentary", "Industrial", "Award-Winning", "4K"],
  },
  {
    id: "4",
    slug: "byjus-summit-2024",
    title: "Summit 2024",
    client: "BYJU'S",
    category: "Event Coverage + Highlight Film",
    duration: "12 min master film + daily reels",
    format: "Multi-camera 4K live + post",
    timeline: "3-day event + 2 weeks post",
    crewSize:
      "19 crew (8 camera ops, 2 drone, 4 photographers, 2 live stream engineers, 1 director, 2 ADs)",
    locations: ["Pragati Maidan, New Delhi"],
    equipment: [
      "8x Sony FX6",
      "2x DJI Mavic 3 Pro",
      "4x Canon R5 (photo)",
      "Tricaster live switching",
      "OBS streaming rig",
    ],
    challenge:
      "12,000 attendees, 6 simultaneous breakout sessions, DGCA permits for drones, real-time social media publishing, live stream to 40,000 viewers, same-day highlight reel delivery each night.",
    solution:
      "72-hour pre-event setup. 14-hour shooting days. 8-camera split deployment for 6 sessions simultaneously. Real-time color correction pipeline for live stream. Social media editor publishing Reels/Stories within 2 hours of each session. Same-day highlight reels delivered by midnight.",
    results:
      "Live stream peaked at 41,200 concurrent viewers. Highlight reels: 8.5M combined views. Won Best Event Coverage — Indian Content Marketing Awards 2024.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    stats: [
      { label: "Live Viewers", value: "41.2K" },
      { label: "Combined Views", value: "8.5M" },
      { label: "Attendees", value: "12K" },
      { label: "Award", value: "ICMA 2024" },
    ],
    tags: ["Event", "Live Stream", "Conference", "Award-Winning"],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Vikash Raturi",
    title: "Creative Director & Lead Cinematographer",
    bio: "Vikash is the visual architect behind RB Production. With 8+ years of experience behind the lens, he brings a documentary filmmaker's eye to every genre — from intimate weddings to large-scale government commissions.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: 2,
    name: "Rohit Raturi",
    title: "Production Head & Director of Photography",
    bio: "Rohit oversees every production from brief to delivery. His background in commercial photography and corporate filmmaking ensures RB Production delivers technically flawless work on every project.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    id: 3,
    name: "Aditya Negi",
    title: "Senior Editor & Colorist",
    bio: "Aditya's color grading and editing craft is what transforms raw footage into cinematic storytelling. His color signature — warm, contrasty, and emotionally resonant — defines the RB Production aesthetic.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 4,
    name: "Preet Singh",
    title: "Sound Designer & Audio Engineer",
    bio: "Preet brings the sonic dimension to every RB Production deliverable. From ambient field recordings in Himalayan villages to studio-quality voice-overs, his audio work elevates every frame.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
  {
    id: 5,
    name: "Rahul Bisht",
    title: "Drone Operator & Camera Operator",
    bio: "Rahul pilots the aerial perspective that defines RB Production's mountain cinematography. His drone work has become iconic in the Uttarakhand production scene.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  },
];

export const milestones: Milestone[] = [
  {
    year: 2018,
    event:
      "Founded in Dehradun — first local event coverage and wedding photography",
  },
  {
    year: 2019,
    event: "First government documentary commission from Uttarakhand state",
  },
  {
    year: 2020,
    event: "Expanded into corporate video production and brand films",
  },
  {
    year: 2021,
    event: "50+ weddings covered across North India; full-time team assembled",
  },
  {
    year: 2022,
    event: "First music video production exceeds 4 lakh YouTube views",
  },
  {
    year: 2023,
    event:
      "100+ projects milestone; full post-production studio launched in Dehradun",
  },
  {
    year: 2024,
    event:
      "Team expanded to 8 full-time crew members; national client portfolio",
  },
  {
    year: 2025,
    event: "200+ projects completed | Serving clients across India and beyond",
  },
];
