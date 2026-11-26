/* =====================================================================
   SITE SETTINGS + HOME PAGE
   Edit only the text between quotation marks "like this".
   Keep every comma , bracket [ ] and brace { } exactly where it is.
   Commit the change, wait about 30 seconds, then refresh the site.
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.site = {
  name: "Lions District 315 A3",
  country: "Bangladesh",
  email: "leodistrict315a3bd@gmail.com",   // PLACEHOLDER: this is the Leo district email. Replace with the Lions district email.
  phone: "",                               // e.g. "+880 1XXX-XXXXXX"  (leave "" to hide)
  address: "",                             // district office address (leave "" to hide)
  facebook: "",                            // full link, e.g. "https://www.facebook.com/yourpage" (leave "" to hide)
  instagram: "",
  youtube: "",
  formEndpoint: ""                         // Formspree link for the Join form, see HOW-TO-EDIT.md
};

SITE.logos = {
  lions: "assets/img/logos/lions.png",
  leo: "assets/img/logos/leo.png",
  dg: "assets/img/logos/dg-seal.png",               // District Governor's seal
  president: "assets/img/logos/president-seal.png" // Leo District President's seal
};

SITE.home = {
  hero: {
    line1: "Where there's a need,",
    line2: "there's a Lion.",
    lede: "Lions District 315 A3 brings Lions and Leo clubs in Bangladesh together to serve communities, meet humanitarian needs and develop young leaders.",
    image: ""   // optional background photo, e.g. "assets/img/gallery/IMG-20261113-WA0032.jpg"
  },

  ticker: ["We Serve", "Lions District 315 A3", "Leo District 315 A3", "Serve to heal, lead to inspire"],

  statsVerified: false,   // set to true only when the numbers below come from district records
  stats: [                // PLACEHOLDER numbers
    { label: "Lions clubs", value: 60 },
    { label: "Lions members", value: 1800 },
    { label: "Leo clubs", value: 15 },
    { label: "Service projects", value: 120 },
    { label: "People served", value: 25000 }
  ],

  /* Messages shown on the home page. photo can be a full path or a file name in assets/img/messages/.
     Each line inside text: [ ] is one paragraph. The first paragraph is always visible. */
  messages: [
    { name: "Ln. Dr. Asadullah Ahamed, PMJF", role: "District Governor, Lions District 315 A3", photo: "assets/img/leadership/asad.jpg", logo: "dg",
      text: [
        "PLACEHOLDER: first paragraph of the District Governor's message. This one is always visible.",
        "Second paragraph. It appears when the visitor clicks Read the full message.",
        "Closing paragraph."
      ] }
  ]
};
