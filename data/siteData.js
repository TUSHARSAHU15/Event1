const siteData = {
  brand: {
    name: 'Kesari Nandan Events',
    shortName: 'Kesari Nandan',
    tagline: 'Creating Unforgettable Moments',
    location: 'Chhattisgarh',
    phoneDisplay: '+91 98260 00000',
    phoneHref: '+919826000000',
    whatsappNumber: '919826000000',
    email: 'hello@kesarinandanevents.in',
    address: 'Raipur, Chhattisgarh 492001, India',
    logo: '/images/logo.png',
    year: new Date().getFullYear(),
    social: {
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      linkedin: 'https://linkedin.com'
    }
  },

  hero: {
    scriptTitle: 'Creating Unforgettable Moments',
    titlePrefix: "Chhattisgarh's Finest",
    titleHighlight: 'Celebration & Corporate Branding',
    titleSuffix: 'Company',
    subtitle:
      'Professional, precise, on-brand. Kesari Nandan Events delivers flawless corporate events in Chhattisgarh — from dramatic product launches and award nights to large-scale conferences and luxury celebrations.',
    bgImage:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=85',
    primaryCta: 'Enquire Now',
    secondaryCta: 'Explore Solutions'
  },

  weddingHero: {
    scriptTitle: 'Creating Unforgettable Moments',
    titlePrefix: "Chhattisgarh's Finest",
    titleHighlight: 'Wedding & Celebration',
    titleSuffix: 'Planners',
    subtitle:
      'Timeless decor, royal venues, and flawless execution. Kesari Nandan Events turns every wedding function into a memory your family will cherish — from Haldi and Mehndi to the grand Reception.',
    bgImage:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=85',
    primaryCta: 'Enquire Now',
    secondaryCta: 'Explore Solutions'
  },

  venues: [
    { name: 'Pujari Park', city: 'Pachpedi Naka, Raipur' },
    { name: 'Grand Dhillon', city: 'Bhilai' },
    { name: "Hotel Hukam's Lalit Mahal", city: 'Raipur' },
    { name: 'Lummina', city: 'Amlidih, Raipur' },
    { name: 'Courtyard by Marriott', city: 'Labhandi, Raipur' },
    { name: 'Sayaji Hotel', city: 'Jivan Vihar, Raipur' },
    { name: 'Club Paraiso', city: 'Kota, Raipur' },
    { name: 'Agrasen Dham', city: 'Nara, Raipur' },
    { name: 'Rajwada Resort', city: 'Raipur' },
    { name: 'Mayfair Lake Resort', city: 'Atal Nagar, Raipur' }
  ],

  corporateSolutions: [
    {
      id: 'product-launch',
      title: 'Product Launch Events',
      description:
        'Dramatic reveals, media management, influencer coordination, and live streaming for high-impact brand launches in Raipur.',
      icon: 'rocket'
    },
    {
      id: 'annual-conferences',
      title: 'Annual Conferences',
      description:
        'Full-scale conference production — custom stage, concert-grade AV, registration management, breakout sessions, and gala dinners.',
      icon: 'mic'
    },
    {
      id: 'award-ceremonies',
      title: 'Award Ceremonies',
      description:
        'Prestigious award nights with red carpet setups, bespoke stage decor, professional MCs, and live entertainment.',
      icon: 'trophy'
    },
    {
      id: 'team-building',
      title: 'Team Building Events',
      description:
        'Engaging team activities, curated offsite events, and corporate retreats designed to motivate and unite your workforce.',
      icon: 'users'
    },
    {
      id: 'dealer-meets',
      title: 'Dealer & Partner Meets',
      description:
        'Hospitality-focused events for dealer networks and business partners — seamless logistics, travel, and VIP treatment.',
      icon: 'handshake'
    },
    {
      id: 'brand-activations',
      title: 'Brand Activations',
      description:
        'Experiential marketing events, mall activations, roadshows, and brand campaigns across Chhattisgarh.',
      icon: 'sparkles'
    },
    {
      id: 'corporate-gala',
      title: 'Corporate Gala Dinners',
      description:
        'Upscale corporate dinners with luxury floral & lighting decor, fine dining coordination, live bands, and AV production.',
      icon: 'utensils'
    },
    {
      id: 'political-govt',
      title: 'Political & Government Events',
      description:
        'Large-scale public summits, official functions, and institutional gatherings managed with precision and protocol compliance.',
      icon: 'building'
    }
  ],

  stats: {
    scriptTitle: 'Why Choose Us',
    heading: '#Elevate&Innovate',
    bgImage:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1600&q=85',
    items: [
      { value: 500, suffix: '+', label: 'Events Delivered' },
      { value: 210, suffix: '+', label: 'Production Crew' },
      { value: 100, suffix: '%', label: 'On-Time Execution' },
      { value: 250, suffix: '+', label: 'Happy Clients' }
    ]
  },

  excellence: {
    scriptTitle: 'Precision & Production',
    titlePrefix: 'Corporate Events That Reflect Your',
    titleHighlight: "Brand's Excellence",
    body: 'Kesari Nandan Events manages corporate events for manufacturers, IT companies, institutional leaders, and ambitious brands across Chhattisgarh. Our 210-member production crew brings technical capabilities that match any corporate standard — from intimate executive board dinners to 500+ guest product launches.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
    capabilities: [
      'Concert-grade sound and professional AV production',
      'Custom stage design and branded environment creation',
      'On-site technical crew with full backup equipment',
      'Experienced event managers, directors, and MCs',
      'End-to-end catering and VIP hospitality coordination',
      'Post-event photography, drone coverage, and highlights reel'
    ]
  },

  celebrations: {
    scriptTitle: 'We Get Everything Done',
    titlePrefix: 'Weddings, Concerts &',
    titleHighlight: 'Grand Celebrations',
    body: 'Beyond boardrooms and stages, our dedicated creative directors bring the same precision and royal grandeur to luxury weddings, engagement soirées, anniversary galas, and live concerts — handled end-to-end under one roof.',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
    services: [
      { name: 'Royal Decor & Mandaps', desc: 'Bespoke floral & architectural themes' },
      { name: 'Candid Photography & Film', desc: 'Cinema-grade photo & highlights teams' },
      { name: 'Venue Scouting & Booking', desc: 'Premier hotels & palaces in MP' },
      { name: 'Gourmet Catering', desc: 'Multi-cuisine dining & live counters' },
      { name: 'Grand Entry & Special FX', desc: 'Cold pyros, CO2 jets & royal entries' },
      { name: 'Anchors, DJs & Artists', desc: 'Live bands, MCs & celebrity management' }
    ]
  },

  weddingFunctions: [
    {
      name: 'Roka & Engagement',
      desc: 'Warm family gatherings with elegant ring ceremony decor, floral stage and attentive hospitality.',
      icon: 'rings'
    },
    {
      name: 'Haldi Ceremony',
      desc: 'Marigold decor, floral swings, dhol beats and bright candid moments in the morning sun.',
      icon: 'sun'
    },
    {
      name: 'Mehndi Night',
      desc: 'Colourful bohemian setups, henna artists, live folk music and pretty photo corners.',
      icon: 'henna'
    },
    {
      name: 'Sangeet Night',
      desc: 'Concert-grade stage, choreographed lighting and DJ nights that fill the dance floor.',
      icon: 'music'
    },
    {
      name: 'Wedding Ceremony',
      desc: 'Royal mandap, floral entrance, sacred rituals and cinema-grade photography and film.',
      icon: 'mandap'
    },
    {
      name: 'Reception',
      desc: 'Grand stage, gourmet dining, live entertainment and a glowing send-off for the couple.',
      icon: 'sparkle'
    }
  ],

  portfolio: [
    {
      title: 'Tech Summit & Product Launch',
      category: 'corporate',
      tabGroup: 'corporate',
      categoryLabel: 'Product Launch',
      location: 'Brilliant Convention Centre, Raipur',
      image:
        'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=85'
    },
    {
      title: 'Annual Leadership Conference',
      category: 'conferences',
      tabGroup: 'corporate',
      categoryLabel: 'Annual Conference',
      location: 'Raipur Marriott Hotel',
      image:
        'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85'
    },
    {
      title: 'Excellence Award Night Gala',
      category: 'conferences',
      tabGroup: 'corporate',
      categoryLabel: 'Award Ceremony',
      location: 'Sayaji Hotel, Raipur',
      image:
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85'
    },
    {
      title: 'Executive Dealer Meet & Dinner',
      category: 'corporate',
      tabGroup: 'corporate',
      categoryLabel: 'Dealer Meet',
      location: 'Radisson Blu, Raipur',
      image:
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85'
    },
    {
      title: 'Royal Heritage Wedding Gala',
      category: 'celebrations',
      tabGroup: 'wedding',
      categoryLabel: 'Luxury Wedding',
      location: 'Sheraton Grand Palace, Raipur',
      image:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85'
    },
    {
      title: 'Sangeet Night & Live Concert',
      category: 'celebrations',
      tabGroup: 'wedding',
      categoryLabel: 'Sangeet Night',
      location: 'Super Corridor Arena, Raipur',
      image:
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85'
    }
  ],

  testimonials: [
    {
      quote:
        'Kesari Nandan Events managed our annual dealer conference in Raipur flawlessly. The AV setup, custom stage design, and VIP hospitality were world-class. Our 300+ guests were thoroughly impressed from arrival to the closing gala.',
      author: 'Rajesh Kumar',
      role: 'CEO, Manufacturing Company, Raipur',
      event: 'Annual Dealer Conference',
      initials: 'RK',
      tabGroup: 'corporate'
    },
    {
      quote:
        'We needed a high-profile product launch event in Raipur on short notice. Their production team delivered everything — from venue coordination and LED video walls to multi-cam live streaming — perfectly on time and on budget.',
      author: 'Priyanka Singh',
      role: 'Marketing Head, Tech Company, Raipur',
      event: 'Brand Product Launch',
      initials: 'PS',
      tabGroup: 'corporate'
    },
    {
      quote:
        'From red-carpet arrivals to concert-grade sound and lighting for our annual awards night, Kesari Nandan Events brought unmatched energy and corporate discipline. Our leadership team could simply enjoy the evening.',
      author: 'Vikram Malhotra',
      role: 'Regional Director, Pharma Enterprise, MP',
      event: 'Annual Award Ceremony',
      initials: 'VM',
      tabGroup: 'corporate'
    },
    {
      quote:
        'We trusted Kesari Nandan Events with our royal wedding and sangeet in Raipur. Every floral detail, special entry, and lighting cue felt like a dream. Their crew is warm, calm under pressure, and truly perfectionist.',
      author: 'Priya & Arjun Sharma',
      role: 'Raipur, Chhattisgarh',
      event: 'Royal Garden Wedding',
      initials: 'PA',
      tabGroup: 'wedding'
    }
  ],

  faqs: [
    {
      question: 'Which is the best corporate event planner in Raipur?',
      answer:
        'Kesari Nandan Events is one of Chhattisgarh’s premier full-service corporate and luxury event management companies, delivering product launches, annual conferences, award ceremonies, dealer meets, and large-scale corporate gatherings across Chhattisgarh with an experienced in-house production crew.'
    },
    {
      question: 'What types of corporate events do you manage in Raipur?',
      answer:
        'We manage the complete spectrum of corporate events including product launches, dealer & partner meets, annual conferences, award ceremonies, team building retreats, brand activations & roadshows, corporate gala dinners, and official political or institutional summits.'
    },
    {
      question: 'Do you provide in-house AV and stage equipment for corporate events?',
      answer:
        'Yes. Kesari Nandan Events provides concert-grade line-array sound systems, high-resolution LED video walls, intelligent stage lighting rigs, projectors, live-streaming production desks, and dedicated on-site technical crew with full backup equipment.'
    },
    {
      question: 'How many guests can your team handle, and do you work outside Raipur?',
      answer:
        'Our 210-member crew seamlessly handles everything from intimate 30-guest executive board dinners to 500–5,000+ attendee conferences and brand launches across Raipur, Bhilai, Bilaspur, Durg, Korba, and major destinations across Chhattisgarh.'
    },
    {
      question: 'Do you also handle venue booking, catering, and corporate hospitality?',
      answer:
        'Absolutely. We offer 360° turnkey execution — partnering with Chhattisgarh’s top 5-star hotels and convention centres (Sayaji, Marriott, Sheraton Grand, Radisson Blu, Brilliant Convention Centre) to handle venue negotiation, multi-cuisine catering, VIP transfers, and guest desk management.'
    }
  ]
};

module.exports = siteData;
