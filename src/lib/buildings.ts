export const buildingTypes = [
  {
    slug: "residential",
    title: "Residential",
    shortTitle: "A home of your own",
    image: "residential",
    alt: "Earth-built teachers’ housing in Gando, Burkina Faso, with curved roofs and shaded entrances",
    photo: {
      title: "Teachers’ housing, Gando — Francis Kéré",
      author: "GandoIT",
      source:
        "https://commons.wikimedia.org/wiki/File:Kere_teachers_accommodation.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    summary: "Private homes and villas, designed around your life.",
    headline: "Your home. Your way of living.",
    introduction:
      "A place to put down roots. We bring rammed-earth construction, architecture, energy, water and the finishing details together around your family and your land.",
    features: [
      [
        "Designed around you",
        "Courtyards, shaded living spaces and a layout shaped by how your family lives.",
      ],
      [
        "Comfort, built in",
        "Engineered rammed-earth walls with natural texture and thermal mass.",
      ],
      [
        "A complete environment",
        "Solar power, borehole water, biodigester sanitation, interiors and landscaping from one team.",
      ],
      [
        "Clarity from a distance",
        "Coordinated stages, milestone payments and regular progress updates for clients building from abroad.",
      ],
    ],
  },
  {
    slug: "commercial",
    title: "Commercial & institutional",
    shortTitle: "Space with a purpose",
    image: "commercial",
    alt: "Gando Primary School in Burkina Faso, with earth-brick walls beneath a raised metal roof",
    photo: {
      title: "Primary School, Gando — Francis Kéré",
      author: "Schulbausteine",
      source:
        "https://commons.wikimedia.org/wiki/File:Primary_School_Gando.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
    summary: "Schools, workplaces and places that bring people together.",
    headline: "Purposeful spaces. Lasting impact.",
    introduction:
      "From a school to a workplace, hospitality venue or wellness retreat, the building has a job to do. We connect architecture and engineering with the systems that keep it working.",
    features: [
      [
        "A clear purpose",
        "Spaces planned around the people who use them and the work they make possible.",
      ],
      [
        "Comfort at scale",
        "Shading, spatial planning and the thermal mass of earth considered together.",
      ],
      [
        "Connected systems",
        "Energy, water and sanitation coordinated with the design of the building.",
      ],
      [
        "One accountable team",
        "Design, engineering, construction and finishes coordinated under one contract.",
      ],
    ],
  },
  {
    slug: "developments",
    title: "Developments",
    shortTitle: "A whole neighbourhood",
    image: "development",
    alt: "Homes and planted pedestrian spaces in the Vauban neighbourhood of Freiburg, Germany",
    photo: {
      title: "Vauban housing courts, Freiburg",
      author: "Payton Chung",
      source:
        "https://commons.wikimedia.org/wiki/File:Vauban_housing_courts.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    },
    summary: "Connected homes, shared infrastructure and greener communities.",
    headline: "Homes belong to neighbourhoods.",
    introduction:
      "A development is more than a collection of buildings. IRES brings master planning, housing and shared infrastructure into one coordinated plan for a place people can call home.",
    features: [
      [
        "A joined-up master plan",
        "Homes, streets, landscaped spaces and shared amenities considered as a whole.",
      ],
      [
        "A consistent approach",
        "An engineered rammed-earth building system across a coherent neighbourhood.",
      ],
      [
        "Infrastructure from the start",
        "Solar, water and sanitation planned alongside homes and public spaces.",
      ],
      [
        "Coordinated delivery",
        "One team connecting planning, construction, finishing and project stages.",
      ],
    ],
  },
] as const;

export type BuildingType = (typeof buildingTypes)[number];
