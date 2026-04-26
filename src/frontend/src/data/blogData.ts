export interface BlogSection {
  type: "intro" | "heading" | "paragraph" | "list" | "stat-card" | "quote";
  heading?: string;
  text?: string;
  items?: string[];
  stats?: { value: string; label: string }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category:
    | "Production Guide"
    | "Legal & Technical"
    | "Client Guide"
    | "Technical"
    | "Marketing Insights";
  readTime: string;
  date: string;
  author: string;
  coverImage: string;
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "corporate-film-production-guide-2024",
    title:
      "The Complete Guide to Corporate Film Production in 2024: From Brief to Broadcast",
    excerpt:
      "Corporate films have evolved from boardroom slideshows to cinematic brand stories. This guide covers everything from writing your first brief to delivering the broadcast master.",
    category: "Production Guide",
    readTime: "12 min",
    date: "March 15, 2024",
    author: "Rajan Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1585152968223-2c2b8b4da2e9?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "Corporate films have evolved from boardroom slide-shows to cinematic brand stories that compete with Hollywood trailers. In 2024, brands like Nike, Apple, Patagonia, and Indian giants like Tata and Infosys use film as their most powerful brand asset. This guide covers everything — from writing your first brief to delivering the broadcast master.",
      },
      { type: "heading", heading: "What Is a Corporate Film?" },
      {
        type: "paragraph",
        text: "A corporate film is a professionally produced video created to serve a business objective — not to entertain general audiences, but to move a specific audience toward a specific action. Unlike TV commercials, corporate films prioritize depth over brevity. They tell a story that an advertisement cannot afford the time to tell.",
      },
      {
        type: "list",
        heading: "Types of Corporate Films",
        items: [
          "Brand Films — The flagship storytelling format. Communicates brand values, culture, and vision.",
          "Product Launch Films — Cinematic reveals for new products or services, often debuted at events.",
          "Investor Films — Used in boardrooms, pitch decks, and investor portals to communicate confidence.",
          "Culture Films — Employee recruitment and retention tools. Shows life inside the company.",
          "CSR Documentaries — Long-form stories about social impact initiatives. Often 5–15 minutes.",
          "Training Films — Internal knowledge transfer, onboarding, and compliance.",
        ],
      },
      { type: "heading", heading: "Pre-Production — The Foundation" },
      {
        type: "paragraph",
        text: "Great corporate films are won in pre-production, not on set. A typical 3-minute corporate film requires 6–8 weeks total — with at least 2 weeks in pre-production. Script development follows a 3-act structure: establish the world, introduce the conflict or aspiration, resolve with the brand's role. Storyboarding translates the script into visual language before a single frame is shot.",
      },
      {
        type: "list",
        heading: "Pre-Production Budget Breakdown (typical 3-min film)",
        items: [
          "Crew (director, DOP, sound, AD, PA): 35–40% of total budget",
          "Equipment rental (cameras, lenses, lighting, grip): 20–25%",
          "Locations (permits, set design, travel & accommodation): 15–20%",
          "Post-production (edit, grade, VFX, music licensing): 20–25%",
          "Casting (actors or real employees, hair/makeup): 5–10%",
        ],
      },
      { type: "heading", heading: "Production — On Set" },
      {
        type: "paragraph",
        text: "Camera choice in 2024 is about color science, not megapixels. The RED Komodo 6K is favored for run-and-gun corporate work — compact, high resolution, excellent in mixed lighting. The ARRI Alexa Mini LF is the gold standard for premium brand films where skin tones and film-like rendering are paramount. The Sony FX3/FX6 series hits the sweet spot for budget-conscious productions that still demand professional results.",
      },
      {
        type: "paragraph",
        text: "B-roll ratio is critical. A well-edited corporate film runs approximately 70% B-roll to 30% interviews or scripted scenes. This is not arbitrary — viewers engage with visual storytelling, not talking heads. A common mistake is under-shooting B-roll and then struggling in the edit suite with nothing to cut to.",
      },
      { type: "heading", heading: "Post-Production" },
      {
        type: "paragraph",
        text: "The edit is where the film is truly made. A tight editorial structure for a 3-minute corporate film might be: 30-second hook (problem/aspiration), 90 seconds of story development, 30-second climax (transformation or result), 30-second brand resolution. Color grading should serve the story — not show off. A custom DaVinci Resolve grade calibrated to your brand colors is worth more than a generic Instagram LUT.",
      },
      {
        type: "list",
        heading: "Delivery Format Checklist",
        items: [
          "Broadcast master: Apple ProRes 4444, 4K, 25fps",
          "Web delivery: H.264 or H.265, 1080p, optimized for YouTube/LinkedIn/Vimeo",
          "Social cutdowns: 9:16 vertical (Reels/Stories/Shorts), 1:1 square (Instagram feed)",
          "Email thumbnail: Custom 16:9 thumbnail with play button overlay",
          "Lobby/event screen: High-bitrate MP4, screen-specific resolution",
        ],
      },
      { type: "heading", heading: "Distribution Strategy" },
      {
        type: "paragraph",
        text: "A corporate film without a distribution strategy is a tree falling in an empty forest. Place your film on your website hero to increase conversion rates by up to 80% (Unbounce). Publish to YouTube for SEO discoverability — corporate films often rank for branded search queries. LinkedIn is the highest-ROI platform for B2B corporate films: video posts get 5x more engagement than text.",
      },
      {
        type: "stat-card",
        stats: [
          { value: "80%", label: "Higher landing page conversion with video" },
          { value: "5x", label: "More LinkedIn engagement with video vs text" },
          { value: "65%", label: "Higher email CTR with video thumbnails" },
          {
            value: "40%",
            label: "Higher sales close rate with film in pitch deck",
          },
        ],
      },
      {
        type: "quote",
        text: "The corporate film is no longer a nice-to-have. In 2024, brands that invest in high-quality film content see measurable ROI — from investor confidence to consumer trust to employee pride.",
      },
    ],
  },
  {
    id: "2",
    slug: "dgca-drone-laws-india-2024",
    title:
      "Drone Cinematography Laws in India 2024: Complete DGCA Compliance Guide for Filmmakers",
    excerpt:
      "Everything a production company needs to know about DGCA regulations, Digital Sky Platform registration, NPNT compliance, and getting commercial shoot permits.",
    category: "Legal & Technical",
    readTime: "9 min",
    date: "February 28, 2024",
    author: "Bhavesh Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "India's drone industry is booming — and so is the regulatory framework governing it. The Directorate General of Civil Aviation (DGCA) has overhauled the rules with the Drone Rules 2021 and subsequent Civil Aviation Requirements (CAR). For production companies, understanding compliance is not optional — it's the difference between a legal commercial shoot and a ₹1 lakh penalty.",
      },
      { type: "heading", heading: "Drone Categories Under Indian Law" },
      {
        type: "list",
        items: [
          "Nano: Weight ≤250g, altitude ≤50ft. No registration, no permit required in uncontrolled airspace.",
          "Micro: 250g–2kg. Require Digital Sky registration and Unique Identification Number (UIN).",
          "Small: 2kg–25kg. Full NPNT compliance, UIN, insurance mandatory. Most commercial cinema drones fall here.",
          "Medium: 25kg–150kg. Rare in filmmaking. Full government approval required.",
          "Large: >150kg. No civilian commercial use.",
        ],
      },
      { type: "heading", heading: "The Digital Sky Platform" },
      {
        type: "paragraph",
        text: "All commercial drone operators must register on the Digital Sky Platform (digitalsky.dgca.gov.in). This is where you obtain your Unique Identification Number (UIN) — essentially a drone's license plate. The platform also handles Permission for Flight (PFF) applications for controlled zones, and hosts the NPNT compliance infrastructure.",
      },
      { type: "heading", heading: "NPNT — No Permission, No Takeoff" },
      {
        type: "paragraph",
        text: "NPNT is India's real-time drone flight authorization system. Your drone's flight controller communicates with Digital Sky servers. If permission hasn't been granted for the specific location, date, and altitude window you've requested, the drone physically cannot arm its motors. Every Small and Medium category drone used commercially must be NPNT-compliant. Verify your drone's firmware supports NPNT before any commercial shoot.",
      },
      { type: "heading", heading: "Airspace Zones" },
      {
        type: "list",
        items: [
          "Red Zone: Prohibited. No civilian drone flight permitted. Areas within 5km of international airports, military installations, border areas.",
          "Yellow Zone: Controlled. Requires prior permission from Air Traffic Control (ATC) 24–48 hours before flight. Includes areas within 12km of airports.",
          "Green Zone: Uncontrolled. Flights up to 400ft AGL permitted without prior ATC permission (UIN still required for commercial operators).",
        ],
      },
      { type: "heading", heading: "Permits for Commercial Film Shoots" },
      {
        type: "list",
        items: [
          "UIN (Unique Identification Number) — Register on Digital Sky. 7–14 business days.",
          "UAOP (Unmanned Aircraft Operator Permit) — Required for all commercial Small+ drone operations. Apply to DGCA.",
          "Permission for Flight (PFF) — For specific shoot dates in controlled zones. Apply 72hrs in advance minimum.",
          "Local Police NOC — Required in many states for public events and crowd filming.",
          "Location Permits — State film development corporation permits if shooting in specific heritage sites or restricted areas.",
        ],
      },
      { type: "heading", heading: "Night Flying, Insurance & Penalties" },
      {
        type: "paragraph",
        text: "Night flying with drones is permitted only with specific DGCA approval and is rarely granted for commercial shoots. Insurance is mandatory for Small and above category drones used commercially — minimum third-party liability cover of ₹1 crore is standard practice. Penalties for non-compliance range from ₹25,000 to ₹1 lakh for first offenses, with drone confiscation and potential criminal charges for repeat violations or flying in Red Zones.",
      },
      {
        type: "quote",
        text: "At RB Production, our drone team maintains all DGCA certifications and carries full commercial insurance. Every aerial shoot is pre-planned with Digital Sky PFF applications filed a minimum of 72 hours before lift-off.",
      },
    ],
  },
  {
    id: "3",
    slug: "how-to-brief-video-production-company",
    title:
      "How to Brief a Video Production Company: The 10-Point Brief That Gets You the Best Film",
    excerpt:
      "The best production companies in the world can only deliver great work when given a great brief. Here's the 10-point framework that removes ambiguity and gets you the film you actually want.",
    category: "Client Guide",
    readTime: "7 min",
    date: "January 20, 2024",
    author: "Rajan Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "The most common reason a corporate film fails to meet expectations is not a bad production company — it's a vague brief. When a client says 'we want something that feels premium and modern', that brief contains almost zero actionable information. Great briefs produce great films. Weak briefs produce expensive revisions, missed deadlines, and mutual frustration.",
      },
      { type: "heading", heading: "The 10-Point Production Brief" },
      {
        type: "list",
        heading: "Point 1: Brand Overview",
        items: [
          "What does your company do, in 2 sentences?",
          "What is your brand personality? (e.g., 'We are the confident challenger, not the institutional incumbent')",
          "What is the tone of your brand? (Warm/professional? Edgy/disruptive? Calm/authoritative?)",
        ],
      },
      {
        type: "list",
        heading: "Point 2: Film Objective (One Sentence)",
        items: [
          "'This film should make [TARGET AUDIENCE] feel [EMOTION] and then do [ACTION]'",
          "Example: 'This film should make mid-size business owners feel that HDFC Bank truly understands their growth challenges, and then book a discovery call with our business banking team.'",
        ],
      },
      {
        type: "list",
        heading: "Point 3: Target Audience",
        items: [
          "Primary viewer: Who is this film made for? Age, profession, mindset.",
          "Platform context: Will they watch this in a boardroom? On LinkedIn scrolling their feed? In a TV break?",
          "What do they already believe about your brand? What do you want them to believe after watching?",
        ],
      },
      {
        type: "paragraph",
        text: "Points 4–10: Key Message (one message only — the most common brief mistake is listing 8 messages), Tone of Voice (adjectives: e.g., 'bold, human, grounded'), Duration & Format (90s for social, 3min for website hero), Reference Films (share 3 films you admire — even from other industries), Distribution Plan (where will this live?), Timeline (include approval rounds), Budget Range (this affects everything — never hide the budget from your production partner).",
      },
      { type: "heading", heading: "Why Vague Briefs Cost More" },
      {
        type: "paragraph",
        text: "A vague brief generates a vague treatment, which generates a vague first cut, which generates revision rounds. Each revision round on a premium production costs 15–40% of the original shoot budget. A client who spends 4 hours writing a precise brief saves themselves 3–5 expensive revision rounds. This is not an opinion — it is the production industry's most consistent pattern.",
      },
      {
        type: "list",
        heading: "Red Flags in a Production Brief",
        items: [
          "'We'll know it when we see it' — This guarantees multiple revision rounds.",
          "'Make it like [Famous Brand Film]' — Without context on why you love it, this produces poor imitations.",
          "'Keep the budget flexible' — This means you don't have a budget. Every element of production is budget-constrained.",
          "'We need it in 2 weeks' — For a 3-minute corporate film, this eliminates pre-production entirely.",
          "'Just make it look good' — This is not a film objective. Good-looking films that say nothing fail.",
        ],
      },
      {
        type: "quote",
        text: "The brief is the contract between your vision and ours. The more specific you are, the more creatively free we become — because we're freed from guessing and can focus entirely on execution.",
      },
    ],
  },
  {
    id: "4",
    slug: "4k-6k-8k-resolution-guide",
    title:
      "4K vs 6K vs 8K: What Resolution Actually Matters for Your Brand Film",
    excerpt:
      "Most brand film buyers obsess over resolution. Most production professionals don't. Here's why color science, latitude, and lens choice matter infinitely more than megapixels.",
    category: "Technical",
    readTime: "8 min",
    date: "December 10, 2023",
    author: "Bhavesh Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "When clients ask us 'can you shoot in 8K?', the honest answer is: yes — but you almost certainly don't need it, and it might actually work against you. Resolution is the single most misunderstood specification in video production. This guide explains what you should actually care about.",
      },
      {
        type: "heading",
        heading: "Acquisition Resolution vs Delivery Resolution",
      },
      {
        type: "paragraph",
        text: "Production companies shoot at higher resolutions than the final delivery format for three reasons: reframing flexibility in the edit (shooting 6K to deliver 4K gives you 50% reframe headroom without quality loss), future-proofing (a 4K master from 2019 can now be used for 8K displays), and noise reduction (downsampling from a higher resolution reduces digital noise, producing cleaner images). This is why 'we shoot in 6K' doesn't mean your film is delivered in 6K.",
      },
      { type: "heading", heading: "Camera Comparison 2024" },
      {
        type: "list",
        items: [
          "ARRI Alexa 35: 4K sensor, 17 stops of dynamic range. The gold standard. Cinema productions, premium brand films. Price: ₹8,000–15,000/day rental.",
          "RED V-RAPTOR 8K: 8K resolution, high dynamic range. Preferred for effects-heavy productions needing reframe headroom. Price: ₹6,000–10,000/day.",
          "Sony VENICE 2: 8.6K, exceptional color science, full-frame. Broadcast and high-end commercial productions. Price: ₹7,000–12,000/day.",
          "Blackmagic URSA 12K: 12K resolution, excellent for documentary and corporate work on mid-level budgets. Price: ₹2,500–4,000/day.",
          "Sony FX3/FX6: 4K, compact, excellent auto-focus, affordable. Best choice for run-and-gun corporate and event work.",
        ],
      },
      {
        type: "heading",
        heading: "What Streaming Actually Delivers to Your Audience",
      },
      {
        type: "paragraph",
        text: "YouTube compresses every video to its own bitrate targets regardless of source resolution. A 4K upload on YouTube is transcoded at approximately 35–45 Mbps — a significant reduction from a ProRes master. Vimeo is slightly better for quality preservation. The practical reality: on a standard office monitor or MacBook screen, a well-graded 1080p film is often indistinguishable from a 4K delivery. What viewers notice is lighting quality, color grade, and motion — not resolution.",
      },
      { type: "heading", heading: "When Higher Resolution Actually Matters" },
      {
        type: "list",
        items: [
          "Cinema theatrical release: 4K DCP minimum, 2K for festivals.",
          "Large-format display (conference screens 10m+ wide): 4K minimum acquisition, 6K+ preferred.",
          "Virtual production (LED volume): 8K+ textures for convincing LED panels.",
          "Product shots requiring extreme reframe flexibility in post.",
          "Aerial/drone footage where digital zoom is part of post workflow.",
        ],
      },
      {
        type: "quote",
        text: "Stop asking 'what resolution do you shoot in?' Start asking 'what color science does your camera have and what grade will you apply in post?' That's where your brand film is actually made or broken.",
      },
    ],
  },
  {
    id: "5",
    slug: "corporate-video-roi-statistics-2024",
    title:
      "The ROI of Corporate Video: 23 Statistics Every Marketing Director Needs to Know in 2024",
    excerpt:
      "Data-backed proof that corporate video is the highest-ROI marketing channel available to B2B brands in 2024 — sourced from Wyzowl, HubSpot, LinkedIn, and Cisco.",
    category: "Marketing Insights",
    readTime: "6 min",
    date: "November 5, 2023",
    author: "Rajan Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "Every marketing director intuitively knows that video performs. But when it comes to boardroom budget conversations, intuition isn't enough. You need data. Below are 23 statistics that make the case for corporate video investment — sourced from Wyzowl's State of Video Marketing 2024, HubSpot Marketing Trends, LinkedIn Marketing Solutions, Cisco Annual Internet Report, Forbes, and Unbounce.",
      },
      {
        type: "stat-card",
        stats: [
          {
            value: "87%",
            label: "of marketers say video gives positive ROI (Wyzowl 2024)",
          },
          {
            value: "80%",
            label:
              "higher conversion when video is on a landing page (Unbounce)",
          },
          {
            value: "5x",
            label: "more LinkedIn engagement with video vs static posts",
          },
          {
            value: "65%",
            label: "higher email CTR when a video thumbnail is included",
          },
        ],
      },
      { type: "heading", heading: "Video & Brand Awareness" },
      {
        type: "list",
        items: [
          "96% of marketers say video has helped users understand their product or service better (Wyzowl 2024).",
          "Viewers retain 95% of a message delivered via video, vs 10% when reading text (Insivia).",
          "Brands using video marketing grow revenue 49% faster than non-video brands (WordStream).",
          "A website is 53x more likely to reach Google's front page if it includes video content (Forrester).",
        ],
      },
      { type: "heading", heading: "Video & B2B Sales" },
      {
        type: "list",
        items: [
          "59% of executives say they prefer watching video to reading text when both are available (Forbes).",
          "Corporate films included in sales presentations increase close rates by 40% (Aberdeen Group).",
          "Video in email subject lines increases open rates by 19% and CTR by 65% (Campaign Monitor).",
          "Decision-makers are 4x more likely to watch a video about a product than read about it (Google).",
          "B2B companies using video in their content strategy see 41% more web traffic from search vs non-video (Aberdeen Group).",
        ],
      },
      { type: "heading", heading: "Video & Employee/Investor Communications" },
      {
        type: "list",
        items: [
          "Culture films reduce recruitment cost-per-hire by 27% by attracting self-selected candidates (LinkedIn Talent Solutions).",
          "Internal communications delivered via video see 75% higher employee engagement than email memos (PwC).",
          "Investor presentations with video components raise 180% more funding on average (DocSend).",
          "Employee onboarding videos reduce time-to-productivity by 45% (SHRM).",
        ],
      },
      { type: "heading", heading: "Video & Social Platforms" },
      {
        type: "list",
        items: [
          "LinkedIn video gets 20x more shares than any other content format.",
          "YouTube is the world's 2nd largest search engine — corporate brand films often rank for branded queries.",
          "Instagram Reels with branded content get 67% more reach than static posts (Meta Business).",
          "Twitter/X video posts get 10x more engagement than photo posts.",
        ],
      },
      {
        type: "quote",
        text: "The question is no longer whether video delivers ROI. The question is how much ROI you're leaving on the table by not investing in it yet.",
      },
    ],
  },
  {
    id: "6",
    slug: "event-videography-masterclass",
    title:
      "Event Videography Masterclass: How to Cover a 3-Day Conference Like a Broadcast Network",
    excerpt:
      "From multi-camera deployment maps to same-day edit workflows — the complete professional playbook for covering large-scale conferences and corporate events.",
    category: "Production Guide",
    readTime: "11 min",
    date: "October 18, 2023",
    author: "Bhavesh Raturi",
    coverImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "intro",
        text: "Covering a 3-day conference is one of the most logistically complex productions in the corporate video world. Unlike a scripted shoot, live events are uncontrollable — keynotes run over, panels go off-agenda, and your highlight reel needs to be on the client's screen by 10 PM the same night. This masterclass shares our complete workflow from pre-event planning to final delivery.",
      },
      { type: "heading", heading: "Pre-Event Setup (72 Hours Before)" },
      {
        type: "list",
        items: [
          "Camera deployment map: physically walk every session room, main stage, breakout halls, registration area, and networking zone. Mark camera positions on a floor plan. Share with all camera operators 24 hours before.",
          "Technical rider review: obtain the AV contractor's speaker specs (microphone feeds, PA setup, LED screen layout). Negotiate access to a clean audio feed directly from the mixing desk — this eliminates PA bleed from your recordings.",
          "Power and connectivity mapping: identify power outlets at every camera position. Pre-run cables. Mark ethernet drops for live streaming.",
          "Backup equipment inventory: for every piece of critical equipment, have a backup. Two cameras minimum at main stage. Two laptops for editing. One backup streaming encoder.",
        ],
      },
      { type: "heading", heading: "Multi-Camera Deployment Strategy" },
      {
        type: "paragraph",
        text: "For a conference with a main stage and 4–6 breakout sessions, a professional crew deployment looks like this: Main Stage (Camera 1: wide locked-off audience shot, Camera 2: tight presenter handheld/shoulder, Camera 3: jib/crane for aerial main hall); Breakout Rooms (1 camera each for smaller sessions, 2 for major panels); Networking Areas (1 roaming documentary-style shooter for candid coverage); Drone Operator (exterior arrival shots, venue aerials — morning only to comply with DGCA daylight requirements).",
      },
      { type: "heading", heading: "The Same-Day Edit Workflow" },
      {
        type: "paragraph",
        text: "Delivering a highlight reel on the night of Day 1 requires a parallel production pipeline. While Day 1 is still ongoing, your editing team receives footage via high-speed transfer (minimum 1Gbps LAN connection to editing station). The editor follows a pre-built timeline template with the client's branding, lower thirds, and music pre-loaded. Selects are pre-graded using a project LUT. Deliverable: 90-second highlight reel, branded, music-synced, approved by client, rendered and uploaded to social media by 10 PM.",
      },
      {
        type: "list",
        heading: "Live Streaming Technical Setup",
        items: [
          "Encoder: Hardware encoder (Teradek Bolt or equivalent) connected to Tricaster for multi-camera input. Software backup: OBS on dedicated laptop.",
          "Bitrate: 8–12 Mbps for 1080p60 live stream. Higher for multi-platform simulcast.",
          "CDN: YouTube Live or Vimeo Live for enterprise. For large events, dedicated CDN (Wowza, AWS IVS) for stability.",
          "Redundancy: dual internet connections (primary venue ethernet + 4G/5G bonding device as failover). Test both 48 hours before.",
          "Latency: target <10 seconds end-to-end latency for audience interaction segments.",
        ],
      },
      { type: "heading", heading: "Audio Challenges in Convention Centers" },
      {
        type: "paragraph",
        text: "Convention center acoustics are notoriously problematic. High ceilings create echo. PA systems bleed into camera microphones. Crowd noise during networking sessions overwhelms direct audio. Solution stack: (1) Direct audio feed from AV mixer for all sessions — this is clean, mic-routed audio. (2) Wireless lavs on all key speakers as backup. (3) Boom operator for networking/candid coverage. (4) Audio processing in post: iZotope RX for noise reduction, de-echo, and dialogue cleanup.",
      },
      {
        type: "list",
        heading: "Post-Event Deliverables Checklist",
        items: [
          "3x same-day highlight reels (90 seconds, 1 per day) — delivered night of each event day",
          "1x master event film (8–15 min) — delivered within 5 business days",
          "200+ edited photography selections — delivered within 3 business days",
          "Social cutdowns: 15x short-form clips (30–60 sec, 9:16 format for Reels/Stories)",
          "Speaker interview clips: 1–2 min individual clips per speaker, branded for LinkedIn",
          "Full-session recordings: unedited, clearly labeled, organized by room and day",
          "Sponsor content: dedicated sponsor mentions and logo appearances cut for sponsor reporting",
        ],
      },
      {
        type: "quote",
        text: "Event coverage is 80% preparation and 20% execution. By the time the doors open on Day 1, every position, every cable, every edit template, and every delivery schedule should already be locked.",
      },
    ],
  },
];
