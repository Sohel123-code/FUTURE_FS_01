export const SITE_URL = "https://www.eshaq.me";
export const SITE_NAME = "Md Khaja Eshaq";
export const PROFILE_IMAGE = `${SITE_URL}/md-khaja-eshaq.webp`;

// Shared by the HTML build and client navigation.
export const SEO_PAGES = {
  "/": {
    title: "Md Khaja Eshaq | AI/ML & Full Stack Developer Portfolio",
    description:
      "Meet Md Khaja Eshaq, a Computer Science student and aspiring AI/ML engineer in Visakhapatnam. Explore his projects, skills, certificates and resume.",
    type: "ProfilePage",
  },
  "/about": {
    title: "About Md Khaja Eshaq | Education & Skills",
    description:
      "Get to know Md Khaja Eshaq: his Computer Science education, Python and React skills, AI/ML interests, achievements and journey as a developer.",
    type: "ProfilePage",
  },
  "/projects": {
    title: "Projects by Md Khaja Eshaq | AI, ML & Web Development",
    description:
      "Explore projects by Md Khaja Eshaq, including Ecosphere, Cleanslate and Cosmo Explorer, plus AI/ML applications, hackathon builds and web experiments.",
    type: "CollectionPage",
  },
  "/certificates": {
    title: "Md Khaja Eshaq | Certificates & Achievements",
    description:
      "Explore Md Khaja Eshaq's course certificates, internship credentials, hackathon participation and coding achievements, with documents to view and download.",
    type: "CollectionPage",
  },
  "/connect": {
    title: "Connect with Md Khaja Eshaq | Profiles & Resume",
    description:
      "Find Md Khaja Eshaq on LinkedIn, GitHub, LeetCode, HackerRank and CodeChef. View his coding profiles and download his resume.",
    type: "CollectionPage",
  },
  "/contact": {
    title: "Contact Md Khaja Eshaq | Projects & Collaboration",
    description:
      "Contact Md Khaja Eshaq in Visakhapatnam to discuss AI/ML projects, web development, collaboration or an interesting idea. Find his email and contact details.",
    type: "ContactPage",
  },
};

export function getPageSeo(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = Object.hasOwn(SEO_PAGES, path) ? SEO_PAGES[path] : null;
  return {
    ...(page || {
      title: "Page not found | Md Khaja Eshaq",
      description:
        "This page is unavailable. Explore Md Khaja Eshaq's portfolio, projects and contact details.",
    }),
    path,
    url: `${SITE_URL}${path}`,
    canonical: page ? `${SITE_URL}${path}` : null,
    robots: page ? "index, follow, max-image-preview:large" : "noindex, follow",
  };
}

export function getStructuredData(pathname) {
  const page = getPageSeo(pathname);
  if (!page.canonical) return null;
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: PROFILE_IMAGE,
    description:
      "Computer Science and Engineering student in Visakhapatnam, aspiring AI/ML engineer and full stack developer.",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Python",
      "React",
      "Full Stack Development",
    ],
    sameAs: [
      "https://github.com/Sohel123-code",
      "https://www.linkedin.com/in/md-khaja-eshaq-8862b532a",
      "https://leetcode.com/u/mdsohel786/",
      "https://www.hackerrank.com/profile/mdsohel46940",
      "https://www.codechef.com/users/mdsohel123",
    ],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: "Md Khaja Eshaq Portfolio",
        url: `${SITE_URL}/`,
        publisher: { "@id": person["@id"] },
      },
      {
        "@type": page.type,
        "@id": `${page.url}#webpage`,
        url: page.url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": person["@id"] },
        ...(page.type === "ProfilePage"
          ? { mainEntity: { "@id": person["@id"] } }
          : {}),
        inLanguage: "en",
      },
    ],
  };
}

export function getMetaTags(pathname) {
  const page = getPageSeo(pathname);
  return [
    ["name", "description", page.description],
    ["name", "author", SITE_NAME],
    ["name", "robots", page.robots],
    ["property", "og:type", "website"],
    ["property", "og:url", page.url],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["property", "og:site_name", SITE_NAME],
    ["property", "og:locale", "en_IN"],
    ["property", "og:image", PROFILE_IMAGE],
    ["property", "og:image:type", "image/webp"],
    ["property", "og:image:width", "960"],
    ["property", "og:image:height", "1440"],
    ["property", "og:image:alt", "Md Khaja Eshaq smiling in a blue suit"],
    ["name", "twitter:card", "summary"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
    ["name", "twitter:image", PROFILE_IMAGE],
    ["name", "twitter:image:alt", "Md Khaja Eshaq smiling in a blue suit"],
  ];
}

export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
}

export function renderSeoHead(pathname) {
  const page = getPageSeo(pathname);
  const structuredData = getStructuredData(pathname);
  return [
    `<title>${escapeHtml(page.title)}</title>`,
    ...getMetaTags(pathname).map(
      ([attribute, key, content]) =>
        `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`,
    ),
    ...(page.canonical
      ? [`<link rel="canonical" href="${escapeHtml(page.canonical)}" />`]
      : []),
    ...(structuredData
      ? [
          `<script id="portfolio-schema" type="application/ld+json">${serializeStructuredData(structuredData)}</script>`,
        ]
      : []),
  ].join("\n    ");
}
