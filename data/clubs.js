/* =====================================================================
   CLUB DIRECTORY  (clubs.html, and the Leo clubs list on leo.html)
   type: "Lions" or "Leo"
   status: Active / Newly established / Recruiting members / Awaiting annual information update
   Only use a status when district records support it.
   contact: an email address or a link. facebook: a full link. Leave "" to hide.
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.clubs = [
  // ---- Lions clubs: PLACEHOLDERS, replace with the real list ----
  { type: "Lions", name: "Lions Club of [Club Name 1]", place: "Dhaka", region: "Region 1", zone: "Zone 1", institution: "", sponsor: "", meeting: "", status: "Active", contact: "", facebook: "" },
  { type: "Lions", name: "Lions Club of [Club Name 2]", place: "Dhaka", region: "Region 1", zone: "Zone 2", institution: "", sponsor: "", meeting: "", status: "Active", contact: "", facebook: "" },
  { type: "Lions", name: "Lions Club of [Club Name 3]", place: "Manikganj", region: "Region 2", zone: "Zone 3", institution: "", sponsor: "", meeting: "", status: "Recruiting members", contact: "", facebook: "" },

  // ---- Leo clubs ----  (sponsor = the Lions club that sponsors it)
  { type: "Leo", name: "Leo Club of Dhaka Dhanmondi", place: "Dhaka", region: "", zone: "", institution: "", sponsor: "", meeting: "", status: "Active", contact: "", facebook: "" },
  { type: "Leo", name: "Leo Club of Dhanmondi Prime", place: "Dhaka", region: "", zone: "", institution: "", sponsor: "", meeting: "", status: "Recruiting members", contact: "", facebook: "" },
  { type: "Leo", name: "Leo Club of Manikganj", place: "Manikganj", region: "", zone: "", institution: "", sponsor: "", meeting: "", status: "Newly established", contact: "", facebook: "" },
  { type: "Leo", name: "Leo Club of Bijoy Nation", place: "Dhaka", region: "", zone: "", institution: "", sponsor: "", meeting: "", status: "Active", contact: "", facebook: "" },
  { type: "Leo", name: "Leo Club of Savar", place: "Savar", region: "", zone: "", institution: "", sponsor: "", meeting: "", status: "", contact: "", facebook: "" }
];
