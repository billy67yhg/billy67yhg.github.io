import pasarTaniThumb from "../assets/thumbnails/pasar-tani.svg";
import obsidianLoungeThumb from "../assets/thumbnails/obsidian-lounge.svg";
import keyboardCatalogThumb from "../assets/thumbnails/keyboard-catalog.svg";
import sector7Thumb from "../assets/thumbnails/sector-7.svg";
import homeServiceThumb from "../assets/thumbnails/home-service.svg";

/**
 * Portfolio Data Configuration
 * ----------------------------
 * All personal details, links, capabilities, and case studies live here.
 *
 * How to customize:
 * 1. CV Download: Place your PDF at `public/cv.pdf`, then set `personal.cvFile`
 *    to `"cv.pdf"` (no leading slash needed; Vite resolves `import.meta.env.BASE_URL`
 *    automatically for both root `/` and GitHub Pages subpath deployments).
 * 2. Socials & Project URLs: Populate `url`, `repoUrl`, or `liveUrl` with real
 *    links. Leave as `""` to auto-hide project link buttons or show a subtle
 *    placeholder toast on social/CV actions.
 * 3. Screenshots: Import custom PNG/WebP/SVG files from `src/assets/` and assign
 *    them to `thumbnail` and `gallery` entries. Multiple `gallery` items enable
 *    the multi-image switcher inside the project detail modal.
 */

export const PROJECT_CATEGORIES = [
  "All",
  "Software Dev",
  "Game & 3D",
  "UI/UX & Design",
];

export const portfolioData = {
  personal: {
    name: "Syibli Syahila Rhossan",
    handle: "@Blyy / Billlyy31",
    availability: "Available for Collaboration / Internship",
    headline: "Building Software, Interactive Worlds & Digital Interfaces.",
    subtitle:
      "Syibli Syahila Rhossan — Software Engineering student crafting Android & Web applications, Roblox 3D experiences, and modern UI/UX.",
    email: "billylly67@gmail.com",
    // Set to "cv.pdf" after placing your file at `public/cv.pdf`
    cvFile: "",
    copyrightYear: "2026",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/billy67yhg",
    },
    // Share link can later be swapped with canonical https://www.roblox.com/users/<ID>/profile URL
    {
      id: "roblox",
      label: "Roblox",
      url: "https://www.roblox.com/share?code=f9c3a21d1370ba4c8e719340db5d0c13&type=Profile&source=ProfileShare&stamp=1798295184686",
    },
  ],

  navLinks: [
    { id: "work", label: "Work", href: "#work" },
    { id: "capabilities", label: "Capabilities", href: "#capabilities" },
    { id: "about", label: "About", href: "#about" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  categories: PROJECT_CATEGORIES,

  projects: [
    {
      id: "pasar-tani-bengkalis",
      index: "01",
      categoryLabel: "B2B MARKETPLACE",
      category: "Software Dev",
      title: "Pasar Tani Bengkalis",
      summary:
        "Agricultural B2B Android marketplace platform connecting local farmers with buyers.",
      tags: ["Kotlin", "Firebase", "System Analysis"],
      thumbnail: pasarTaniThumb,
      gallery: [
        {
          src: pasarTaniThumb,
          alt: "Pasar Tani Bengkalis mobile marketplace interface wireframe",
        },
      ],
      overview:
        "A collaborative Android marketplace designed to streamline wholesale agricultural trading in Bengkalis by giving local farmers and B2B buyers structured commodity listings, transparent pricing tiers, and direct order workflows.",
      role: "System Analyst & Frontend Programmer (Team Project)",
      features: [
        "Structured system requirements analysis, user flows, and data modeling across farmer and buyer roles",
        "Android marketplace interface built in Kotlin with modular catalog browsing and order views",
        "Real-time product listings, authentication, and order state synchronization backed by Firebase",
      ],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "obsidian-lounge",
      index: "02",
      categoryLabel: "ROBLOX & 3D INTERACTIVE",
      category: "Game & 3D",
      title: "Obsidian Lounge",
      summary:
        "Audio-reactive Roblox club & stage experience with Luau scripting, DataStore persistence, and Blender 3D assets.",
      tags: ["Luau", "Roblox Studio", "Blender 3D", "DataStore"],
      thumbnail: obsidianLoungeThumb,
      gallery: [
        {
          src: obsidianLoungeThumb,
          alt: "Obsidian Lounge isometric stage, lighting beams, and audio waveform preview",
        },
      ],
      overview:
        "An interactive social venue and stage experience on Roblox engineered around synchronized lighting rigs, audio-reactive visualizers, and persistent player customization.",
      role: "Lead Scripter, 3D Environment & Systems Developer",
      features: [
        "Client-server Luau systems driving audio-reactive stage lighting beams and equalizer displays",
        "Custom 3D stage architecture, console props, and acoustic fixtures modeled in Blender",
        "DataStore persistence layer saving player preferences, progression, and session state reliably",
      ],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "keyboard-catalog",
      index: "03",
      categoryLabel: "WEB APPLICATION",
      category: "Software Dev",
      title: "Keyboard Catalog",
      summary:
        "Full-stack web inventory CRUD & catalog management system.",
      tags: ["Laravel", "MySQL", "Blade"],
      thumbnail: keyboardCatalogThumb,
      gallery: [
        {
          src: keyboardCatalogThumb,
          alt: "Keyboard Catalog web dashboard and mechanical switch inventory wireframe",
        },
      ],
      overview:
        "A full-stack inventory and product catalog web application built to organize mechanical keyboards, switch specifications, stock status, and structured CRUD operations through a clean administrative interface.",
      role: "Full-Stack Web Developer",
      features: [
        "Complete Create, Read, Update, and Delete workflows powered by Laravel MVC controllers and Blade views",
        "Relational MySQL schema tracking keyboard layouts, switch specs, and stock availability",
        "Searchable catalog views with structured form validation and responsive management tables",
      ],
      repoUrl: "",
      liveUrl: "",
      editableNote:
        "Editable project entry — update description, screenshots, and links in portfolioData.js.",
    },
    {
      id: "sector-7",
      index: "04",
      categoryLabel: "ROBLOX & 3D INTERACTIVE",
      category: "Game & 3D",
      title: "Sector 7",
      summary:
        "Minimalist street-alley Roblox interactive world & Blender 3D modeling showcase.",
      tags: ["Luau", "Roblox Studio", "Blender 3D"],
      thumbnail: sector7Thumb,
      gallery: [
        {
          src: sector7Thumb,
          alt: "Sector 7 one-point perspective street-alley architectural wireframe",
        },
      ],
      overview:
        "An atmospheric urban alley showcase inside Roblox Studio focused on clean architectural silhouettes, moody lighting contrast, and modular 3D environment composition.",
      role: "3D Modeler & Luau Developer",
      features: [
        "Modular street-alley facades, signage blocks, and environmental props crafted in Blender 3D",
        "Atmospheric lighting pass and spatial framing tuned inside Roblox Studio for visual clarity",
        "Lightweight Luau interaction scripts supporting world ambiance and exploration triggers",
      ],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "home-service-bengkalis",
      index: "05",
      categoryLabel: "UI/UX CASE STUDY",
      category: "UI/UX & Design",
      title: "Home Service Bengkalis",
      summary:
        "Mobile UI/UX design case study, visual branding, and interactive interface mockup.",
      tags: ["UI/UX", "Prototyping", "Mockup"],
      thumbnail: homeServiceThumb,
      gallery: [
        {
          src: homeServiceThumb,
          alt: "Home Service Bengkalis mobile booking UI and flow mockup",
        },
      ],
      overview:
        "A mobile product design case study exploring how local household maintenance services in Bengkalis can be discovered, scheduled, and tracked through a calm, structured booking flow.",
      role: "UI/UX Designer & Visual Prototyper",
      features: [
        "End-to-end mobile booking user flow from service discovery and slot scheduling to status tracking",
        "Consistent visual branding, typography hierarchy, and reusable modular service card components",
        "Interactive high-contrast interface mockups designed for clarity and low-friction mobile navigation",
      ],
      repoUrl: "",
      liveUrl: "",
      editableNote:
        "Editable case study entry — update screens, brand notes, and links in portfolioData.js.",
    },
  ],

  capabilities: [
    {
      index: "01.",
      title: "Engineering",
      description:
        "Building structured Android and full-stack web applications with clean data flow, system analysis, and maintainable code.",
      items: ["Kotlin", "Laravel", "Firebase", "MySQL", "JavaScript/Web", "Git"],
    },
    {
      index: "02.",
      title: "Game & 3D",
      description:
        "Scripting interactive gameplay systems, persistent player state, and custom 3D environments for immersive Roblox experiences.",
      items: ["Roblox Studio", "Luau", "DataStore", "Blender 3D"],
    },
    {
      index: "03.",
      title: "Design & Tooling",
      description:
        "Translating product ideas into clear wireframes, interactive prototypes, and high-craft monochrome digital interfaces.",
      items: ["UI/UX Design", "Wireframing", "Prototyping", "Visual Design"],
    },
  ],

  about: {
    heading: "About & Education",
    paragraphs: [
      "I am Syibli Syahila Rhossan, a D4 Software Engineering (Rekayasa Perangkat Lunak) student focused on bridging structured software architecture with tactile, modern digital interfaces.",
      "Across academic and independent builds, I work across Android development, full-stack web applications, and UI/UX prototyping—translating real user workflows into clean, reliable systems.",
      "Under my creative alias @Blyy / Billlyy31, I also design and script interactive 3D worlds in Roblox Studio using Luau and Blender 3D, exploring audio-reactive stages, atmospheric environments, and persistent gameplay mechanics.",
    ],
    details: [
      {
        label: "Program",
        value: "D4 Software Engineering (Rekayasa Perangkat Lunak)",
      },
      {
        label: "Focus",
        value: "Android, Full-Stack Web, Roblox 3D & UI/UX",
      },
      {
        label: "Creative Alias",
        value: "@Blyy / Billlyy31",
      },
      {
        label: "Status",
        value: "Open to Collaboration & Internships",
      },
    ],
  },
};

export default portfolioData;
