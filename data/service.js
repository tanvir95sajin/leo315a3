/* =====================================================================
   SERVICE: CAUSES AND PROJECTS  (service.html, and the home page)
   ===================================================================== */
window.SITE = window.SITE || {};

SITE.service = {
  // Cause areas. icon: vision, diabetes, hunger, environment, cancer, humanitarian, disaster, youth, health, education
  causes: [
    { id: "vision", title: "Vision", icon: "vision", text: "Eye screening camps, spectacles and support for eye care." },
    { id: "diabetes", title: "Diabetes", icon: "diabetes", text: "Awareness, screening and healthy-living programmes." },
    { id: "hunger", title: "Hunger", icon: "hunger", text: "Food support for families and children in need." },
    { id: "environment", title: "Environment", icon: "environment", text: "Tree planting, clean-ups and climate resilience." },
    { id: "cancer", title: "Childhood Cancer", icon: "cancer", text: "Support for children with cancer and their families." },
    { id: "humanitarian", title: "Humanitarian", icon: "humanitarian", text: "Help for people in hardship, when and where it is needed." },
    { id: "disaster", title: "Disaster Relief", icon: "disaster", text: "Relief and recovery after floods, cyclones and fires." },
    { id: "youth", title: "Youth", icon: "youth", text: "Leo clubs, leadership training and skills for young people." }
  ],

  /* Projects. Every field except title can be left "".
     status: Proposed / Active / Completed
     featured: true shows the project on the home page (the first 3 are used)
     img: a full path like "assets/img/gallery/IMG-20261113-WA0034.jpg" or a file name in assets/img/projects/
     Publish budgets and beneficiary numbers only after they are verified and approved. */
  projects: [
    { title: "Sample: Smart and Sustainable Schools", cause: "youth", club: "Leo District 315 A3", place: "Savar", date: "2026-10-01", status: "Active", featured: true,
      summary: "Low-cost water filtration and solar lighting for primary schools.", result: "12 schools reached",
      problem: "", action: "", beneficiaries: "", partners: "", budget: "", outcome: "", img: "" },
    { title: "Sample: Eye screening camp", cause: "vision", club: "Lions Club of [Club Name]", place: "Dhaka", date: "2026-09-15", status: "Completed", featured: true,
      summary: "Free eye screening and spectacles for people who cannot afford them.", result: "",
      problem: "", action: "", beneficiaries: "", partners: "", budget: "", outcome: "", img: "" },
    { title: "Sample: Climate and Community Resilience", cause: "environment", club: "", place: "", date: "2026-08-20", status: "Completed", featured: true,
      summary: "Tree planting with survival monitoring and flood preparedness.", result: "5,000 saplings tracked",
      problem: "", action: "", beneficiaries: "", partners: "", budget: "", outcome: "", img: "" },
    { title: "Sample: Digital Safety Awareness", cause: "youth", club: "Leo District 315 A3", place: "", date: "", status: "Proposed", featured: false,
      summary: "Workshops and Bangla materials on staying safe online.", result: "",
      problem: "", action: "", beneficiaries: "", partners: "", budget: "", outcome: "", img: "" }
  ]
};
