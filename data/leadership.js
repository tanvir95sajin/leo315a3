/* =====================================================================
   LIONS DISTRICT LEADERSHIP  (leadership.html)
   photo: a full path like "assets/img/leadership/asad.jpg" or just "asad.jpg".
   Leave photo: "" to show initials. Leave club: "" or bio: "" to hide that line.
   Titles must follow the district's officially approved structure.
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.leadership = {
  term: "2026-27",

  // Row 1: the District Governor (largest photo)
  governor: { name: "Ln. Dr. Asadullah Ahamed, PMJF", role: "District Governor", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/asad.jpg" },

  // Row 2: the Vice District Governors
  vdgs: [
    { name: "Ln. Syed Nasim Ahmed, MJF", role: "First Vice District Governor", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/Nasim.jpg" },
    { name: "Ln. Md. Refatullah", role: "Second Vice District Governor", club: "", term: "2026-27", bio: "", contact: "", photo: "assets/img/leadership/Refat.jpg" }
  ],

  // Row 3: other cabinet officers
  officers: [
    { name: "Ln. Engr. Md. Imran Shakib Azmeer", role: "Cabinet Secretary", club: "", photo: "assets/img/leadership/Azmeer.jpg" },
    { name: "Ln. Md. Joynal Abedin Khan", role: "Cabinet Treasurer", club: "", photo: "assets/img/leadership/Joynal.jpg" }
  ],

  // International Lions personalities (shown after the Governor's team)
  international: [
    { name: "Ln. Anwar Parvas", role: "GET Coordinator", club: "", term: "", bio: "", contact: "", photo: "assets/img/leadership/anwar.jpg" }
  ],

  // District cabinet groups (small photos). PLACEHOLDERS: rename groups, add or delete people.
  cabinet: [
    { group: "District Chairpersons", members: [
      { name: "Full Name", role: "District Chairperson, Vision", club: "", photo: "" },
      { name: "Full Name", role: "District Chairperson, Diabetes", club: "", photo: "" },
      { name: "Full Name", role: "District Chairperson, Environment", club: "", photo: "" },
      { name: "Full Name", role: "District Chairperson, Hunger", club: "", photo: "" }
    ] },
    { group: "Region Chairpersons", members: [
      { name: "Full Name", role: "Region Chairperson, Region 1", club: "", photo: "" },
      { name: "Full Name", role: "Region Chairperson, Region 2", club: "", photo: "" }
    ] },
    { group: "Zone Chairpersons", members: [
      { name: "Full Name", role: "Zone Chairperson, Zone 1", club: "", photo: "" },
      { name: "Full Name", role: "Zone Chairperson, Zone 2", club: "", photo: "" },
      { name: "Full Name", role: "Zone Chairperson, Zone 3", club: "", photo: "" },
      { name: "Full Name", role: "Zone Chairperson, Zone 4", club: "", photo: "" }
    ] }
  ],

  // Past District Governors, newest first. PLACEHOLDERS.
  pastGovernors: [
    { year: "2025-26", name: "Full Name", club: "" },
    { year: "2024-25", name: "Full Name", club: "" },
    { year: "2023-24", name: "Full Name", club: "" },
    { year: "2022-23", name: "Full Name", club: "" },
    { year: "2021-22", name: "Full Name", club: "" }
  ]
};
