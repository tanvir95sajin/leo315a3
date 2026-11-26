/* =====================================================================
   LEO DISTRICT 315 A3  (leo.html, plus the Leo band on the home page)
   photo: a full path like "assets/img/leadership/jahid.jpg" or just "jahid.jpg".
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.leo = {
  term: "2026-27",

  // Short line on the home page's Leo band
  tagline: "The youth wing of our district. Young people leading service projects, building skills and learning to lead.",

  // Paragraphs at the top of the Leo page. PLACEHOLDER text.
  intro: [
    "PLACEHOLDER: Leo District 315 A3 is the youth wing of Lions District 315 A3. Leo clubs give young people the chance to serve their communities, develop leadership skills and make lifelong friends.",
    "Each Leo club is sponsored by a Lions club and guided by the district's Leo Standing Committee."
  ],

  statsVerified: false,   // set to true only when the numbers come from district records
  stats: [
    { label: "Leo clubs", value: 15 },
    { label: "Leo members", value: 150 },
    { label: "Service projects", value: 20 },
    { label: "Beneficiaries", value: 2000 },
    { label: "Volunteer hours", value: 9000 }
  ],

  messages: [
    { name: "Leo Jahidul Islam", role: "District President, Leo District 315 A3", photo: "assets/img/leadership/jahid.jpg", logo: "president",
      text: [
        "PLACEHOLDER: first paragraph of the Leo District President's message. This one is always visible.",
        "Second paragraph.",
        "Closing paragraph."
      ] }
  ],

  // Leo Standing Committee (Lions who guide the Leo district). Photos are nearly the same size.
  // You can add  secretary: { ... },  after cochair if the committee has a Member Secretary.
  standing: {
    adviser: { name: "PDG Ln. MMA Bashar, PMJF", role: "Adviser, Leo Standing Committee", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261113-WA0022.jpg" },
    chair:   { name: "Ln. Sultana Parvin", role: "Chairperson, Leo Standing Committee", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261112-WA0002.jpg" },
    cochair: { name: "Ln. Shuja Shajahan", role: "Co-Chairperson, Leo Standing Committee", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261113-WA0028.jpg" },
    members: [
      { name: "Ln. Md. Shahriar Mehedi Mollah", role: "Member", club: "", photo: "" },
      { name: "Ln. Md. Yousuf Ali", role: "Member", club: "", photo: "" },
      { name: "Ln. Engr. Sujit Kumar Dey", role: "Member", club: "", photo: "" }
    ]
  },

  // Leo District Committee. The President's photo is larger.
  committee: {
    president: { name: "Leo Jahidul Islam", role: "District President", club: "Leo Club of Dhaka Dhanmondi", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/jahid.jpg" },
    officers: [
      { name: "Leo Mahfuj Ullah", role: "Vice District President", club: "Leo Club of Savar", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261113-WA0042.jpg" },
      { name: "Leo Md. Mehedi Hasan", role: "District Secretary", club: "Leo Club of Dhanmondi Prime", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261113-WA0023.jpg" },
      { name: "Leo Mohammad Johirul Islam", role: "District Treasurer", club: "Leo Club of Dhaka Dhanmondi", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/IMG-20261113-WA0024.jpg" }
    ],
    // Optional functional teams, e.g.
    // { name: "Membership and New Club Development", members: [ { name: "Full Name", role: "Team Lead", club: "", photo: "" } ] }
    teams: []
  },

  // Past Leo District Presidents, newest first
  pastPresidents: [
    { year: "2025-26", name: "Leo SK Bishal", club: "" },
    { year: "2024-25", name: "Leo Tuhin Rahman", club: "" },
    { year: "2023-24", name: "Leo Saif Iqbal", club: "" },
    { year: "2022-23", name: "Leo Kazi Lamia Karim", club: "" },
    { year: "2021-22", name: "Leo Ferdous Kaysan and Leo M. A. Hannan", club: "" },
    { year: "2020-21", name: "Leo Abu Hasan Md. Faysal", club: "" }
  ],

  // Past leadership teams: link to a PDF or page, or leave ""
  pastTeams: [
    { year: "2025-26", title: "Leo leadership team 2025-26", link: "" }
  ]
};
