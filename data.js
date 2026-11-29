/* =====================================================================
   PORTFOLIO CONTENT — edit this file only; no need to touch the layout.
   (All names, places and text below are SAMPLES — replace with your own.)

   ADD A PROJECT  : copy a { ... } block inside `projects`, paste it after the
                    last one (keep the comma), give it a unique `id`
                    (lowercase letters/numbers/hyphens; becomes #/project/your-id).
   EDIT           : change the text between the quotes.
   REMOVE         : delete the whole { ... } block and its trailing comma.
   featured:true  : shows the project in the home slider.
   category       : filter buttons are generated automatically from it.
   images         : { src, alt, srcset (optional) }; the FIRST image is the cover.
                    Put files in assets/images/. Missing files show a placeholder.
     Responsive example:
       src: "assets/images/x-1200.jpg",
       srcset: "assets/images/x-600.jpg 600w, assets/images/x-1200.jpg 1200w, assets/images/x-2000.jpg 2000w"
   description    : a string, or a list of strings (one per paragraph).
   ===================================================================== */
window.SITE = {
  site: {
    name: "Studio Name",
    description: "Architecture rooted in Sri Lankan heritage.",
    heroAutoplayMs: 0,                 // e.g. 7000 to auto-advance the slider; 0 = off
    social: [
      { label: "IG", url: "https://instagram.com/" },
      { label: "LI", url: "https://linkedin.com/" },
      { label: "BE", url: "https://behance.net/" }
    ]
  },

  about: {
    heading: "Timeless forms, tropical light",
    text: [
      "We design homes, cultural and public buildings shaped by Sri Lanka’s climate and craft — deep verandahs, shaded courtyards, clay, timber and stone.",
      "Replace this text with your own story, approach and background."
    ],
    image: { src: "assets/images/about.jpg", alt: "Portrait of the architect" },
    stats: [ { n: "12+", l: "Years" }, { n: "48", l: "Projects" }, { n: "7", l: "Awards" } ]
  },

  services: [
    { title: "Architectural Design", text: "Concept to construction documents for new buildings." },
    { title: "Heritage Restoration", text: "Sensitive conservation of historic and colonial buildings." },
    { title: "Interior Architecture", text: "Spatial planning, materials, joinery and lighting." },
    { title: "Masterplanning", text: "Site strategy for resorts, campuses and communities." }
  ],

  contact: {
    heading: "Let’s build something lasting",
    email: "hello@studioname.lk",
    phone: "+94 00 000 0000",
    address: "12 Example Road, Colombo, Sri Lanka",
    // "" = opens visitor's email app | "netlify" = Netlify Forms | "https://formspree.io/f/xxxx" = form service
    formAction: ""
  },

  projects: [
    {
      id: "walawwa-revival", title: "Walawwa Revival", location: "Kandy", year: 2024,
      category: "Heritage", featured: true,
      short: "A Kandyan manor restored around its timber pillars and inner courtyard.",
      description: ["A century-old walawwa given new life through careful repair of its carved timber, clay tiles and lime plaster.", "New insertions are kept light and reversible."],
      details: { Client: "Private", Area: "420 m²", Status: "Completed" },
      images: [ { src: "assets/images/walawwa-1.jpg", alt: "Walawwa courtyard" }, { src: "assets/images/walawwa-2.jpg", alt: "Carved timber pillars" }, { src: "assets/images/walawwa-3.jpg", alt: "Verandah" } ]
    },
    {
      id: "fort-courtyard-house", title: "Fort Courtyard House", location: "Galle Fort", year: 2023,
      category: "Residential", featured: true,
      short: "A Dutch-era townhouse reimagined around a cool, shaded courtyard.",
      description: "Thick walls, high ceilings and cross-ventilation keep the house comfortable without air-conditioning.",
      details: { Client: "Private", Area: "310 m²", Status: "Completed" },
      images: [ { src: "assets/images/fort-1.jpg", alt: "Courtyard" }, { src: "assets/images/fort-2.jpg", alt: "Living room" } ]
    },
    {
      id: "pillar-pavilion", title: "Pillar Pavilion", location: "Anuradhapura", year: 2022,
      category: "Public", featured: true,
      short: "A stone-and-timber visitor pavilion in dialogue with the ancient city.",
      description: "Rows of slender pillars echo the region’s ancient halls while providing deep shade and shelter.",
      details: { Client: "Heritage Trust", Area: "260 m²", Status: "Completed" },
      images: [ { src: "assets/images/pavilion-1.jpg", alt: "Pavilion at dusk" }, { src: "assets/images/pavilion-2.jpg", alt: "Stone pillars" } ]
    },
    {
      id: "tea-estate-retreat", title: "Tea Estate Retreat", location: "Ella", year: 2021,
      category: "Hospitality", featured: true,
      short: "Terraced villas with clay roofs and verandahs facing the hills.",
      description: "The retreat steps down the slope, preserving the tea terraces and framing misty valley views.",
      details: { Client: "Highland Estates", Area: "1,800 m²", Status: "Completed" },
      images: [ { src: "assets/images/tea-1.jpg", alt: "Villas on the slope" }, { src: "assets/images/tea-2.jpg", alt: "Verandah" } ]
    },
    {
      id: "jaffna-library-annex", title: "Jaffna Library Annex", location: "Jaffna", year: 2020,
      category: "Public", featured: false,
      short: "A reading hall wrapped in perforated lime-washed screens.",
      description: "A civic annex with filtered light, open courtyards and generous shaded seating.",
      details: { Client: "Municipality", Area: "1,400 m²", Status: "Completed" },
      images: [ { src: "assets/images/jaffna-1.jpg", alt: "Library annex" } ]
    },
    {
      id: "courtyard-office", title: "Courtyard Office", location: "Colombo", year: 2019,
      category: "Interiors", featured: false,
      short: "A daylight-first workplace organised around a planted atrium.",
      description: "Teak screens, terracotta floors and a central garden bring calm to a busy city block.",
      details: { Client: "Studio Nine", Area: "900 m²", Status: "Completed" },
      images: [ { src: "assets/images/office-1.jpg", alt: "Atrium" } ]
    }
  ]
};
