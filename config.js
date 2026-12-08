/* ==========================================================================
   config.js — EDIT THIS FILE to change anything personal on the site.
   You never need to touch index.html, styles.css or script.js for content.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---- Identity ---- */
  name: "Sanju VC",                       // Big name in the hero
  username: "@sanjuvc",                   // Shown in hero + footer
  tagline: "Movies. Motorsport. Technology. Life.",
  intro: "I watch too many films, never miss a lights-out, and get lost in new tech. Part of the story is out here. Start anywhere.",

  /* ---- Profile image ----
     Replace assets/profile.jpg with your photo (same file name), or
     change the path below. Square or portrait (4:5) photos work best. */
  profileImage: "assets/profile.jpg",
  profileAlt: "Portrait of Sanju VC",

  /* ---- Accent color (the one colour used for highlights) ---- */
  accent: "#f2b544",

  /* ---- Social links ----
     Paste the full URL. Leave a value as "" and that card hides itself. */
  links: {
    instagram: "https://www.instagram.com/sanju_vc_?avpt=MTI5b2gwczBxc25nZg%3D%3D&utm_source=qr",
    x: "https://x.com/sanju_vc_?s=11",
    github: "https://github.com/sanjuvc01",
    linkedin: "https://www.linkedin.com/in/sanjayvc?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    letterboxd: "https://letterboxd.com/sanjuvc/",
    email: "mailto:sanjuvc129@gmail.com",
    redbull: "https://www.instagram.com/redbullracing?fqnt=MTJ3Z2l2aDZoa2IxMA=="  // used by the Formula 1 card
  },

  /* ---- Link cards (order = order on the page) ----
     key    -> must match a key in `links` above
     label  -> platform name       handle -> text shown under it
     icon   -> instagram | x | github | linkedin | letterboxd | email
     note   -> optional small line (used on the featured card)
     featured: true makes the card full width.
     To add a new platform: add its URL to `links`, then add a card here. */
  cards: [
    { key: "letterboxd", label: "Letterboxd", handle: "sanjuvc", icon: "letterboxd", featured: true,
      note: "Every film I watch ends up here: ratings, reviews, and the odd hot take." },
    { key: "instagram", label: "Instagram", handle: "@sanju_vc_", icon: "instagram" },
    { key: "x", label: "X", handle: "@sanju_vc_", icon: "x" },
    { key: "github", label: "GitHub", handle: "sanjuvc01", icon: "github" },
    { key: "linkedin", label: "LinkedIn", handle: "sanjayvc", icon: "linkedin" },
    { key: "email", label: "Email", handle: "sanjuvc129@gmail.com", icon: "email", featured: true }
  ],

  /* ---- Interests ("Beyond the feed") ----
     id must stay one of: cinema, f1, tech (it picks the visual style). */
  interestsTitle: "Beyond the feed",
  interests: [
    { id: "cinema", title: "Cinema",
      text: "Directors, framing, a great last scene. I'm always hunting for the next film worth staying up for.",
      linkKey: "letterboxd", linkText: "See what I'm watching" },
    { id: "f1", title: "Formula 1",
      text: "Strategy calls, late brakers, and five red lights going out. Red Bull Racing is my team, and race weekends are the best weekends.",
      linkKey: "redbull", linkText: "Follow Red Bull Racing" },
    { id: "tech", title: "Technology",
      text: "Gadgets, software, and the odd idea that changes how we use both. Deep into VLSI and semiconductors, the tiny chips behind everything." }
  ],

  /* ---- Personal line ---- */
  quote: "Always exploring. Always learning. Always one tab away from something new.",

  /* ---- Footer ---- */
  copyrightName: "Sanju VC"
};
