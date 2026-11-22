/**
 * PATIL & SON - Central Structured Product Database
 * Parent Enterprise: PATIL & SON (patilandson.in)
 * Dedicated Brands & Core Product Categories:
 *   1. BEARINGS: ROLLNEX Bearings Division (13 Categories + Special Sizes)
 *   2. CLUTCHES: CLUTREX Friction & Clutch Systems Division (Regular, Sportbike, Scooter)
 *   3. BRAKE & CLUTCH LEVERS: PATIL & SON Two-Wheeler Control Systems Division
 * 
 * Note: Specifications, dimensions, and compatibility are strictly aligned with
 * industrial standards (DIN/ISO/JIS). Missing custom details are marked as
 * "Information to be supplied upon request / OEM inquiry".
 */

const PRODUCTS_DATA = [
  // =========================================================================
  // ROLLNEX - 1. DEEP GROOVE BALL BEARINGS
  // =========================================================================
  {
    id: "rollnex-6201-2rs",
    name: "ROLLNEX 6201-2RS Deep Groove Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-6201-2RS",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "High-sphericity steel balls with dual NBR contact seals for all-weather rotation.",
    description: "Engineered with vacuum-degassed GCr15 high-carbon chromium steel raceways. Features dual-lip NBR rubber contact seals for maximum barrier protection against monsoon water spray, highway road grit, and fine dust. Pre-packed with polyurea NLGI-2 high-speed synthetic grease.",
    specs: {
      "Bore Diameter (d)": "12 mm",
      "Outer Diameter (D)": "32 mm",
      "Width (B)": "10 mm",
      "Basic Dynamic Load (Cr)": "6.8 kN",
      "Basic Static Load (C0)": "3.05 kN",
      "Limiting Speed (Grease)": "15,000 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "ABEC-5 / ISO Normal P5",
      "Clearance": "C3 (Low NVH vibration)",
      "Sealing Type": "Dual-Lip NBR Rubber Contact Seals (2RS)",
      "Lubrication": "Pre-lubricated with High-Performance Polyurea Grease"
    },
    applications: [
      "Motorcycle front wheel hubs",
      "Scooter secondary countershafts",
      "Automotive starter motors",
      "Small electric fans and pumps"
    ],
    compatibility: [
      "Hero Splendor, HF Deluxe, Passion Pro (Front Wheel)",
      "Bajaj Platina, CT 100",
      "Honda Activa (Secondary Drive)",
      "Universal 12x32x10mm fitments"
    ],
    featured: true
  },
  {
    id: "rollnex-6202-2rs",
    name: "ROLLNEX 6202-2RS Deep Groove Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-6202-2RS",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "Heavy-duty radial ball bearing for motorcycle rear wheels and countershafts.",
    description: "Designed for intensive urban stop-and-go load cycles and rural rough-road vibration. Deep raceway conformity ensures high radial shock resilience with quiet, low-friction operation across continuous high-temperature duty.",
    specs: {
      "Bore Diameter (d)": "15 mm",
      "Outer Diameter (D)": "35 mm",
      "Width (B)": "11 mm",
      "Basic Dynamic Load (Cr)": "7.8 kN",
      "Basic Static Load (C0)": "3.75 kN",
      "Limiting Speed (Grease)": "13,000 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "ABEC-5 / P5",
      "Clearance": "C3 Radial Internal Clearance",
      "Sealing Type": "Dual Contact Rubber Seals (2RS)",
      "Lubrication": "NLGI 2 Kyodo Yushi synthetic grease pack"
    },
    applications: [
      "Motorcycle rear wheel hub sprocket assemblies",
      "Gearbox intermediate shafts",
      "Industrial electric power tools",
      "Automotive alternators"
    ],
    compatibility: [
      "Bajaj Pulsar 150/180/220 (Rear Wheel Hub)",
      "Hero Glamour, Super Splendor",
      "TVS Apache RTR 160/180",
      "Yamaha FZ / FZ-S Series"
    ],
    featured: false
  },
  {
    id: "rollnex-6301-2rs",
    aliasId: "rollnex-6301",
    name: "ROLLNEX 6301-2RS Deep Groove Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-6301-2RS",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "Medium-series high-load radial ball bearing for motorcycle rear wheels, gearbox transmissions, and industrial drives.",
    description: "Manufactured from 100% vacuum-degassed GCr15 / SAE 52100 high-carbon chromium bearing steel raceways. Features an optimized medium-series radial raceway with oversized high-sphericity steel balls delivering 9.75 kN dynamic load rating (43% higher capacity than standard 6201 series). Dual-lip NBR rubber contact seals (2RS) provide an impenetrable barrier against monsoon slurry, dust, and highway debris while retaining factory polyurea synthetic grease across continuous operation from -30°C to +130°C.",
    specs: {
      "Bore Diameter (d)": "12 mm",
      "Outer Diameter (D)": "37 mm",
      "Width (B)": "12 mm",
      "Basic Dynamic Load (Cr)": "9.75 kN",
      "Basic Static Load (C0)": "4.25 kN",
      "Limiting Speed (Grease)": "14,000 RPM",
      "Limiting Speed (Oil)": "19,000 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "ABEC-5 / ISO Normal P5",
      "Internal Clearance": "C3 (Low NVH & thermal allowance)",
      "Sealing Type": "Dual-Lip NBR Rubber Contact Seals (2RS)",
      "Lubrication": "High-Performance Polyurea Synthetic Grease NLGI-2",
      "Weight": "0.060 kg approx."
    },
    applications: [
      "Motorcycle rear wheel hubs and sprocket drive supports",
      "Two-wheeler secondary transmission and countershaft gearboxes",
      "Scooter transmission reduction drive gearboxes",
      "Automotive starter motor drives and alternator shaft supports",
      "Electric motors, water pumps, bench grinders, and industrial power tools"
    ],
    compatibility: [
      "Hero Splendor Plus, Passion Pro, Super Splendor (Rear Wheel Sprocket / Drive)",
      "Bajaj Pulsar 150 / 180 / 220, Platina 100 / 110, Discover 125 (Transmission)",
      "Honda Activa 110 / 125, Dio, Aviator (Rear Gearbox Drive Shaft)",
      "Yamaha FZ-S, R15, MT-15 (Gearbox Countershaft / Wheel)",
      "TVS Apache RTR 160 / 180 / 200, Jupiter, Star City (Transmission)",
      "Universal 12 x 37 x 12 mm industrial and automotive fitments"
    ],
    featured: true
  },
  {
    id: "rollnex-6004-2rs",
    aliasId: "rollnex-6004",
    name: "ROLLNEX 6004-2RS Deep Groove Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-6004-2RS",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "Extra-light series precision radial ball bearing for motorcycle sprocket hubs, countershafts, and electric motors.",
    description: "Built with 100% vacuum-degassed GCr15 / SAE 52100 high-carbon chromium bearing steel. The 6004 extra-light series geometry provides a generous 20 mm shaft bore within a slim 42 mm outer diameter envelope, ideal for motorcycle sprocket carriers, countershafts, and high-speed motor armatures. Features reinforced dual-lip NBR rubber contact seals (2RS) that prevent lubricant loss and ingress of road grit, mud, and water spray. Pre-filled with premium polyurea NLGI-2 synthetic grease rated for operating temperatures up to +130°C.",
    specs: {
      "Bore Diameter (d)": "20 mm",
      "Outer Diameter (D)": "42 mm",
      "Width (B)": "12 mm",
      "Basic Dynamic Load (Cr)": "9.38 kN",
      "Basic Static Load (C0)": "5.02 kN",
      "Limiting Speed (Grease)": "15,000 RPM",
      "Limiting Speed (Oil)": "19,000 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "ABEC-5 / ISO Normal P5",
      "Internal Clearance": "C3 (Low NVH & thermal stability)",
      "Sealing Type": "Dual-Lip NBR Rubber Contact Seals (2RS)",
      "Lubrication": "High-Performance Polyurea Synthetic Grease NLGI-2",
      "Weight": "0.069 kg approx."
    },
    applications: [
      "Motorcycle rear sprocket carrier / sprocket hub bearings",
      "Two-wheeler transmission countershafts and gearbox intermediate shafts",
      "Electric motor armatures (IEC frame sizes 80/90)",
      "Automotive cooling fans, alternators, and idler pulleys",
      "Industrial gearboxes, centrifugal pumps, and conveyor idlers"
    ],
    compatibility: [
      "Bajaj Pulsar 150 / 180 / 220, Avenger 220 (Rear Sprocket Carrier Hub)",
      "TVS Apache RTR 160 / 180 / 200 (Sprocket Flange Hub)",
      "Yamaha FZ, FZ-S, Fazer, R15 (Rear Sprocket Mounting)",
      "Hero Karizma, CBZ Xtreme (Rear Drive Hub)",
      "Universal 20 x 42 x 12 mm industrial and automotive fitments"
    ],
    featured: true
  },
  {
    id: "rollnex-6203-2rs",
    aliasId: "rollnex-6203",
    name: "ROLLNEX 6203-2RS Deep Groove Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-6203-2RS",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "India's highest-volume two-wheeler rear wheel hub, alternator, and transmission radial ball bearing.",
    description: "Manufactured from vacuum-degassed GCr15 / SAE 52100 high-carbon chromium steel with ultra-smooth superfinished raceways. One of India's most ubiquitous automotive bearings, engineered specifically to endure severe potholes, heavy pillion loads, and relentless monsoon road wash. Dual-lip NBR rubber contact seals (2RS) ensure tight hydrodynamic retention of factory polyurea synthetic grease while repelling road silt and abrasive dust. High-sphericity Grade 10 steel balls deliver exceptionally low noise and smooth rolling dynamics.",
    specs: {
      "Bore Diameter (d)": "17 mm",
      "Outer Diameter (D)": "40 mm",
      "Width (B)": "12 mm",
      "Basic Dynamic Load (Cr)": "9.58 kN",
      "Basic Static Load (C0)": "4.78 kN",
      "Limiting Speed (Grease)": "15,000 RPM",
      "Limiting Speed (Oil)": "20,000 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "ABEC-5 / ISO Normal P5",
      "Internal Clearance": "C3 Radial Internal Clearance (Low NVH)",
      "Sealing Type": "Dual-Lip NBR Rubber Contact Seals (2RS)",
      "Lubrication": "High-Performance Polyurea Synthetic Grease NLGI-2",
      "Weight": "0.065 kg approx."
    },
    applications: [
      "Motorcycle rear wheel hub bearings (High-volume commuter & sport models)",
      "Two-wheeler transmission countershafts and primary reduction gearboxes",
      "Scooter transmission cases and crankcase auxiliary supports",
      "Automotive alternators, starter motors, and air conditioner idlers",
      "Industrial electric motors (0.5 HP to 3 HP), water pumps, and power tools"
    ],
    compatibility: [
      "Hero Splendor, Splendor Plus, Passion Pro, HF Deluxe, Super Splendor (Rear Wheel)",
      "Bajaj Pulsar 150 / 180 / 220, Discover 125, Platina 100 (Rear Wheel Hub)",
      "Honda Activa, Dio, Aviator, CB Shine 125 (Transmission / Wheel)",
      "TVS Apache RTR 160 / 180, Star City Plus, Victor, Jupiter (Rear Wheel)",
      "Yamaha YZF-R15, MT-15, FZ-S (Transmission / Wheel Hub)",
      "Royal Enfield Classic 350 / Bullet 350 (Engine & Gearbox)",
      "Universal 17 x 40 x 12 mm industrial and automotive fitments"
    ],
    featured: true
  },
  {
    id: "rollnex-6308-c3-emq",
    name: "ROLLNEX 6308-C3 EMQ Electric Motor Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Deep Groove Ball Bearings",
    categorySlug: "deep-groove-ball-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTo4sdEGTjj0JWzZ3zTjZkjpg5rntIShY8BqwCcujWFe44x7bC_YftuviGmA1IcYZQg5UaCPgqhcJKEb983hOwWkPnefvfv3_3S2p73WNgJb3XA_9lmXxhVQEPiwAKwqAibbcA2CKMU4xezMzO5ywjVd_SXbAdSLRj8VB6vBwIN8RRSs79u0Ky3Kn6ch907I9EA1s8ApTRmk4i6JQgQl-dGMFTi-xvtOwTkTBe0RU",
    partNumber: "RLX-6308-C3",
    dinIso: "DIN 625-1 / ISO 15",
    tagline: "Electric Motor Quality (EMQ) silent bearing with Grade 10 balls.",
    description: "Manufactured specifically for low-noise electric motor drive ends. 100% individual Anderon meter vibration testing ensures non-resonant, ultra-smooth rotation at elevated temperatures.",
    specs: {
      "Bore Diameter (d)": "40 mm",
      "Outer Diameter (D)": "90 mm",
      "Width (B)": "23 mm",
      "Basic Dynamic Load (Cr)": "42.5 kN",
      "Basic Static Load (C0)": "24.0 kN",
      "Limiting Speed (Grease)": "8,500 RPM",
      "Raceway Hardness": "62 - 64 HRC",
      "Precision Class": "P6 / EMQ Silent Grade",
      "Clearance": "C3 Internal Clearance",
      "Noise / Vibration": "Z3V3 Low-Noise Certification",
      "Cage Material": "Pressed Ribbon Steel Cage"
    },
    applications: [
      "Industrial induction motors (3-phase 5HP–25HP)",
      "Submersible pump drive shafts",
      "Air compressor main bearings",
      "Heavy industrial fans and exhaust blowers"
    ],
    compatibility: [
      "Standard IEC / NEMA electric motor frames 132M/160M",
      "Kirloskar, Crompton, Havells pump assemblies",
      "OEM industrial motor replacement"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 2. TAPERED ROLLER BEARINGS
  // =========================================================================
  {
    id: "rollnex-30208-taper-roller",
    name: "ROLLNEX 30208 Metric Tapered Roller Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Tapered Roller Bearings",
    categorySlug: "tapered-roller-bearings",
    applicationGroup: "commercial-vehicle",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJK-PNUCqoq6C69UJSQt7fWNOvRTSSKpB-Hgs0DhtTJU_eCMRYDsJjC3qGAWYHCvt4UP8dj5hi_cH55ZimPj98G_Z-uhuUbps50ZavzwouCfAfjsC-HFaIqyid1yFG7Wxs3v0sQnqUDSUktv9_cSnwc0k12TRCwbqPsN8W_p79rHN5tNzUUdHj54AZtHgRrLovpkgPCrkWYwTSoo8vyG3jtewye0dWcejeRwDply0",
    partNumber: "RLX-30208",
    dinIso: "ISO 355 / DIN 720",
    tagline: "Heavy combined radial and thrust load capacity for commercial axles.",
    description: "Engineered cone and cup assembly featuring logarithmic roller raceway profiles that prevent edge-stress concentration under severe deflection and heavy commercial payload cycles.",
    specs: {
      "Bore Diameter (d)": "40 mm",
      "Outer Diameter (D)": "80 mm",
      "Total Width (T)": "19.75 mm",
      "Cone Width (B)": "18.0 mm",
      "Cup Width (C)": "16.0 mm",
      "Basic Dynamic Load (Cr)": "63.0 kN",
      "Basic Static Load (C0)": "69.5 kN",
      "Limiting Speed (Oil)": "7,000 RPM",
      "Case Hardening": "Carburized Alloy 60-64 HRC",
      "Angle of Contact": "14° Logarithmic Profile",
      "Tolerance Class": "ISO Normal P0 / P6 Option"
    },
    applications: [
      "Commercial truck front & rear axle hubs",
      "Automotive transmission reduction differentials",
      "Agricultural tractor PTO outputs",
      "Industrial gearboxes and rolling mill roll-necks"
    ],
    compatibility: [
      "Tata 407, Tata 709, Eicher Pro Commercial Vehicles",
      "Mahindra Bolero Maxi Truck (Wheel Axle)",
      "Standard 40x80x19.75mm commercial axle housings"
    ],
    featured: true
  },
  {
    id: "rollnex-32210-heavy-taper",
    name: "ROLLNEX 32210 Heavy Duty Tapered Roller Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Tapered Roller Bearings",
    categorySlug: "tapered-roller-bearings",
    applicationGroup: "commercial-vehicle",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJK-PNUCqoq6C69UJSQt7fWNOvRTSSKpB-Hgs0DhtTJU_eCMRYDsJjC3qGAWYHCvt4UP8dj5hi_cH55ZimPj98G_Z-uhuUbps50ZavzwouCfAfjsC-HFaIqyid1yFG7Wxs3v0sQnqUDSUktv9_cSnwc0k12TRCwbqPsN8W_p79rHN5tNzUUdHj54AZtHgRrLovpkgPCrkWYwTSoo8vyG3jtewye0dWcejeRwDply0",
    partNumber: "RLX-32210",
    dinIso: "ISO 355 / DIN 720",
    tagline: "Maximum dynamic radial load capacity for heavy freight vehicles.",
    description: "High-angle metric series engineered for extreme axial thrust and heavy shock loads in multi-axle freight haulage, transit buses, and off-highway construction earthmovers.",
    specs: {
      "Bore Diameter (d)": "50 mm",
      "Outer Diameter (D)": "90 mm",
      "Total Width (T)": "24.75 mm",
      "Basic Dynamic Load (Cr)": "98.5 kN",
      "Basic Static Load (C0)": "118.0 kN",
      "Limiting Speed (Grease)": "4,800 RPM",
      "Material": "Carburized SAE 52100 / GCr15 Chrome Steel",
      "Roller Crowning": "End-relieved logarithmic contact"
    },
    applications: [
      "Heavy commercial vehicle rear tandem wheel hubs",
      "Cement mixer planetary gear drives",
      "Mining dump trucks and excavators"
    ],
    compatibility: [
      "Ashok Leyland 1616 / 2518 / 3118 series",
      "Tata Signa / Prima 28-tonne and 35-tonne trucks",
      "BharatBenz 1617 / 2823R commercial series"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 3. CYLINDRICAL ROLLER BEARINGS
  // =========================================================================
  {
    id: "rollnex-nu-208-ecm",
    name: "ROLLNEX NU 208 ECM Cylindrical Roller Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Cylindrical Roller Bearings",
    categorySlug: "cylindrical-roller-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFtc1fGTgT7_b5qadlWRinaBF3xjTnOVkrk_40CuDTyJTcFaefn3OcNZL8G4Ej57O2DHBpB_mu3s6ICasQdGLtF94Sp5UefMMzfn29l3044YjAWtys_ex2jgFyjMIfLff_dw4wdnmOFilfEU20nLhTnriya1O8oTHv_ohz_NWKSEyfNEkRjaXe45L9349vcOkt25JudfVAjifvwi2KS7Wq4o_4d8qiqVwEP0Hl6l0",
    partNumber: "RLX-NU208-ECM",
    dinIso: "DIN 5412-1 / ISO 15",
    tagline: "Unconstrained axial displacement with machined solid brass cage.",
    description: "Engineered with double-ribbed outer ring and smooth inner ring (NU design) permitting thermal shaft expansion without internal mechanical preload. High precision solid brass cage (ECM) delivers exceptional reliability under high rotational accelerations.",
    specs: {
      "Bore Diameter (d)": "40 mm",
      "Outer Diameter (D)": "80 mm",
      "Width (B)": "18 mm",
      "Basic Dynamic Load (Cr)": "55.0 kN",
      "Basic Static Load (C0)": "49.0 kN",
      "Limiting Speed (Oil)": "10,000 RPM",
      "Design Type": "NU (Double-rib outer, ribless inner)",
      "Cage Material": "Machined Solid Brass (M Type)",
      "Clearance": "CN / C3 Standard"
    },
    applications: [
      "Industrial gearboxes (input & countershaft)",
      "Vibratory screens and crushers",
      "Railway traction motors and wheelsets",
      "Large industrial centrifugal fans"
    ],
    compatibility: [
      "Standard industrial machinery shafting 40mm",
      "OEM reduction gearboxes Flender, Radicon, Elecon"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 4. SPHERICAL ROLLER BEARINGS
  // =========================================================================
  {
    id: "rollnex-22212-ek-spherical",
    name: "ROLLNEX 22212 EK Spherical Roller Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Spherical Roller Bearings",
    categorySlug: "spherical-roller-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFtc1fGTgT7_b5qadlWRinaBF3xjTnOVkrk_40CuDTyJTcFaefn3OcNZL8G4Ej57O2DHBpB_mu3s6ICasQdGLtF94Sp5UefMMzfn29l3044YjAWtys_ex2jgFyjMIfLff_dw4wdnmOFilfEU20nLhTnriya1O8oTHv_ohz_NWKSEyfNEkRjaXe45L9349vcOkt25JudfVAjifvwi2KS7Wq4o_4d8qiqVwEP0Hl6l0",
    partNumber: "RLX-22212-EK",
    dinIso: "ISO 15 / DIN 635-2",
    tagline: "Self-aligning double-row spherical unit with tapered bore (1:12).",
    description: "Engineered for severe heavy industrial duties where shaft deflection and mounting angular misalignment are prevalent. Symmetrical barrel rollers distribute extreme radial and simultaneous axial loads across two raceways.",
    specs: {
      "Bore Diameter (d)": "60 mm",
      "Outer Diameter (D)": "110 mm",
      "Width (B)": "28 mm",
      "Basic Dynamic Load (Cr)": "156 kN",
      "Basic Static Load (C0)": "166 kN",
      "Limiting Speed (Grease)": "4,300 RPM",
      "Misalignment Tolerance": "± 2.0° Self-Aligning",
      "Bore Taper": "1:12 Tapered Bore (K Series)",
      "Lubrication Groove": "W33 Annular groove with 3 oil holes"
    },
    applications: [
      "Conveyor head pulleys and tail drums",
      "Jaw and cone crusher countershafts",
      "Paper processing calender rolls",
      "Sugar mill heavy rollers and shredders"
    ],
    compatibility: [
      "Standard SN / SNH Plummer block housings 512-610",
      "Adapter sleeve H312 mounting setups"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 5. NEEDLE ROLLER BEARINGS
  // =========================================================================
  {
    id: "rollnex-hk-1612-needle",
    name: "ROLLNEX HK 1612 Drawn Cup Needle Roller Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Needle Roller Bearings",
    categorySlug: "needle-roller-bearings",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTo4sdEGTjj0JWzZ3zTjZkjpg5rntIShY8BqwCcujWFe44x7bC_YftuviGmA1IcYZQg5UaCPgqhcJKEb983hOwWkPnefvfv3_3S2p73WNgJb3XA_9lmXxhVQEPiwAKwqAibbcA2CKMU4xezMzO5ywjVd_SXbAdSLRj8VB6vBwIN8RRSs79u0Ky3Kn6ch907I9EA1s8ApTRmk4i6JQgQl-dGMFTi-xvtOwTkTBe0RU",
    partNumber: "RLX-HK1612",
    dinIso: "DIN 618-1 / ISO 3245",
    tagline: "Compact radial section with high dynamic load capacity.",
    description: "Deep-drawn thin-walled outer ring made of case-hardening sheet steel with precision-guided needle rollers. Ideal where radial mounting space is strictly restricted yet high rotational loads must be carried.",
    specs: {
      "Inner Ring Inscribed (Fw)": "16 mm",
      "Outer Diameter (D)": "22 mm",
      "Width (C)": "12 mm",
      "Basic Dynamic Load (Cr)": "9.1 kN",
      "Basic Static Load (C0)": "12.2 kN",
      "Limiting Speed (Oil)": "19,000 RPM",
      "Shell Material": "Hardened Sheet Steel",
      "Cage Type": "Steel Sheet Pocket Guide"
    },
    applications: [
      "Motorcycle gear shift drums and starter gears",
      "Two-wheeler kickstart idle gears",
      "Automotive manual transmission shift linkages",
      "Hydraulic gear pumps"
    ],
    compatibility: [
      "Hero, Honda, TVS, Bajaj two-wheeler engine cases",
      "Universal 16x22x12mm needle bearing fits"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 6. ANGULAR CONTACT BEARINGS
  // =========================================================================
  {
    id: "rollnex-7208-becbp",
    name: "ROLLNEX 7208 BECBP Single Row Angular Contact Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Angular Contact Bearings",
    categorySlug: "angular-contact-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFtc1fGTgT7_b5qadlWRinaBF3xjTnOVkrk_40CuDTyJTcFaefn3OcNZL8G4Ej57O2DHBpB_mu3s6ICasQdGLtF94Sp5UefMMzfn29l3044YjAWtys_ex2jgFyjMIfLff_dw4wdnmOFilfEU20nLhTnriya1O8oTHv_ohz_NWKSEyfNEkRjaXe45L9349vcOkt25JudfVAjifvwi2KS7Wq4o_4d8qiqVwEP0Hl6l0",
    partNumber: "RLX-7208-BECBP",
    dinIso: "DIN 628-1 / ISO 15",
    tagline: "40° contact angle engineered for high unidirectional axial thrust.",
    description: "Asymmetrical raceway shoulder design accommodates heavy simultaneous radial and single-direction axial thrust loads. Reinforced glass-fiber PA66 polymer cage delivers smooth, low-friction operation at elevated speeds.",
    specs: {
      "Bore Diameter (d)": "40 mm",
      "Outer Diameter (D)": "80 mm",
      "Width (B)": "18 mm",
      "Contact Angle": "40° (B-Designation)",
      "Basic Dynamic Load (Cr)": "36.5 kN",
      "Basic Static Load (C0)": "26.0 kN",
      "Limiting Speed (Grease)": "9,500 RPM",
      "Cage Material": "Glass-fiber reinforced PA66 (P-Suffix)",
      "Internal Clearance": "Normal Axial Clearance"
    },
    applications: [
      "Centrifugal slurry and chemical pump thrust ends",
      "Machine tool CNC milling spindles",
      "Deep-well turbine pump vertical drive heads",
      "Automotive differential pinion gears"
    ],
    compatibility: [
      "Standard industrial 40mm angular contact shaft seats",
      "Pairs back-to-back (DB) or face-to-face (DF) universal"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 7. THRUST BEARINGS
  // =========================================================================
  {
    id: "rollnex-51106-thrust",
    name: "ROLLNEX 51106 Single Direction Ball Thrust Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Thrust Bearings",
    categorySlug: "thrust-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTo4sdEGTjj0JWzZ3zTjZkjpg5rntIShY8BqwCcujWFe44x7bC_YftuviGmA1IcYZQg5UaCPgqhcJKEb983hOwWkPnefvfv3_3S2p73WNgJb3XA_9lmXxhVQEPiwAKwqAibbcA2CKMU4xezMzO5ywjVd_SXbAdSLRj8VB6vBwIN8RRSs79u0Ky3Kn6ch907I9EA1s8ApTRmk4i6JQgQl-dGMFTi-xvtOwTkTBe0RU",
    partNumber: "RLX-51106",
    dinIso: "DIN 711 / ISO 104",
    tagline: "Pure axial thrust load handling with precision-ground grooved washers.",
    description: "Comprises a precision-ground shaft washer, housing washer, and ball-and-cage assembly. Separable design simplifies installation and maintenance in strictly axial load configurations.",
    specs: {
      "Bore Diameter (d)": "30 mm",
      "Outer Diameter (D)": "47 mm",
      "Height (H)": "11 mm",
      "Basic Dynamic Load (Ca)": "19.5 kN",
      "Basic Static Load (C0a)": "37.5 kN",
      "Limiting Speed (Grease)": "4,500 RPM",
      "Load Direction": "Single-direction pure axial only",
      "Cage Material": "Pressed sheet steel"
    },
    applications: [
      "Automotive steering kingpins",
      "Crane swivel hooks and hoists",
      "Centrifuge drive bases",
      "Industrial lathe tailstock centers"
    ],
    compatibility: [
      "Universal 30x47x11mm thrust applications"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 8. WHEEL HUB BEARINGS
  // =========================================================================
  {
    id: "rollnex-dac3568-hub-gen1",
    name: "ROLLNEX DAC3568 Double-Row Angular Hub Bearing (Gen 1)",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Wheel Hub Bearings",
    categorySlug: "wheel-hub-bearings",
    applicationGroup: "four-wheeler",
    image: "https://lh3.googleusercontent.com/aida/ALJJyrCuGpOio7F6CA9BRwvkGcXCCymj4ja8QIwEZff4bk6hgwxYp18rxdEB68DCa13dL6a74L5EUi0unfAwkEneCHR8pFTNbwsch9MW8-R-K7o8tIbSMyLY29aYHP7E0euQzjRjTarz3jQK3gJ0Q3nw0qcy8Vyzw0JUOUHQU08caiOgtZ9f5nzs8RkGQek_UXZLx5CNCKgnLOtX2zXHjb61S5SSEujE9PiqsZ1jtKjeoznG",
    partNumber: "RLX-DAC35680037",
    dinIso: "OEM Standard DAC Spec",
    tagline: "Double-row angular contact cartridge bearing for passenger cars.",
    description: "Integrated dual-row angular contact ball bearing cartridge with factory pre-set internal clearance and lifetime grease lubrication. Eliminates the need for manual spacer adjustment during hub maintenance.",
    specs: {
      "Bore Diameter (d)": "35 mm",
      "Outer Diameter (D)": "68 mm",
      "Width (B)": "37 mm",
      "Basic Dynamic Load (Cr)": "48.5 kN",
      "Basic Static Load (C0)": "39.0 kN",
      "Sealing Type": "Dual Triple-Lip Elastomer Seals",
      "ABS Ring": "Available with integrated magnetic multipole encoder",
      "Grease Pack": "High-temperature long-life polyurea synthetic"
    },
    applications: [
      "Passenger car front wheel hub assemblies",
      "Independent front suspension knuckles",
      "Light commercial delivery van wheels"
    ],
    compatibility: [
      "Maruti Suzuki Swift, Dzire, WagonR, Alto, Ritz (Front Wheel)",
      "Hyundai i10, Santro Xing, Getz",
      "Tata Indica, Vista, Indigo"
    ],
    featured: true
  },
  {
    id: "rollnex-hub-gen3-abs",
    name: "ROLLNEX Gen-3 Complete Flanged Wheel Hub Assembly with ABS",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Wheel Hub Bearings",
    categorySlug: "wheel-hub-bearings",
    applicationGroup: "four-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiZRGI4XlGpjYNDenYbJl_YaQBpRiCpIAkhQPofiFnccrQaZr2LEEHU6FA70u2fDl2wyZNScjKbspdWiyZ2cVZEerD6QKpjgPHG0BaQjDrH8D9jjPRvvfra1CCgyV9RPeKp9dVcD4gjAcVOXCmyb5f9dGticcxN3yfQpDsemq1klmGFY11Uo05MxkRAMaDcDvZ94G8S11HA1rRLa61sfPNDBJ71Ap3l8YYFzRuvD8",
    partNumber: "RLX-HUB3-54100",
    dinIso: "IATF 16949 / JIS D 4411",
    tagline: "Precision bolt-on dual-flange hub unit with integrated ABS active sensor.",
    description: "Generation 3 hub unit incorporating two integrated mounting flanges: one bolting directly to the vehicle suspension knuckle, the other carrying the brake disc and wheel rim. Features an integrated active magnetic ABS tone encoder.",
    specs: {
      "Flange Diameter": "136 mm",
      "Bolt Circle (PCD)": "4 x 100 mm / 5 x 114.3 mm options",
      "Brake Pilot Diameter": "54.1 mm",
      "ABS Sensor": "Built-in 96-pole magnetic encoder ring",
      "Dynamic Load Rating": "52.0 kN",
      "Static Runout": "≤ 0.003 mm",
      "Bolt Studs": "Grade 10.9 high-tensile wheel studs included"
    },
    applications: [
      "Modern passenger cars, crossovers, and SUVs",
      "Front and rear driven/non-driven axle positions"
    ],
    compatibility: [
      "Hyundai Creta, Verna, i20 (Gen 3 Front/Rear Hub)",
      "Kia Seltos, Sonet",
      "Maruti Suzuki Baleno, Ciaz, Brezza",
      "Honda City, Civic"
    ],
    featured: true
  },

  // =========================================================================
  // ROLLNEX - 9. PILLOW BLOCK BEARINGS
  // =========================================================================
  {
    id: "rollnex-ucp-205-pillow-block",
    name: "ROLLNEX UCP 205 Heavy Duty Cast Iron Pillow Block Unit",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Pillow Block Bearings",
    categorySlug: "pillow-block-bearings",
    applicationGroup: "agriculture",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKigGfdJs_a3Mzo2EmhNNBYrZleXRlVVb27rpV6tstsHz7ps_X-9U8k7bgBo2K1688kCroGMOJOu_0_i-rmrBnpGZO8RpcfbbmLybdzJLHcmQbEfTm7GNgBemDs-G-_z_VCSF_yHUIsO2ZgBgm2CUlk22CCCvMRQ-YPcbcFAGvO4qAIbbz8OGMSZbV9-esAdr-VKEkBMsxTvDvvXu8-4uSdaEUptDwHPibUKpZ2oQ",
    partNumber: "RLX-UCP205",
    dinIso: "JIS B 1559 / ISO 113",
    tagline: "Rigid grey cast iron housing with spherical self-aligning insert bearing.",
    description: "Comprises a precision-bored UC 205 insert bearing with set-screw shaft locking and a high-strength P 205 cast iron two-bolt pedestal housing. Features re-lubrication brass grease nipple with relief channel and multi-lip contact rubber seals.",
    specs: {
      "Shaft Diameter": "25 mm",
      "Bolt Center Distance (J)": "105 mm",
      "Center Height (H)": "36.5 mm",
      "Total Length (L)": "140 mm",
      "Housing Material": "High-grade HT200 grey cast iron",
      "Insert Bearing": "UC 205 GCr15 with dual set screws",
      "Dynamic Load (Cr)": "14.0 kN",
      "Static Load (C0)": "7.85 kN",
      "Lubrication": "Brass grease fitting included"
    },
    applications: [
      "Agricultural conveyors and grain elevators",
      "Industrial packaging and sorting conveyors",
      "Flour and oil milling machinery",
      "Textile processing machinery"
    ],
    compatibility: [
      "Universal 25mm shaft applications",
      "Interchangeable with SKF, FYH, NTN, Asahi UCP 205"
    ],
    featured: true
  },
  {
    id: "rollnex-ucf-206-flange-unit",
    name: "ROLLNEX UCF 206 4-Bolt Square Flange Mounted Unit",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Pillow Block Bearings",
    categorySlug: "pillow-block-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFtc1fGTgT7_b5qadlWRinaBF3xjTnOVkrk_40CuDTyJTcFaefn3OcNZL8G4Ej57O2DHBpB_mu3s6ICasQdGLtF94Sp5UefMMzfn29l3044YjAWtys_ex2jgFyjMIfLff_dw4wdnmOFilfEU20nLhTnriya1O8oTHv_ohz_NWKSEyfNEkRjaXe45L9349vcOkt25JudfVAjifvwi2KS7Wq4o_4d8qiqVwEP0Hl6l0",
    partNumber: "RLX-UCF206",
    dinIso: "JIS B 1559 / ISO 113",
    tagline: "4-bolt flange unit for side-wall mounting on machines and conveyors.",
    description: "Square 4-bolt cast iron housing mounting directly to machine side plates and conveyor side channels. Self-aligning spherical insert bearing accommodates structural frame deflection.",
    specs: {
      "Shaft Diameter": "30 mm",
      "Bolt Hole Center (J)": "83 mm",
      "Total Flange Width (L)": "108 mm",
      "Total Thickness (T)": "40.2 mm",
      "Housing": "Heavy cast iron (HT200)",
      "Insert": "UC 206 (30mm bore)",
      "Dynamic Load (Cr)": "19.5 kN",
      "Static Load (C0)": "11.3 kN"
    },
    applications: [
      "Food processing and bottling plant line drives",
      "Centrifugal blowers and air handlers",
      "Rotary airlock valves and grain mixers"
    ],
    compatibility: [
      "Universal 30mm shafting 4-bolt mounts"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 10. AGRICULTURAL BEARINGS
  // =========================================================================
  {
    id: "rollnex-w208ppb5-agri-disc",
    name: "ROLLNEX W208PPB5 Square Bore Disc Harrow Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Agricultural Bearings",
    categorySlug: "agricultural-bearings",
    applicationGroup: "agriculture",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI87k8d_6eGBw-2d6AGk7j_DP2yoAExNp34JcQU1PjOjbq2_LAvfTl80cJaCVFyM6GlQRza27k7RWwtEoyRBMAMX5FypZTFM1YsEJpSUeACK-X9w0VOucMOOD_zmJgXUcp0ct3eXbR-A_rGCUeZue0W5U8oNv8TUsWF8xIXWhJ3xdVYEKcu20iHuoIBLIqa5vcb5DUE2x8uoDZDUI16OIM6C31rC-zckBoF_7qS30",
    partNumber: "RLX-W208PPB5",
    dinIso: "Agri Heavy-Duty Standard",
    tagline: "1-1/8 inch square bore bearing with triple-lip mud slinger seals.",
    description: "Designed specifically for harsh soil conditions, deep tillage, and abrasive sand slurries encountered during tractor disc harrowing. Triple-lip elastomer seals bonded to steel trash-guard slingers completely seal out soil moisture and pulverized field dust.",
    specs: {
      "Square Bore Dimension": "1-1/8 inch (28.8 mm) Square",
      "Outer Diameter (D)": "80 mm Spherical O.D.",
      "Inner Ring Width (Bi)": "36.5 mm",
      "Outer Ring Width (Be)": "18.0 mm",
      "Basic Dynamic Load (Cr)": "32.5 kN",
      "Basic Static Load (C0)": "19.8 kN",
      "Sealing Architecture": "R-Seal Triple-Lip Slinger Trash Guard",
      "Grease Fill": "Water-resistant calcium sulfonate complex"
    },
    applications: [
      "Tractor drawn disc harrows and plough gangs",
      "Seed drills and agricultural planters",
      "Rotary tillers and cultivator gangs"
    ],
    compatibility: [
      "Mahindra, Sonalika, John Deere, Swaraj tractor implements",
      "Universal 1-1/8\" square gang bolt axle fitments"
    ],
    featured: true
  },

  // =========================================================================
  // ROLLNEX - 11. AUTOMOTIVE BEARINGS (DEDICATED)
  // =========================================================================
  {
    id: "rollnex-6001-2rs-alternator",
    name: "ROLLNEX 6001-2RS High Speed Alternator Ball Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Automotive Bearings",
    categorySlug: "automotive-bearings",
    applicationGroup: "four-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSUBGcaoIJYvxPZz2XYui35KB_GdbBC7patnSBHOYvBxZe2ADyWZ5QJ0kvtZcEn-G-czxLjtAM8TYiPkyKkR4NRwtfaJgE64zvZ3PjS-M9Bsu9Fqjd7aSHrw32tePgI-amuCuJWkAOpfRoU4vFl8Zo08x7PPSPxRqbkMyHANf5xaEmUkGs-LnNTUoQ_bJ18vduuWE4poRNVODSN-4Oa7CZEVyr9qWaD7_qaCkUL5g",
    partNumber: "RLX-6001-2RS-HT",
    dinIso: "DIN 625-1 / IATF 16949",
    tagline: "High-RPM alternator slip ring bearing rated for continuous 18,000 RPM.",
    description: "Specially engineered for automobile alternators and belt-tensioner pulleys subject to intense engine bay heat and high rotational accelerations. Uses fluororubber (FKM) heat-resistant seals rated to 180°C continuous.",
    specs: {
      "Bore Diameter (d)": "12 mm",
      "Outer Diameter (D)": "28 mm",
      "Width (B)": "8 mm",
      "Limiting Speed": "18,000 RPM",
      "Seal Material": "High-temperature Fluororubber (FKM / Viton)",
      "Grease Type": "Ester-based synthetic with anti-oxidation additives",
      "Precision": "ABEC-5 / P5"
    },
    applications: [
      "Car and commercial vehicle alternators",
      "Idler pulleys and serpentine belt tensioners",
      "Electric power steering (EPS) motors"
    ],
    compatibility: [
      "Lucas-TVS, Bosch, Denso alternator assemblies",
      "Universal 12x28x8mm applications"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 12. INDUSTRIAL BEARINGS (DEDICATED)
  // =========================================================================
  {
    id: "rollnex-22220-heavy-crusher",
    name: "ROLLNEX 22220 CC/W33 Heavy Industrial Crusher Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Industrial Bearings",
    categorySlug: "industrial-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeSiL29C7oV6BRO1GddThGkXugYQITaO_MDiYtm5RxuPvsJq6vp407Hh30g-s-iOSSOIsZKrWfMpaGiLaGzicpBY3EZCgoBjyDcDb38UhunxnvxCJgR1KNUSL7LFSyL1cwxxtpo9extyULY2SYH6ZhZ1FIYPgad5UNLmkY8_2KuyyxngTBU5nAHA38EEoyHKK3KcD2qg39djDyJUzvUOU4EFc7jl4ONh6mpFA3hp0",
    partNumber: "RLX-22220-CC-W33",
    dinIso: "ISO 15 / DIN 635-2",
    tagline: "Extreme impact resistance for stone crushing and quarry processing lines.",
    description: "Features two stamped window-type steel cages and a flangeless inner ring with guide ring centered on the inner ring. Optimized for severe radial shock and vibrating forces in continuous aggregate crushing plants.",
    specs: {
      "Bore Diameter (d)": "100 mm",
      "Outer Diameter (D)": "180 mm",
      "Width (B)": "46 mm",
      "Basic Dynamic Load (Cr)": "435 kN",
      "Basic Static Load (C0)": "490 kN",
      "Limiting Speed (Grease)": "2,600 RPM",
      "Weight": "4.95 kg",
      "Lubrication": "W33 circumferential groove with three relubrication holes"
    },
    applications: [
      "Quarry jaw crushers, impactors, and vibrating screens",
      "Cement plant clinker conveyors",
      "Mining ball mills and beneficiation equipment"
    ],
    compatibility: [
      "Heavy industrial Plummer block housings SD 520 / SNL 520",
      "Universal 100mm straight shaft crusher journals"
    ],
    featured: false
  },

  // =========================================================================
  // ROLLNEX - 13. SPECIAL APPLICATION BEARINGS
  // =========================================================================
  {
    id: "rollnex-6204-ceramic-hybrid",
    name: "ROLLNEX 6204 Ceramic Hybrid High Speed Bearing",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Special Application Bearings",
    categorySlug: "special-application-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAlSjGWZefAPE4konquDLMez0Zs-I3x1dJuuChlSSibbVOA4fhI89JIBf0bje8IgnDI7SSe-sWL1yNnxdptxkTtInxc5_kKpDhsGcSgoJsi4qI6FhxKZyiGtXwDmbqhUjRBif4ZBbfoOKKZNdkm_SgUBS83cvrUBIeKLbdVsF8QysHtBwa0-kPXaERqA0UUm1xcz_9I4ByiGZOFY8wGuMl62c87z-ji1Mg6HI0r2A",
    partNumber: "RLX-6204-HC4",
    dinIso: "High Precision Hybrid Spec",
    tagline: "Silicon Nitride (Si3N4) ceramic balls with electrical insulation.",
    description: "Engineered with silicon nitride ceramic rolling elements running in precision steel raceways. Provides complete electrical current insulation against stray VFD currents, reduces centrifugal weight by 40%, and allows higher rotational speeds with minimal heat build-up.",
    specs: {
      "Bore Diameter (d)": "20 mm",
      "Outer Diameter (D)": "47 mm",
      "Width (B)": "14 mm",
      "Rolling Elements": "Silicon Nitride Ceramic Balls (Si3N4 Grade 5)",
      "Electrical Insulation": "Dielectric breakdown > 3,000 V DC",
      "Limiting Speed": "28,000 RPM",
      "Operating Temperature": "-40°C to +180°C",
      "Cage": "PEEK High-Performance Polymer"
    },
    applications: [
      "VFD-driven variable speed industrial motors",
      "High-speed CNC machine tool spindles",
      "Motors in electric vehicles (EV traction motors)",
      "Cryogenic and vacuum processing apparatus"
    ],
    compatibility: [
      "Standard 20x47x14mm electric motor frame seats"
    ],
    featured: false
  },

  // =========================================================================
  // =========================================================================
  // CLUTREX - 1. REGULAR MOTORCYCLE CLUTCH PLATES (COMMUTER 100cc-125cc)
  // =========================================================================
  {
    id: "clutrex-cd-100-splendor",
    aliasId: "clutrex-regular-motorcycle-clutch-plates",
    name: "CLUTREX Regular Motorcycle Friction Clutch Plates (Commuter 100cc–125cc Series)",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Regular Motorcycle Clutch Plates",
    categorySlug: "regular-motorcycle-clutch-plates",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida/ALJJyrDIAm4tiJdVhqagnJxYbPT-DNEa2zlH10UZxbiBeLSCYHVLlBEh01d8jQGPBkceIUZGWr9NUEfdHE0O-3sa3TKmCqeVSEU3vbwseNvtZU4K5Jwv1sgtZl53rowc8rdEGoAQSAKR-XPOFnaShQmGBpnAycYkLkiV6trhBwoOLq7chhl0ftuUFFScflRYT9_Z1AmKNMrN4ZOU-kTy18EIOgMPtu_QIxKBDggAnoCJCm_x",
    partNumber: "CTX-REG-100-SPL",
    dinIso: "JASO T903:2016 MA2 / JIS D4411",
    tagline: "Standard OEM-spec non-asbestos friction plate pack for regular daily commuter motorcycles (100cc–125cc).",
    description: "Specifically engineered for India's regular commuter motorcycle fleet. Features proprietary carbon-aramid and sintered organic cork formulation bonded to precision cold-stamped alloy steel backing plates. Segmented radial oil grooves ensure rapid thermal evacuation during stop-and-go city traffic, prevent clutch slippage on pillion loads, eliminate plate glazing, and extend service life beyond 40,000 km.",
    specs: {
      "Series Classification": "Regular Motorcycle (Commuter Series)",
      "Pack Quantity": "4 Pieces / Set",
      "Friction Material": "Carbon-Aramid Cork Composite (Non-Asbestos)",
      "Friction Coefficient (μ)": "0.42 - 0.46 Dynamic",
      "Thermal Fade Limit": "Up to 360°C continuous oil temp",
      "Outer Diameter": "119 mm",
      "Inner Tooth Diameter": "91 mm",
      "Core Thickness": "3.0 mm ± 0.05 mm",
      "Oil Standard": "JASO MA2 Wet Clutch Compatible",
      "Wear Rate": "< 0.08 mm per 10,000 km"
    },
    applications: [
      "100cc - 125cc regular daily commuter motorcycles",
      "High-mileage rural transport, delivery fleets, and urban transit"
    ],
    compatibility: [
      "Hero Splendor Plus, Splendor Pro, Splendor iSmart, Super Splendor 125",
      "Hero HF Deluxe, Dawn, CD 100, Passion Pro, Passion Plus",
      "Honda CB Shine 125, SP 125, Livo, CD 110 Dream",
      "Bajaj Platina 100 / 110, CT 100 / 110X, Discover 100 / 125",
      "TVS Star City Plus, Radeon, Sport 100"
    ],
    featured: true
  },
  // =========================================================================
  // CLUTREX - 2. SPORTBIKE CLUTCH PLATES (PERFORMANCE 150cc-400cc)
  // =========================================================================
  {
    id: "clutrex-cd-150-pulsar",
    aliasId: "clutrex-sportbike-clutch-plates",
    name: "CLUTREX Sportbike Performance Friction Clutch Plates (150cc–400cc Performance Series)",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Sportbike Clutch Plates",
    categorySlug: "sportbike-clutch-plates",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY1f647Y_6l6INuCGRt9RtEJsMbXU_RNFmMhDhxocszuD9bur5HhRLTHwcBwUM1n7zeqqhIJ9R3sYS1vbXICGcuXxHSUrU2YI0t8JNXjyPUqaUGKsVXdCgeP-ayceiQ67jAXiAKRtoX5HtHmYiqtecFESZ0ECq_uzlIDGC67B6EcMKTzx2_TIEiqVCddAUz0D0s8E_JXQP8PWPMxkt4X-WDOYTVBGfc9tsLGv6cIw",
    partNumber: "CTX-SPT-150-PUL",
    dinIso: "JASO MA2 Certified / ASTM D661 Racing Spec",
    tagline: "High-RPM carbon-kevlar multi-plate wet race friction assembly engineered for aggressive throttle acceleration and zero clutch slip.",
    description: "Engineered specifically for sportbikes, streetfighters, and performance motorcycles operating in high RPM bandwidths. Built with aerospace-grade carbon-kevlar fiber matrix bonded under extreme hydraulic press cycles. Deep waffle-patterned fluid groove architecture evacuates hot engine oil instantaneously upon clutch lever release, delivering instant progressive bite, maximum torque transfer (up to 420 N·m), and 380°C anti-fade performance even during aggressive track and spirited highway riding.",
    specs: {
      "Series Classification": "Sportbike & High-Performance Series",
      "Pack Quantity": "5 / 6 Pieces Performance Set",
      "Friction Formulation": "Spec-K Carbon-Kevlar Semi-Metallic Matrix",
      "Torque Capacity": "Up to 420 N·m dynamic peak torque",
      "Static Friction (μ)": "0.48 High-Bite",
      "Dynamic Friction (μ)": "0.44 Anti-Slip",
      "Plate Thickness": "3.2 mm ± 0.03 mm",
      "Thermal Limit": "380°C Anti-Fade Guarantee",
      "Max Engine Speed": "Rated up to 13,500 RPM",
      "Oil Rating": "Fully Synthetic 10W-40 / 15W-50 Racing Oil Compatible"
    },
    applications: [
      "150cc - 400cc sportbikes, naked streetfighters, and performance motorcycles",
      "Track-day racing, highway touring, and aggressive high-throttle riding"
    ],
    compatibility: [
      "Bajaj Pulsar 150, 180, 220F, NS200, RS200, Dominar 250 / 400",
      "TVS Apache RTR 160 4V, RTR 180, RTR 200 4V, RR 310",
      "Yamaha YZF-R15 V3 / V4, MT-15, FZ-S Version 3.0 / 4.0, FZ-25",
      "KTM Duke 200, Duke 250, Duke 390 / RC 200, RC 390",
      "Suzuki Gixxer 155 / SF 155, Gixxer 250 / SF 250",
      "Honda Hornet 2.0, CB300F, CB300R"
    ],
    featured: true
  },
  {
    id: "clutrex-cd-350-bullet",
    name: "CLUTREX CD-350 Heavy Cruiser Friction Discs",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Motorcycle Clutch Plates",
    categorySlug: "motorcycle-clutch-plates",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY1f647Y_6l6INuCGRt9RtEJsMbXU_RNFmMhDhxocszuD9bur5HhRLTHwcBwUM1n7zeqqhIJ9R3sYS1vbXICGcuXxHSUrU2YI0t8JNXjyPUqaUGKsVXdCgeP-ayceiQ67jAXiAKRtoX5HtHmYiqtecFESZ0ECq_uzlIDGC67B6EcMKTzx2_TIEiqVCddAUz0D0s8E_JXQP8PWPMxkt4X-WDOYTVBGfc9tsLGv6cIw",
    partNumber: "CTX-CD-350-BUL",
    dinIso: "JASO MA2 Certified",
    tagline: "High-inertia 7-plate friction assembly for 350cc–500cc cruisers.",
    description: "Engineered specifically for high-torque low-RPM cruiser engines. Thick multi-segmented sintered linings withstand heavy low-gear crawl without judder, clutch shudder, or transmission kickback.",
    specs: {
      "Pack Quantity": "7 Pieces / Set",
      "Material": "Heavy-Duty Sintered Carbon-Cork",
      "Plate Diameter": "138 mm",
      "Torque Rating": "480 N·m peak dynamic",
      "Anti-Glaze Treatment": "Thermal Pyrolysis Treated"
    },
    applications: [
      "High-displacement classic and modern touring motorcycles"
    ],
    compatibility: [
      "Royal Enfield Classic 350, Bullet 350 (UCE & J-Series)",
      "Royal Enfield Electra 350, Thunderbird 350",
      "Royal Enfield Meteor 350, Hunter 350"
    ],
    featured: false
  },

  // =========================================================================
  // CLUTREX - 2. TWO-WHEELER CLUTCH PLATES (STEEL SEPARATORS & KITS)
  // =========================================================================
  {
    id: "clutrex-sp-150-separator",
    name: "CLUTREX SP-150 Hardened Steel Separator Plates",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Two-Wheeler Clutch Plates",
    categorySlug: "two-wheeler-clutch-plates",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA28p9gY_4nETJJbQqup2YaO1BnkiEatH84qy_D4Pq6rchqBI43UPV3o7-6Iha8NZJXLcrJr8cERaoKXOHSuZvziCpaRZqrRJ7jlKv0LA75xe6B03ZHZVX3ChsUg9APeWYTk7VKzSoeOsMqko2P9B0o2dtVglpCblywSPnIqPrTKhKB31piBdibGJra7Kq_yoZch-iPzStBbmLnBxv8e2Gm0dorEcIGjdb7lqvmCXU",
    partNumber: "CTX-SP-150-PUL",
    dinIso: "DIN 1623 / ISO 9001",
    tagline: "Double-disc ground 62 HRC alloy steel plates with zero thermal warp.",
    description: "Manufactured from cold-rolled hardened alloy steel. Each plate undergoes double-disc grinding to achieve a planar flatness tolerance under ±0.008 mm. Features dimpled oil retention pockets for continuous boundary lubrication during stop-and-go commuting.",
    specs: {
      "Pack Quantity": "4 Pieces / Set",
      "Material": "Cold-Rolled Heat-Treated Alloy Steel",
      "Hardness": "60 - 64 HRC (Rockwell C)",
      "Planar Flatness": "< 0.008 mm Total Indicator Reading",
      "Surface Finish": "Ra 0.25 - 0.40 μm Double-Ground",
      "Deburring": "100% Vibro-Tumbled Tooth Profiles"
    },
    applications: [
      "Motorcycle clutch pack rebuilds (paired with CLUTREX friction discs)"
    ],
    compatibility: [
      "Bajaj Pulsar 150/180",
      "TVS Apache RTR 160/180",
      "Honda CB Shine, Unicorn 150",
      "Hero Karizma, Xtreme 160R"
    ],
    featured: true
  },
  {
    id: "clutrex-sp-100-splendor-separator",
    name: "CLUTREX SP-100 Precision Steel Separator Set",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Two-Wheeler Clutch Plates",
    categorySlug: "two-wheeler-clutch-plates",
    applicationGroup: "two-wheeler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA28p9gY_4nETJJbQqup2YaO1BnkiEatH84qy_D4Pq6rchqBI43UPV3o7-6Iha8NZJXLcrJr8cERaoKXOHSuZvziCpaRZqrRJ7jlKv0LA75xe6B03ZHZVX3ChsUg9APeWYTk7VKzSoeOsMqko2P9B0o2dtVglpCblywSPnIqPrTKhKB31piBdibGJra7Kq_yoZch-iPzStBbmLnBxv8e2Gm0dorEcIGjdb7lqvmCXU",
    partNumber: "CTX-SP-100-SPL",
    dinIso: "DIN 1623",
    tagline: "3-piece steel separator disc set for 100cc motorcycle clutch hubs.",
    description: "Hardened steel separator plates designed for smooth heat dissipation and non-stick disengagement in 100cc clutch hubs. Prevents clutch drag and difficult neutral-finding when engine is hot.",
    specs: {
      "Pack Quantity": "3 Pieces / Set",
      "Material": "Hardened Cold-Rolled Carbon Steel",
      "Hardness": "58 - 62 HRC",
      "Flatness": "≤ 0.01 mm",
      "Thickness": "1.5 mm ± 0.03 mm"
    },
    applications: [
      "100cc-110cc commuter motorcycle clutch rebuilds"
    ],
    compatibility: [
      "Hero Splendor, HF Deluxe, Passion",
      "Bajaj Platina, Discover 100",
      "TVS Star City, Sport"
    ],
    featured: false
  },

  // =========================================================================
  // CLUTREX - 3. SCOOTER CLUTCH PLATES (CENTRIFUGAL & CVT SHOES)
  // =========================================================================
  {
    id: "clutrex-ck-110-activa-variator",
    name: "CLUTREX CK-110 Centrifugal Scooter Clutch Shoe Set",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Scooter Clutch Plates",
    categorySlug: "scooter-clutch-plates",
    applicationGroup: "scooter",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6BnPXKeiPVhWg7ljJDF5QeQ3bGOBRkGhk60ABpvv-7tP-fjctYe836i8uAQMYwEc4OQdwMHVkYntT3UO8HXPF_8UBR7e2EPgTpdnMkl7a7CCg6Lk_5Hn4_LnFc3GcGXyN9eoQfRv3bbVP-EI50-K09uvLQ3szAebENiDFV1N4I6l67hcYe7s1bQX3NeETA6hLxACp-3WmKA-C8xEfdKaKC3LO1Ig4CMtZl0ZPfVk",
    partNumber: "CTX-CK-110-ACT",
    dinIso: "JIS D4411 / ISO 9001",
    tagline: "Centrifugal 3-shoe clutch assembly for automatic CVT scooters.",
    description: "Complete 3-shoe centrifugal clutch assembly cast from virgin ADC-12 alloy with bonded high-friction ceramic-organic friction pads. Delivers smooth vibration-free initial pickup at low RPM, eliminates belt shudder, and guarantees zero bell glazing under heavy city pillion loads.",
    specs: {
      "Assembly Type": "3-Shoe Centrifugal Variator Drive Shoe Set",
      "Clutch Bell Diameter": "107 mm Outer Drum Fit",
      "Engagement RPM": "2,400 ± 150 RPM (Smooth bite)",
      "Shoe Weight Tolerance": "± 0.2g Balanced Match per Shoe",
      "Pad Material": "High-Friction Ceramic-Organic Matrix",
      "Lining Thickness": "4.5 mm",
      "Damping Spring": "Shot-peened silicon-chrome progressive springs included",
      "Wear Life": "Rated for 30,000+ km in city duty"
    },
    applications: [
      "Automatic CVT gearless scooters (110cc)",
      "Commercial delivery scooter fleets (Swiggy, Zomato, Dunzo, courier)"
    ],
    compatibility: [
      "Honda Activa 3G, 4G, 5G, 6G, Activa 110 H-Smart",
      "Honda Dio 110, Navi, Aviator 110",
      "Hero Maestro Edge 110, Pleasure Plus"
    ],
    featured: true
  },
  {
    id: "clutrex-ck-125-jupiter-variator",
    name: "CLUTREX CK-125 Variator Centrifugal Clutch Shoe Assembly",
    brand: "CLUTREX",
    brandSlug: "clutrex",
    category: "Scooter Clutch Plates",
    categorySlug: "scooter-clutch-plates",
    applicationGroup: "scooter",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6BnPXKeiPVhWg7ljJDF5QeQ3bGOBRkGhk60ABpvv-7tP-fjctYe836i8uAQMYwEc4OQdwMHVkYntT3UO8HXPF_8UBR7e2EPgTpdnMkl7a7CCg6Lk_5Hn4_LnFc3GcGXyN9eoQfRv3bbVP-EI50-K09uvLQ3szAebENiDFV1N4I6l67hcYe7s1bQX3NeETA6hLxACp-3WmKA-C8xEfdKaKC3LO1Ig4CMtZl0ZPfVk",
    partNumber: "CTX-CK-125-JUP",
    dinIso: "JIS D4411 Certified",
    tagline: "Heavy-duty 125cc scooter clutch shoe kit with rapid torque bite.",
    description: "Reinforced 3-shoe centrifugal assembly engineered for higher torque 125cc scooter drivetrains. Provides immediate progressive bite without bell slippage on steep flyover climbs and rapid traffic starts.",
    specs: {
      "Assembly Type": "3-Shoe Centrifugal Kit with Heavy-Duty Springs",
      "Clutch Bell Diameter": "125 mm Drum Fit",
      "Engagement RPM": "2,600 ± 100 RPM",
      "Dynamic Balance": "< 0.5 g·mm ISO 1940",
      "Friction Formula": "High-Density Copper-Infused Organic",
      "Thermal Limit": "340°C Anti-Fade"
    },
    applications: [
      "125cc automatic scooters across all leading Indian platforms"
    ],
    compatibility: [
      "TVS Jupiter 110 / Jupiter 125",
      "TVS Ntorq 125 (Race Edition & Standard)",
      "Suzuki Access 125, Burgman Street 125",
      "Honda Activa 125, Grazia 125"
    ],
    featured: true
  },
  {
    id: "rollnex-special-size-custom",
    aliasId: "special-bearing",
    name: "ROLLNEX Special Size & Custom-Engineered Bearings",
    brand: "ROLLNEX",
    brandSlug: "rollnex",
    category: "Special Size Bearings",
    categorySlug: "special-size-bearings",
    applicationGroup: "industrial",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBD7HQvz-zLeIdxscPgMVQMc5YqeYTNMfSZmXrQ8WLnYUhZKadhZ6wgq7CCkSGZ-vSeK2qUofh8Xr-L4bYnT0RPlu79TiGBtkw3pgjwd810seqnbIBCGOeXsRtT_OhaQd2YQ-ZIdlaVourAsyRy5qb9FwD6Bz5BFJr_DiLoOnHPeikQg9sy64NxAsMtK7ir9zbQ_BSQHD7kVW64HbGGVOhtY17WEGPvDCveOe1nqcc",
    partNumber: "RLX-SPECIAL-CUSTOM",
    dinIso: "ISO / DIN / JIS Custom Tolerances",
    tagline: "Custom bore, non-standard OD & width, special clearance C2–C5, and tailored metallurgy.",
    description: "Engineered specifically for non-catalogued applications, specialized machinery, obsolete dimensions, and bespoke OEM equipment. Manufactured to your custom 2D/3D technical drawings or reversed from worn/new physical samples with micron precision at our Jalgaon MIDC plant.",
    specs: {
      "Bore Range (d)": "Ø 3 mm to Ø 450 mm Custom",
      "Outer Diameter (D)": "Non-standard custom dimensions",
      "Internal Clearance": "C2, Normal, C3, C4, C5 bespoke match",
      "Cage Metallurgy": "Machined Brass, Polyamide PA66, Pressed Steel",
      "Alloy Grade": "GCr15 / AISI 52100 / Stainless 440C (58–64 HRC)",
      "Quality Certification": "100% CMM Inspected · Mill Test Certificate"
    },
    applications: [
      "Custom industrial machinery & non-standard drive units",
      "OEM private-label automotive assemblies",
      "Agricultural equipment & high-temperature processing shafts",
      "Obsolete or imported machinery bearing replacements"
    ],
    compatibility: [
      "Manufactured to customer CAD drawing or physical sample",
      "Universal fitment for bespoke OEM shafts and housings"
    ],
    featured: true
  },

  // =========================================================================
  // PATIL & SON - 3. BRAKE AND CLUTCH LEVERS DIVISION (2W CONTROL SYSTEMS)
  // =========================================================================
  {
    id: "patil-forged-clutch-lever-assembly",
    name: "PATIL & SON Forged Two-Wheeler Clutch Lever Assembly",
    brand: "PATIL & SON",
    brandSlug: "patil-son",
    category: "Brake and Clutch Levers",
    categorySlug: "brake-and-clutch-levers",
    applicationGroup: "two-wheeler",
    image: "assets/images/brake-clutch-levers.png",
    partNumber: "PS-LV-CL100",
    dinIso: "IS 3175 / JIS D 4411 Control Standard",
    tagline: "High-tensile forged 6061-T6 alloy lever with brass pivot bushing for low-effort clutch actuation.",
    description: "Engineered from aerospace-grade forged aluminum alloy to resist bending and impact fracture. Features a precision CNC-reamed pivot bore fitted with an oil-impregnated sintered bronze bushing for smooth, play-free clutch pull and extended cable lifespan under arduous stop-and-go commuting.",
    specs: {
      "Material Grade": "Forged 6061-T6 Aluminum Alloy",
      "Surface Treatment": "Hard Anodized Matte Black / Shot-Peened",
      "Pivot Bushing": "Oil-Impregnated Sintered Bronze Bushing",
      "Tensile Strength": "≥ 310 MPa Yield Strength",
      "Cable Adjuster": "M8 Precision Threaded Quick-Adjuster Barrel",
      "Ergonomic Profile": "Comfort Contour 4-Finger Lever Reach",
      "Fatigue Life": "500,000 Actuation Cycles Tested"
    },
    applications: [
      "Motorcycle handlebar cable-operated clutch systems",
      "Standard and commercial commuter two-wheelers",
      "Fleet delivery motorcycle fleets"
    ],
    compatibility: [
      "Hero Splendor Plus, Passion Pro, HF Deluxe, Glamour",
      "Bajaj Platina, Pulsar 125/150, Discover series",
      "TVS Radeon, Star City Plus, Sport",
      "Honda Shine 125, SP 125, Livo"
    ],
    featured: true
  },
  {
    id: "patil-hydraulic-front-brake-lever",
    name: "PATIL & SON Die-Cast Front Brake Lever & Yoke Unit",
    brand: "PATIL & SON",
    brandSlug: "patil-son",
    category: "Brake and Clutch Levers",
    categorySlug: "brake-and-clutch-levers",
    applicationGroup: "two-wheeler",
    image: "assets/images/brake-clutch-levers.png",
    partNumber: "PS-LV-BR200",
    dinIso: "JIS D 4411 / ISO 6742 Hydraulic Spec",
    tagline: "Pressure die-cast master cylinder brake lever with controlled snap break point for rider safety.",
    description: "Designed for front disc brake master cylinder assemblies. Features an engineered stress-relief notch that allows the lever tip to break away during a fall while leaving adequate lever body for emergency braking. Micro-ground pushrod contact point ensures instantaneous hydraulic pressure delivery.",
    specs: {
      "Material Grade": "High-Pressure Die-Cast ADC-12 Aluminum",
      "Safety Feature": "Engineered Breakaway Snap-Off Notch",
      "Pushrod Contact": "Micro-Polished Radius for Linear Hydraulic Push",
      "Pivot Bolt Fit": "Precision Ground H7 Reamed Clearance",
      "Finish": "Electrostatic Powder Coat / Chemical Passivation",
      "Operating Temp": "-30°C to +120°C All-Weather Envelope"
    },
    applications: [
      "Hydraulic front disc brake master cylinder assemblies",
      "Motorcycles and high-capacity automatic scooters"
    ],
    compatibility: [
      "Bajaj Pulsar 150/180/220, Avenger 160/220",
      "TVS Apache RTR 160/180/200 4V",
      "Yamaha FZ-S, MT-15, R15 V3/V4",
      "Honda CB Unicorn 160, Hornet 2.0"
    ],
    featured: true
  }
];

// Helper functions for easy filtering and querying
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUCTS_DATA };
}
