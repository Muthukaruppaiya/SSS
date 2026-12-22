/** Unique website images that admins can replace. Keys match public file paths. */
export const IMAGE_SLOTS = [
  // Brand
  { key: 'images/logo.png', label: 'Header / Mobile Logo', section: 'Brand' },
  { key: 'images/favicon.png', label: 'Browser Favicon', section: 'Brand' },

  // Home Banner Sliders
  { key: 'images/pic1.jpg', label: 'Home Banner 1 — Petrol Bunk', section: 'Home Banners' },
  { key: 'images/pic2.jpg', label: 'Home Banner 2 — Pharmacy', section: 'Home Banners' },
  { key: 'images/pic8.jpg', label: 'Home Banner 3 — Dialysis', section: 'Home Banners' },
  { key: 'images/pic5.jpg', label: 'Home Banner 4 — Canteen', section: 'Home Banners' },
  { key: 'images/banner5.jpg', label: 'Home Banner 5 — Diagnostic Centre', section: 'Home Banners' },
  { key: 'images/banner6.jpg', label: 'Home Banner 6 — Opticare', section: 'Home Banners' },
  { key: 'images/banner7.jpg', label: 'Home Banner 7 — Blood Bank', section: 'Home Banners' },
  { key: 'images/banner8.jpg', label: 'Home Banner 8 — Medical Centre', section: 'Home Banners' },
  { key: 'images/banner9.jpg', label: 'Home Banner 9 — Radiology', section: 'Home Banners' },
  { key: 'images/banner10.jpg', label: 'Home Banner 10 — Crematorium', section: 'Home Banners' },
  { key: 'images/banner11.jpg', label: 'Home Banner 11 — CDP School', section: 'Home Banners' },
  { key: 'images/banner12.jpg', label: 'Home Banner 12 — Project Division', section: 'Home Banners' },
  { key: 'images/banner13.jpg', label: 'Home Banner 13 — Service to Humanity', section: 'Home Banners' },
  { key: 'images/banner14.jpg', label: 'Home Banner 14 — Quality Care', section: 'Home Banners' },
  { key: 'images/banner15.jpg', label: 'Home Banner 15 — Community Welfare', section: 'Home Banners' },

  // Per-Service Images (All 12 Divisions)
  // 1. Petrol Bunk
  { key: 'images/petrolbunk.jpg', label: 'Petrol Bunk — Station View & Facilities', section: 'Services: Petrol Bunk' },
  { key: 'images/petrol-awards-timeline.jpg', label: 'Petrol Bunk — Awards & Achievements Timeline', section: 'Services: Petrol Bunk' },

  // 2. Pharmacy
  { key: 'images/imagepharmacy.jpg', label: 'Pharmacy — Hero & Main Banner', section: 'Services: Pharmacy' },
  { key: 'images/pharm0.jpg', label: 'Pharmacy — Medicine Storage Gallery', section: 'Services: Pharmacy' },
  { key: 'images/pharmacywhatsapp.jpg', label: 'Pharmacy — WhatsApp Ordering Card', section: 'Services: Pharmacy' },

  // 3. Diagnostic Centre
  { key: 'images/pic4.jpg', label: 'Diagnostic Centre — Hero & Lab Equipment', section: 'Services: Diagnostic Centre' },
  { key: 'images/labreport.jpg', label: 'Diagnostic Centre — Main Lab Card', section: 'Services: Diagnostic Centre' },
  { key: 'images/NABL.jpg', label: 'Diagnostic Centre — NABL Accreditation Certificate', section: 'Services: Diagnostic Centre' },

  // 4. Medical Centre
  { key: 'images/medicalcenterbanner.jpg', label: 'Medical Centre — Main Hero Banner', section: 'Services: Medical Centre' },
  { key: 'images/medicalcenter_clinic.jpg', label: 'Medical Centre — Consultation Clinic', section: 'Services: Medical Centre' },

  // 5. Blood Bank
  { key: 'images/pic3.jpg', label: 'Blood Bank — Hero Banner', section: 'Services: Blood Bank' },
  { key: 'images/donateblood.jpg', label: 'Blood Bank — Donor Camp & Storage', section: 'Services: Blood Bank' },

  // 6. Radiology
  { key: 'images/radiology.jpg', label: 'Radiology — Main Hero Banner', section: 'Services: Radiology' },
  { key: 'images/mri.png', label: 'Radiology — MRI Scanner Machine', section: 'Services: Radiology' },
  { key: 'images/2.jpg', label: 'Radiology — Centre Facility View', section: 'Services: Radiology' },
  { key: 'images/radiologywhatsapp.jpg', label: 'Radiology — WhatsApp Booking Card', section: 'Services: Radiology' },

  // 7. Canteen
  { key: 'images/canteen.jpg', label: 'Canteen — Dining & Meal Service', section: 'Services: Canteen' },

  // 8. LPG Crematorium
  { key: 'images/pic6.jpg', label: 'LPG Crematorium — Hero Banner', section: 'Services: LPG Crematorium' },
  { key: 'images/crematorium.jpg', label: 'LPG Crematorium — Facility Photo', section: 'Services: LPG Crematorium' },

  // 9. Dialysis
  { key: 'images/dialysis.jpg', label: 'Dialysis Services — Unit & Machine', section: 'Services: Dialysis' },

  // 10. Opticare
  { key: 'images/pic9.jpg', label: 'Opticare — Main Hero Banner', section: 'Services: Opticare' },
  { key: 'images/Opticare.jpg', label: 'Opticare — Vision Lab & Glasses Display', section: 'Services: Opticare' },

  // 11. CDP School
  { key: 'images/pic7.jpg', label: 'CDP School — Classroom & Children', section: 'Services: CDP School' },
  { key: 'images/cdp_activity.jpg', label: 'CDP School — Learning Activities', section: 'Services: CDP School' },

  // 12. Project Division
  { key: 'images/project.jpg', label: 'Project Division — Main Hero Banner', section: 'Services: Project Division' },
  { key: 'images/donation.jpg', label: 'Project Division — Aid & Support Photo', section: 'Services: Project Division' },

  // Pages & General
  { key: 'images/padmasri.jpg', label: 'Founder / Padma Shri Award Photo', section: 'Pages & General' },
  { key: 'images/founder_vision.png', label: 'About Page — Founder Hero', section: 'Pages & General' },
  { key: 'images/1.png', label: 'Contact Page — Main Hero Banner', section: 'Pages & General' },
  { key: 'images/hfeedback.jpg', label: 'Home — Feedback Section Card', section: 'Pages & General' },
  { key: 'images/jobopportunities.jpg', label: 'Career — Job Opportunities Card', section: 'Pages & General' },

  // Journal / Journey timeline milestone photos
  { key: 'images/journey/formation-of-the-trust.jpg', label: 'Journal — Formation of the Trust (1996)', section: 'Journal' },
  { key: 'images/journey/petrol-bunk-singanallur.jpg', label: 'Journal — Petrol Bunk Singanallur (2005)', section: 'Journal' },
  { key: 'images/journey/pharmacy.jpg', label: 'Journal — Pharmacy (2006)', section: 'Journal' },
  { key: 'images/journey/diagnostic-centre.jpg', label: 'Journal — Diagnostic Centre (2007)', section: 'Journal' },
  { key: 'images/journey/medical-centre.jpg', label: 'Journal — Medical Centre (2010)', section: 'Journal' },
  { key: 'images/journey/canteen.jpg', label: 'Journal — Canteen (2010)', section: 'Journal' },
  { key: 'images/journey/farming-initiative.jpg', label: 'Journal — Farming Initiative (2011)', section: 'Journal' },
  { key: 'images/journey/blood-bank.jpg', label: 'Journal — Blood Bank (2011)', section: 'Journal' },
  { key: 'images/journey/lpg-crematorium.jpg', label: 'Journal — LPG Crematorium (2011)', section: 'Journal' },
  { key: 'images/journey/radiology-division.jpg', label: 'Journal — Radiology Division (2013)', section: 'Journal' },
  { key: 'images/journey/dialysis-centre.jpg', label: 'Journal — Dialysis Centre (2013)', section: 'Journal' },
  { key: 'images/journey/cdp-preschool.jpg', label: 'Journal — CDP Preschool (2014)', section: 'Journal' },
  { key: 'images/journey/opticare-division.jpg', label: 'Journal — Opticare Division (2014)', section: 'Journal' },
  { key: 'images/journey/optical-lens-lab.jpg', label: 'Journal — Optical Lens Lab (2015)', section: 'Journal' },
  { key: 'images/journey/saibaba-colony-branch.jpg', label: 'Journal — Saibaba Colony Branch (2015)', section: 'Journal' },
  { key: 'images/journey/singanallur-bus-stand.jpg', label: 'Journal — Singanallur Bus Stand (2015)', section: 'Journal' },
  { key: 'images/journey/goshala-dairy.jpg', label: 'Journal — Goshala & Dairy (2015)', section: 'Journal' },
  { key: 'images/journey/miyawaki-afforestation.jpg', label: 'Journal — Miyawaki Afforestation (2019)', section: 'Journal' },
  { key: 'images/journey/petrol-bunk-kangeyampalayam.jpg', label: 'Journal — Petrol Bunk Kangeyampalayam (2020)', section: 'Journal' },
  { key: 'images/journey/kuniamuthur-snacks.jpg', label: 'Journal — Kuniamuthur Snacks (2021)', section: 'Journal' },
  { key: 'images/journey/kuniamuthur-optical.jpg', label: 'Journal — Kuniamuthur Optical (2026)', section: 'Journal' },

  // Petrol Bunk IOCL Awards & Achievements timeline photos
  { key: 'images/petrol-awards/2005-06.jpg', label: 'Award — 2005-06 Early Sales Leadership', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2006-07.jpg', label: 'Award — 2006-07 Coimbatore Division Topper', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2007-08.jpg', label: 'Award — 2007-08 Automated Retail Outlet', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2008-09.jpg', label: 'Award — 2008-09 Tamil Nadu #1 in MS Sales', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2009-10.jpg', label: 'Award — 2009-10 District Diesel Leader', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2010-11.jpg', label: 'Award — 2010-11 Gold Circle Inductee', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2011-12.jpg', label: 'Award — 2011-12 Gold Circle & Dubai Honour', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2012-13.jpg', label: "Award — 2012-13 Chairman's Club Member", section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2014-15.jpg', label: 'Award — 2014-15 Best All-Rounder (Hong Kong)', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2016-17.jpg', label: 'Award — 2016-17 Overall Best Performer (China)', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2017-18.jpg', label: 'Award — 2017-18 All-Fuel & Lubes Champion', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2018-19.jpg', label: 'Award — 2018-19 All-India Top 3 MS Offtake', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2020-21.jpg', label: 'Award — 2020-21 India No. 1 & Elite Dhruva', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2021-22.jpg', label: 'Award — 2021-22 India No. 1 in MS Offtake', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2022-23.jpg', label: 'Award — 2022-23 India No. 1 MS & XP95', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2023-24.jpg', label: "Award — 2023-24 5× India No. 1 & Chairman's Panel", section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2024-25.jpg', label: 'Award — 2024-25 QLOC India #1 & Overall Best RO', section: 'Petrol Bunk Awards' },
  { key: 'images/petrol-awards/2025-26.jpg', label: 'Award — 2025-26 Highest Selling RO Champion', section: 'Petrol Bunk Awards' },
]


