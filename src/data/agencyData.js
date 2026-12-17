export const agencyInfo = {
  name: "COMCOM Group International",
  legalName: "COMCOM Group LLC",
  delawareFile: "10321177",
  delawareFiledDate: "September 4, 2025",
  ein: "98-1880888",
  uaeLicense: "5643",
  uaeLicenseIssued: "February 1, 2026",
  uaeLicenseValidTo: "January 31, 2027",
  uaeEntity: "ComCom FZC LLC (Ajman Media City Free Zone)",
  tunisiaEntity: "Winkom SARL (RNE #1275760R)",
  tagline: "Architects of Experiences. Content Creators. Impact Accelerators.",
  corePrinciple: "We Conceive. We Produce. We Amplify. We Scale.",
  accreditation: "Delaware Holding · UAE Commercial Hub · Tunisia Lab · KSA & Europe",
  domain: "comcomgroupcompany.com",
  officialSite: "comcomgroupcompany.com",
  hqUSA: "8 The Green, Suite A, Dover, DE 19901, USA",
  hqUAE: "AMC - Boulevard-B Building, BLB-S5-678, Ajman Media City, UAE",
  hqTunisia: "Centre d'affaires César, Rue Jean-Jacques Rousseau, Montplaisir, 1073 Tunis",
  hqKSA: "Riyadh, Kingdom of Saudi Arabia (Planned Office)",
  hqEurope: "Europe Liaison Office (In Progress)",
  phone: "+971 55 343 8881",
  phoneOffice: "+971 55 343 8881",
  email: "contact@comcomgroupcompany.com",
  emailInvest: "contact@comcomgroupcompany.com",
  whatsappUrl: "https://wa.me/971553438881?text=Hello%20COMCOM%20Group%20International%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.",
  socials: {
    instagram: "https://www.instagram.com/comcom.group/",
    facebook: "https://www.facebook.com/comcomgroup/?locale=fr_FR",
    youtube: "https://www.youtube.com/@drawersofficiel",
    whatsapp: "https://wa.me/971553438881"
  }
};

// 5-Pillar Main Navigation (`labelKey` resolves against navbar.links.* in locales/{en,fr,ar}.json)
export const navLinks = [
  { labelKey: "theGroup", href: "#about" },
  { labelKey: "studiosProduction", href: "#studios-production" },
  { labelKey: "liveExperiences", href: "#live-experiences" },
  { labelKey: "mediaVentures", href: "#media-ventures" },
  { labelKey: "contactPortal", href: "#contact" },
];

// Animated Impact Counters (parsed & animated on scroll by useCountUp)
export const quickStats = [
  {
    key: "attendees",
    value: "+500,000",
    label: "Attendees & Festival-goers Mobilized",
    detail: "Across summits, expos, festivals & arena tours"
  },
  {
    key: "audience",
    value: "+10,000,000",
    label: "Multi-Platform Digital Reach & Interactions",
    detail: "Views, impressions & creator syndication"
  },
  {
    key: "presence",
    value: "4",
    suffixKey: "hero.stats.presence.valueSuffix",
    label: "Operational Hubs",
    detail: "USA, UAE, Tunisia, KSA (+ Europe Liaison in progress)"
  },
  {
    key: "inHouse",
    value: "100%",
    suffixKey: "hero.stats.inHouse.valueSuffix",
    label: "In-House Execution",
    detail: "End-to-End (Concept → Studios → Live Regie)"
  },
];

export const achievementTicker = [
  "COMCOM Group LLC · Delaware File #10321177",
  "IRS EIN 98-1880888",
  "ComCom FZC LLC · Ajman Media City License #5643",
  "Winkom SARL · Tunis Creative & Engineering Lab (RNE #1275760R)",
  "+500,000 Attendees & Festival-goers Mobilized",
  "+10,000,000 Multi-Platform Digital Reach",
  "Tunisian Nights in Dubai · Jan–Mar 2027",
  "French Touch VIP Dinner · Palazzo Versace Dubai · Apr 9, 2027",
  "Global Village Tunisia · Tunis · Jul 10–17, 2027",
  "The Pet Carpet Dubai · Oct 23–30, 2027",
  "Arab African Investment Conference (AAIC) · Riyadh",
  "Original Podcasts: Adraj – Drawers · Énergie + · Ga3da Stream · Rubu' Qarn Music",
];

// Three Audience Routing Pathways
export const audiencePaths = [
  {
    category: "Brands & Institutions",
    badge: "Sponsorships & Campaigns",
    title: "Brands & Institutions",
    desc: "Sponsorships, Expo Pavilions, and multi-territory Influence Campaigns engineered for measurable reach.",
    cta: "Explore Sponsorships & Campaigns",
    action: "sponsorship",
    department: "COMCOM Advertising & Media"
  },
  {
    category: "Promoters & Broadcasters",
    badge: "Studios & Live Regie",
    title: "Promoters & Broadcasters",
    desc: "Turnkey Production, 4K/8K Studios, Cultural Festivals & Live Regie delivered end-to-end in-house.",
    cta: "Book Studios & Live Regie",
    action: "studios",
    department: "COMCOM Studios (Audiovisual)"
  },
  {
    category: "Investors & Sovereign Partners",
    badge: "Governance & Data Room",
    title: "Investors & Sovereign Partners",
    desc: "US Holding Governance (Delaware #10321177), multi-jurisdictional Compliance & gated Corporate Data Room.",
    cta: "Access Investor Data Room",
    action: "dataroom",
    department: "Group Headquarters"
  }
];

// The Tri-Engine Operational Framework
export const triEngines = [
  {
    num: "01",
    id: "production",
    anchorId: "engine-production",
    engine: "The Production Engine",
    subtitle: "COMCOM Studios · Magic Box Studios · Winkom Lab",
    badge: "Studios & Production",
    description: "End-to-end cinema, broadcast, VFX, and original audio production powered by our proprietary studios and Tunis engineering lab.",
    coreOps: [
      "4K/8K multi-cam broadcast capture & live streaming regie",
      "TV talk-shows, international documentaries & corporate films",
      "2D/3D VFX, motion design & professional photography",
      "Original podcasts (Énergie +, Adraj – Drawers, Ga3da Stream, Rubu' Qarn Music)"
    ],
    entities: ["COMCOM Studios", "Magic Box Studios", "Winkom Lab"]
  },
  {
    num: "02",
    id: "event",
    anchorId: "engine-event",
    engine: "The Event Engine",
    subtitle: "Summits · Trade Expos · Festivals · VIP Events",
    badge: "Live Experiences",
    description: "Turnkey conception, architectural staging, and full field execution for sovereign summits, international pavilions, and cultural festivals.",
    coreOps: [
      "Turnkey international conferences, summits & trade expos",
      "International expo pavilions & diplomatic VIP events",
      "Cultural festivals, arena tours & large-scale live regie",
      "Cashless RFID/NFC site ecosystems & crowd telemetry"
    ],
    entities: ["COMCOM Event & Expo", "COMCOM Entertainment", "COMCOM Tourism"]
  },
  {
    num: "03",
    id: "growth",
    anchorId: "engine-growth",
    engine: "The Growth Engine",
    subtitle: "CIA · Academies · Labels · Digital Publishing",
    badge: "Media & Ventures",
    description: "Amplifying brands, creators, and ventures through omni-channel advertising, talent representation, certified academies, and digital magazines.",
    coreOps: [
      "Digital marketing & 360° omni-channel advertising",
      "Influencer management & matchmaking via CIA",
      "Startup acceleration & executive / vocational training",
      "4 Digital Magazines (Influencers, Start Up, Mag Santé, Destinations)"
    ],
    entities: ["COMCOM Advertising", "COMCOM Consulting", "COMCOM Learning"]
  }
];

// The 8 Core Conglomerate Divisions, grouped cleanly under the 3 Operational Engines
export const divisions = [
  {
    id: "advertising",
    engineNum: "03",
    engineId: "growth",
    code: "01 / ADVERTISING",
    title: "COMCOM Advertising",
    tagline: "360° Omnichannel Broadcast & Digital",
    description: "Full-funnel media planning, TV commercials, radio, outdoor, and programmatic digital syndication.",
    services: [
      "Omnichannel media buying & digital growth strategy",
      "Broadcast TV commercials & billboard campaigns",
      "Programmatic SEO, paid social & creator funnels"
    ],
    stats: [
      { value: "10M+", label: "Digital Reach" },
      { value: "360°", label: "Media Mix" },
      { value: "60+", label: "Brands" }
    ]
  },
  {
    id: "event-expo",
    engineNum: "02",
    engineId: "event",
    code: "02 / EVENT & EXPO",
    title: "COMCOM Event & Expo",
    tagline: "Turnkey Summits, Trade Expos & Pavilions",
    description: "Orchestrating world expo pavilions, ministerial summits, trade expos, and bilateral conventions.",
    services: [
      "International pavilion architecture & stand construction",
      "Bilateral conventions, press centers & VIP protocol",
      "Cashless RFID/NFC site ecosystems & Dubai Expo heritage"
    ],
    stats: [
      { value: "50+", label: "Pavilions" },
      { value: "40+", label: "Summits" },
      { value: "12", label: "Countries" }
    ]
  },
  {
    id: "entertainment",
    engineNum: "02",
    engineId: "event",
    code: "03 / ENTERTAINMENT",
    title: "COMCOM Entertainment",
    tagline: "Cultural Festivals, Concerts & Live Regie",
    description: "Engineering arena tours, urban music festivals, VIP gala dinners, and high-energy live spectacles.",
    services: [
      "Cultural festivals, stadium concerts & artist booking",
      "180m²+ curved 4K LED volumes, sound & lighting regie",
      "VIP red-carpet hospitality & multi-platform live broadcast"
    ],
    stats: [
      { value: "3,500+", label: "VIP Guests" },
      { value: "180m²", label: "LED Stage" },
      { value: "100K+", label: "Attendees" }
    ]
  },
  {
    id: "consulting",
    engineNum: "03",
    engineId: "growth",
    code: "04 / CONSULTING",
    title: "COMCOM Consulting",
    tagline: "Strategy, Structuring & Startup Acceleration",
    description: "Corporate governance, cross-border holding structuring, startup acceleration, and institutional advisory.",
    services: [
      "Multi-jurisdictional holding & commercial structuring",
      "Startup acceleration, fundraising & M&A advisory",
      "Public affairs, bilateral corridors & sovereign tenders"
    ],
    stats: [
      { value: "4+", label: "Hubs" },
      { value: "Audited", label: "Governance" },
      { value: "Tier-1", label: "Advisors" }
    ]
  },
  {
    id: "learning",
    engineNum: "03",
    engineId: "growth",
    code: "05 / LEARNING",
    title: "COMCOM Learning",
    tagline: "Skills Academy & Pro Skills Academy",
    description: "Executive and vocational training campuses certifying audiovisual talent, creators, and corporate leaders.",
    services: [
      "Pro Skills Academy vocational certifications (RNE reserved)",
      "Executive corporate leadership & media training",
      "Broadcast journalism, production & creator mastery"
    ],
    stats: [
      { value: "1,200+", label: "Graduates" },
      { value: "3", label: "Campuses" },
      { value: "Cert.", label: "Vocational" }
    ]
  },
  {
    id: "tourism",
    engineNum: "02",
    engineId: "event",
    code: "06 / TOURISM",
    title: "COMCOM Tourism",
    tagline: "Bespoke International & Business Tourism",
    description: "Diplomatic protocol, executive delegations, business tourism, and bespoke cultural hospitality.",
    services: [
      "Ministerial & executive protocol, luxury transport & security",
      "Bespoke GCC, North Africa & European cultural routes",
      "VIP hospitality packages for summits, expos & festivals"
    ],
    stats: [
      { value: "30+", label: "Routes" },
      { value: "VIP", label: "Protocol" },
      { value: "24/7", label: "Concierge" }
    ]
  },
  {
    id: "trading",
    engineNum: "01",
    engineId: "production",
    code: "07 / TRADING",
    title: "COMCOM Trading",
    tagline: "Broadcast, Stage Equipment & Global Commerce",
    description: "Procuring cinema, broadcast, and stage infrastructure with cross-border logistics and customs clearance.",
    services: [
      "4K/8K studio, stage, sound & broadcast gear procurement",
      "Cross-border customs clearance & ATA Carnet freight",
      "Commercial distribution & festival merchandising logistics"
    ],
    stats: [
      { value: "15+", label: "Trade Lines" },
      { value: "Zero", label: "Friction" },
      { value: "Global", label: "Air/Sea Cargo" }
    ]
  },
  {
    id: "communication",
    engineNum: "01",
    engineId: "production",
    code: "08 / COMMUNICATION",
    title: "COMCOM Communication",
    tagline: "Corporate Films, Brand Systems & Public Affairs PR",
    description: "Audiovisual brand narratives, corporate films, executive media coaching, and institutional PR.",
    services: [
      "Corporate films, documentaries & brand identity systems",
      "Governmental PR, media desks & press conferences",
      "Executive media coaching, 2D/3D visual assets & photography"
    ],
    stats: [
      { value: "100+", label: "Campaigns" },
      { value: "24/7", label: "Command" },
      { value: "Elite", label: "Media Desk" }
    ]
  }
];

// 5 Proprietary Specialized Labels
export const proprietaryLabels = [
  {
    abbr: "CIA",
    name: "Central Influencers Agency",
    focus: "Influencer Management & Brand Matchmaking",
    badge: "Talent Roster",
    description: "Connecting global brands and institutions with top digital creators and ambassadors across MENA, GCC, and Europe."
  },
  {
    abbr: "IIA",
    name: "Influencers International Academy",
    focus: "Creator Training & Certification",
    badge: "Creator Academy",
    description: "Certifying creators and digital storytellers in audiovisual production, algorithmic growth, and brand monetization."
  },
  {
    abbr: "SUA",
    name: "Start Up Academy",
    focus: "Startup Training, Incubation & Scaling",
    badge: "Venture Incubator",
    description: "Empowering founders with structured incubation, executive mentorship, cross-border legal readiness, and investor demo days."
  },
  {
    abbr: "IMS",
    name: "International Medical Services",
    focus: "Cross-Border Medical & Healthcare Services",
    badge: "Healthcare Services",
    description: "Cross-border medical coordination, VIP patient facilitation, and international healthcare congress logistics."
  },
  {
    abbr: "ITS",
    name: "International Tourism Services",
    focus: "Bespoke International & Business Tourism",
    badge: "Business Tourism",
    description: "Bespoke international travel, executive business delegations, diplomatic hospitality, and curated cultural itineraries."
  }
];

// 4 Digital Magazines
export const digitalMagazines = [
  {
    name: "Influencers Mag",
    category: "Creator Economy & Digital Culture",
    description: "Covering high-impact creator campaigns, platform trends, and brand influence across MENA and Europe.",
    link: "#"
  },
  {
    name: "Start Up Mag",
    category: "Venture Capital, Tech & Startups",
    description: "Tracking high-growth startups, funding rounds, incubation programs, and founder playbooks.",
    link: "#"
  },
  {
    name: "Mag Santé",
    category: "Healthcare Innovation & Medical Wellness",
    description: "Spotlighting cross-border healthcare services, clinical breakthroughs, and medical summits.",
    link: "#"
  },
  {
    name: "Destinations Mag",
    category: "Bespoke Travel, Heritage & Hospitality",
    description: "Showcasing iconic destinations, luxury hospitality, business tourism, and cultural heritage.",
    link: "#"
  }
];

// Original Podcasts & Media Network (Flagship + 3 Sister Series)
export const podcastData = {
  flagshipTitle: "Adraj – Drawers (أدراج)",
  host: "Rola Khayat",
  image: "/adraj.jpg",
  coverImage: "/adraj-cover.jpg",
  subtitle: "An Original Narrative Audio & Video Production",
  producer: "Produced by COMCOM Studios & Magic Box Studios",
  quoteAr: "في كل واحد فينا ... في أشياء احتفظنا فيها، أشياء ما عرفنا نرميها ... وما قدرنا نحكيها، ترَكناها بأدراج 📼 🗄",
  quoteEn: "Inside every one of us are things we've kept close: things we couldn't let go of, and words we never found the courage to speak. We left them tucked away in drawers.",
  secondaryPodcast: "Énergie +",
  secondaryDesc: "High-voltage executive podcast exploring creative leadership, entrepreneurship, and peak impact.",
  series: [
    {
      id: "adraj",
      title: "Adraj – Drawers (أدراج)",
      location: "COMCOM Studios · Flagship",
      format: "Narrative Video Podcast · Hosted by Rola Khayat",
      description: "Intimate storytelling exploring unspoken memories, culture, and human resilience."
    },
    {
      id: "energie-plus",
      title: "Énergie +",
      location: "Tunis & Dubai",
      format: "Executive & Impact Talk-Show",
      description: "Conversations on leadership, entrepreneurship, creative momentum, and personal performance."
    },
    {
      id: "ga3da-stream",
      title: "Ga3da Stream",
      location: "Magic Box Studios · Tunis",
      format: "Live Streaming & Cultural Talk Format",
      description: "Unfiltered digital-native livestream conversations connecting creators, artists, and youth culture."
    },
    {
      id: "rubu-qarn",
      title: "Rubu' Qarn Music Podcast Series",
      location: "Sharjah, UAE",
      format: "Cultural & Musical Heritage Series",
      description: "Original audio-visual podcast series produced in Sharjah celebrating contemporary and heritage music talent."
    }
  ],
  links: {
    spotify: "https://open.spotify.com/user/31jlrtvt6ffshoavvf4yh5vtjgqm",
    youtube: "https://www.youtube.com/@drawersofficiel",
    instagram: "https://instagram.com/drawersofficiel",
    tiktok: "https://tiktok.com/@drawersofficiel",
    facebook: "https://facebook.com/drawersofficiel"
  }
};

// Tunisia: The Creative, Technical & R&D Lab
export const tunisiaLabEntities = [
  {
    name: "Winkom SARL",
    est: "Active since Nov 30, 2012",
    cert: "RNE #1275760R · Capital 10,000 TND",
    badge: "Historical Agency",
    desc: "Historical operational cornerstone delivering 14+ years of field engineering, event production, and creative R&D.",
    location: "Centre d'affaires César, Rue Jean-Jacques Rousseau, Montplaisir, 1073 Tunis"
  },
  {
    name: "COM COM Production",
    est: "Reserved Denomination",
    cert: "RNE Cert #2025124614718",
    badge: "Film & VFX Studio",
    desc: "Dedicated audiovisual entity for 4K/8K cinema production, TV talk-shows, documentaries, corporate films, and 2D/3D VFX.",
    location: "Tunis, Tunisia"
  },
  {
    name: "Pro Skills Academy",
    est: "Reserved Denomination",
    cert: "RNE Cert #2025124606763",
    badge: "Vocational & Exec Academy",
    desc: "Specialized training campus developing certified technical crews, broadcast directors, creators, and executive leaders.",
    location: "Montplaisir, 1073 Tunis"
  },
  {
    name: "Magic Box Studios",
    est: "Production Hub",
    cert: "4K/8K · Live Streaming · Podcasts",
    badge: "Soundstage Facility",
    desc: "Audiovisual, live streaming, and podcast production hub in Tunis equipped with acoustic suites, multi-cam regie, and post bays.",
    location: "Tunis, Tunisia"
  }
];

// Flagship Projects & Updated 2026–2027 Pipeline (retaining legacy media & galleries)
export const majorAchievements = [
  {
    id: "tunisian-nights-dubai",
    categoryKey: "events",
    title: "Tunisian Nights in Dubai: ريحة لبلاد",
    division: "COMCOM Event & Expo · Entertainment",
    location: "The Market Island, Dubai Festival City Mall · Launch Jan 9, 2027 · 30-Day Event Feb–Mar 2027",
    year: "Jan – Mar 2027",
    thumbnail: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
    summary: "A landmark 30-day Tunisian cultural, gastronomic, and musical immersion at The Market Island, Dubai Festival City Mall, opening with an exclusive VIP launch reception on January 9, 2027.",
    highlights: [
      "Exclusive Launch Reception: January 9, 2027",
      "30-Day Cultural & Culinary Experience: Feb–Mar 2027",
      "Hosted at The Market Island, Dubai Festival City Mall",
      "Turnkey pavilions, live performances & CIA creator amplification"
    ]
  },
  {
    id: "street-food-fest",
    categoryKey: "events",
    title: "Street & Fast Food Fest / Global Village Tunisia",
    division: "COMCOM Event & Expo · Entertainment",
    location: "Corniche des Berges du Lac 2, Tunis · July 10–17, 2027",
    year: "July 10–17, 2027",
    thumbnail: "/globalvillage.webp",
    gallery: [
      "/globalvillage.webp",
      "/food_lab.webp",
      "/passport.webp",
      "/og-preview.jpg"
    ],
    externalUrl: "https://globalvillagetunisia.com/",
    summary: "North Africa's premier food, culture, and entertainment mega-festival on the Corniche des Berges du Lac 2 in Tunis, featuring international pavilions, live stages, and cashless RFID/NFC ecosystems.",
    highlights: [
      "Dates: July 10–17, 2027 · Corniche des Berges du Lac 2, Tunis",
      "100,000+ public festival attendees & 50+ international pavilions",
      "The Food Lab & International Food Passport experience",
      "100% Cashless RFID/NFC ticketing & site ecosystem"
    ]
  },
  {
    id: "french-touch-dubai",
    categoryKey: "events",
    title: "French Touch VIP Dinner Party",
    division: "COMCOM Entertainment · Tourism",
    location: "Palazzo Versace Dubai · April 9, 2027",
    year: "April 9, 2027",
    thumbnail: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop",
    summary: "An ultra-curated luxury gastronomy, fashion, and live music VIP gala hosted at Palazzo Versace Dubai, uniting international tastemakers, diplomats, and luxury brand partners.",
    highlights: [
      "Date: April 9, 2027 · Venue: Palazzo Versace Dubai",
      "Invitation-only VIP gala, red-carpet media & live entertainment",
      "Luxury brand sponsorships & bespoke diplomatic hospitality"
    ]
  },
  {
    id: "pet-carpet-dubai",
    categoryKey: "events",
    title: "The Pet Carpet – Pets Fashion Week Dubai",
    division: "COMCOM Event & Expo · Entertainment",
    location: "Dubai, UAE · October 23–30, 2027",
    year: "October 23–30, 2027",
    thumbnail: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200&auto=format&fit=crop",
    summary: "An 8-day lifestyle spectacle and international runway showcase celebrating pet couture, wellness brands, and family entertainment in Dubai.",
    highlights: [
      "Dates: October 23–30, 2027 · Dubai, UAE",
      "International runway shows, luxury pet brand pavilions & VIP red carpet",
      "Omni-channel press, influencer coverage & broadcast syndication"
    ]
  },
  {
    id: "aaic-riyadh",
    categoryKey: "events",
    title: "Arab African Investment Conference (AAIC)",
    division: "COMCOM Event & Expo · Consulting",
    location: "Riyadh, Saudi Arabia",
    year: "KSA Vision 2030 Initiative",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
    summary: "High-level sovereign summit in Riyadh connecting GCC capital with African industrial leaders, ministries, and sovereign wealth funds under Vision 2030 corridors.",
    highlights: [
      "Saudi Arabia, UAE & African investment corridors",
      "50+ Ministerial, diplomatic & sovereign delegations",
      "Turnkey broadcast staging, press center & diplomatic protocol"
    ]
  },
  {
    id: "tunisia-rap-tour",
    categoryKey: "events",
    title: "International Tunisia Rap Tour",
    division: "COMCOM Entertainment · CIA Agency",
    location: "Tunis & Pan-Regional Arenas",
    year: "Urban Music Festival & Tour",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
    summary: "High-voltage urban music festival and multi-city arena tour showcasing the vanguard of Arab hip-hop with 180m²+ curved 4K LED staging and live broadcast regie.",
    highlights: [
      "3,500+ attendees per stadium & arena stop",
      "Headline artist direction, sound engineering & VIP hospitality",
      "Multi-platform live stream & social creator syndication"
    ]
  },
  {
    id: "original-podcasts-media",
    categoryKey: "studios",
    title: "Original Podcasts & Media Network",
    division: "COMCOM Studios · Magic Box Studios",
    location: "Tunis · Dubai · Sharjah",
    year: "Original IP Series",
    thumbnail: "/adraj-cover.jpg",
    gallery: [
      "/adraj-cover.jpg",
      "/adraj.jpg"
    ],
    summary: "Flagship audio-visual original productions including Énergie +, Adraj – Drawers (hosted by Rola Khayat), Ga3da Stream, and the Rubu' Qarn Music podcast series in Sharjah.",
    highlights: [
      "Adraj – Drawers (أدراج) & Énergie + flagship video podcasts",
      "Ga3da Stream live digital talk format at Magic Box Studios",
      "Rubu' Qarn Music podcast series produced in Sharjah, UAE"
    ]
  },
  {
    id: "dubai-world-expo",
    categoryKey: "events",
    title: "Dubai World Expo: Pavilions & Conferences",
    division: "COMCOM Event & Expo",
    location: "Expo City Dubai, UAE",
    year: "Legacy Track Record",
    thumbnail: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=1200&auto=format&fit=crop",
    summary: "Managing national pavilions, multinational cultural programming, and ministerial bilateral conferences in Dubai.",
    highlights: [
      "International pavilion operations & VIP diplomatic protocol",
      "Cultural live stages & multinational performances",
      "Ministerial economic bilateral conventions"
    ]
  },
  {
    id: "cultural-narratives",
    categoryKey: "studios",
    title: "Cultural Narratives: International Docuseries",
    division: "COMCOM Studios",
    location: "MENA & Global Broadcast",
    year: "Broadcast Production",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop",
    summary: "Acclaimed 4K documentary series exploring cultural heritage, broadcast across international television networks.",
    highlights: [
      "International television broadcast syndication",
      "4K/8K aerial cinematography & immersive sound design",
      "Bilingual subtitling & full orchestral score"
    ]
  },
  {
    id: "new-horizons",
    categoryKey: "advertising",
    title: "\"New Horizons\": Multichannel Tech Campaign",
    division: "COMCOM Advertising & Media",
    location: "UAE & Regional Markets",
    year: "360° Brand Campaign",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
    summary: "Award-winning omnichannel tech campaign combining TVC production, AR filters, and CIA creator endorsements.",
    highlights: [
      "Interactive AR filters with viral social adoption",
      "+10,000,000 multi-platform creator & media impressions",
      "Omnichannel TVC, billboards & digital conversion funnels"
    ]
  }
];

export const clientLogos = [
  "DUBAI WORLD EXPO", "AAIC RIYADH", "PALAZZO VERSACE DUBAI", "MARKET ISLAND DUBAI", "RUBU' QARN SHARJAH", "GLOBAL VILLAGE TUNISIA"
];

// Global Architecture & Verified Legal Entities (5 Hubs)
export const globalEntities = [
  {
    id: "usa",
    region: "USA · The Holding",
    entity: "COMCOM Group LLC",
    role: "Parent Holding, Global Governance & Compliance",
    jurisdiction: "State of Delaware, USA",
    registration: "Certificate of Formation filed Sept 4, 2025 · File #10321177",
    taxId: "IRS EIN: 98-1880888",
    address: "8 The Green, Suite A, Dover, DE 19901, USA",
    status: "Active · Parent Holding"
  },
  {
    id: "uae",
    region: "UAE · The Commercial Hub",
    entity: "ComCom FZC LLC",
    role: "Operational & Commercial Hub for MENA / International Trading, Advertising, Events & Education",
    jurisdiction: "Ajman Media City Free Zone, UAE (Ajman & Dubai)",
    registration: "License No. 5643 · Issued Feb 1, 2026 · Valid to Jan 31, 2027",
    taxId: "Free Zone Commercial License #5643",
    address: "AMC - Boulevard-B Building, BLB-S5-678, Ajman Media City, UAE",
    status: "Licensed & Active"
  },
  {
    id: "tunisia",
    region: "Tunisia · The Creative & Engineering Lab",
    entity: "Winkom SARL · COM COM Production · Pro Skills Academy · Magic Box Studios",
    role: "Group Creative, Technical & R&D Lab: Studios, Live Regie & Vocational Campus",
    jurisdiction: "Tunis, Republic of Tunisia",
    registration: "Winkom SARL (Active since Nov 30, 2012 · RNE #1275760R · Capital 10,000 TND) · Reserved Denoms #2025124614718 & #2025124606763",
    taxId: "RNE Unique ID: 1275760R",
    address: "Centre d'affaires César, Rue Jean-Jacques Rousseau, Montplaisir, 1073 Tunis",
    status: "Creative & R&D Lab"
  },
  {
    id: "ksa",
    region: "KSA (Riyadh) · The Growth Frontier",
    entity: "COMCOM Saudi Arabia Desk",
    role: "Planned office to steer Vision 2030 & regional summit initiatives (including AAIC)",
    jurisdiction: "Riyadh, Kingdom of Saudi Arabia",
    registration: "Flagship Initiative: Arab African Investment Conference (AAIC)",
    taxId: "Vision 2030 Expansion Desk",
    address: "Riyadh, Kingdom of Saudi Arabia",
    status: "Planned Office"
  },
  {
    id: "europe",
    region: "Europe · Liaison Office",
    entity: "COMCOM European Liaison",
    role: "Currently being established for European institutional, cultural & brand partnerships",
    jurisdiction: "European Union Corridor",
    registration: "Institutional & Brand Partnerships Desk",
    taxId: "Establishment in Progress",
    address: "European Liaison Desk (In Progress)",
    status: "In Progress"
  }
];

// Footer Global Hub Cards (All 5 Strategic Hubs)
export const footerHubs = [
  {
    id: "usa",
    title: "USA · The Holding",
    entity: "COMCOM Group LLC",
    address: "8 The Green, Suite A, Dover, DE 19901, USA",
    registration: "Delaware File #10321177 (Sept 4, 2025) · IRS EIN 98-1880888"
  },
  {
    id: "uae",
    title: "UAE · Commercial Hub",
    entity: "ComCom FZC LLC",
    address: "AMC - Boulevard-B Building, BLB-S5-678, Ajman Media City, UAE (Ajman & Dubai)",
    registration: "License #5643 · Issued Feb 1, 2026 · Valid to Jan 31, 2027"
  },
  {
    id: "tunisia",
    title: "Tunisia · Creative & Engineering Lab",
    entity: "Winkom SARL · Magic Box · COM COM Prod · Pro Skills",
    address: "Centre d'affaires César, Rue Jean-Jacques Rousseau, Montplaisir, 1073 Tunis",
    registration: "RNE #1275760R (Since Nov 30, 2012 · 10,000 TND) · Certs #2025124614718 / #2025124606763"
  },
  {
    id: "ksa",
    title: "KSA (Riyadh) · Growth Frontier",
    entity: "COMCOM Vision 2030 Desk",
    address: "Riyadh, Kingdom of Saudi Arabia (Planned Office)",
    registration: "Steering Vision 2030 & Regional Summits (AAIC)"
  },
  {
    id: "europe",
    title: "Europe · Liaison Office",
    entity: "COMCOM Europe Liaison",
    address: "European Institutional & Brand Partnerships Desk",
    registration: "Status: Currently Being Established"
  }
];

// Investor & Institutional Data Room Verifiable Documentation Catalog
export const DATA_ROOM_ACCESS_CODE = "COMCOM2026";

export const dataRoomDocuments = [
  {
    id: "delaware-cof",
    code: "DOC-01 · USA HOLDING",
    title: "Delaware Certificate of Formation",
    entity: "COMCOM Group LLC",
    reference: "File #10321177",
    issued: "Filed September 4, 2025",
    jurisdiction: "State of Delaware, USA · 8 The Green, Suite A, Dover, DE 19901",
    status: "Verified · Good Standing",
    format: "Official Registry Filing (PDF)",
    pdfUrl: null
  },
  {
    id: "irs-ein",
    code: "DOC-02 · US FEDERAL TAX",
    title: "IRS Employer Identification Number (EIN) Letter",
    entity: "COMCOM Group LLC",
    reference: "EIN 98-1880888",
    issued: "IRS Confirmation Letter on File",
    jurisdiction: "Department of the Treasury, Internal Revenue Service, USA",
    status: "Verified & Compliant",
    format: "IRS Confirmation Notice (PDF)",
    pdfUrl: null
  },
  {
    id: "ajman-license",
    code: "DOC-03 · UAE COMMERCIAL HUB",
    title: "Ajman Media City Free Zone Trade License",
    entity: "ComCom FZC LLC",
    reference: "License No. 5643",
    issued: "Issued Feb 1, 2026 · Valid to Jan 31, 2027",
    jurisdiction: "AMC - Boulevard-B Building, BLB-S5-678, Ajman Media City, UAE",
    status: "Active Commercial License",
    format: "Free Zone Authority License (PDF)",
    pdfUrl: null
  },
  {
    id: "tunisia-rne",
    code: "DOC-04 · TUNISIA CREATIVE LAB",
    title: "Tunisia RNE Extract & Reserved Denominations",
    entity: "Winkom SARL · COM COM Production · Pro Skills Academy",
    reference: "RNE #1275760R · Certs #2025124614718 & #2025124606763",
    issued: "Active since Nov 30, 2012 · Capital 10,000 TND",
    jurisdiction: "Montplaisir, 1073 Tunis · National Registry of Enterprises (RNE)",
    status: "Verified & Operational",
    format: "RNE Statutory Extract Bundle (PDF)",
    pdfUrl: null
  },
  {
    id: "sponsorship-decks",
    code: "DOC-05 · COMMERCIAL PIPELINE",
    title: "2026–2027 Flagship & Sponsorship Decks",
    entity: "COMCOM Group International",
    reference: "2026–2027 Pipeline Dossier",
    issued: "Updated Q4 2026 · Current Edition",
    jurisdiction: "Tunisian Nights Dubai · French Touch · Global Village Tunis · Pet Carpet · AAIC Riyadh",
    status: "Investor & Sponsor Edition",
    format: "Executive Pitch & Sponsorship Deck (PDF)",
    pdfUrl: null
  }
];
