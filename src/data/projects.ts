export type Project = {
  slug: "clientra" | "formdrop" | "leados" | "notiworld" | "dummypet" | "xome" | "ringline" | "vloid" | "voxium" | "mailnest" | "docubase" | "autoformfiller" | "glimmerui" | "dsskincarehub" | "caringhands" | "pawhaven";
  title: string;
  kind: string;
  blurb: string;
  tags: string[];
  domain: string;
  href: string;
  image: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "clientra",
    title: "Clientra",
    kind: "Engineering studio",
    blurb:
      "Software for teams that mean business. One senior team designs, builds and runs production software, from our own products to custom systems for businesses that need more than a template.",
    tags: ["Custom software", "AI & automation", "Payments"],
    domain: "clientra.tech",
    href: "https://clientra.tech/",
    image: "/projects/clientra-v2.png",
  },
  {
    slug: "formdrop",
    title: "FormDrop",
    kind: "Form backend",
    blurb:
      "Form submissions, without the backend. Point any HTML form at a FormDrop URL: spam gets set aside, you get an email, your server gets a signed webhook and your team gets the lead.",
    tags: ["Webhooks", "Spam filtering", "AI triage"],
    domain: "formdrop.clientra.tech",
    href: "https://formdrop.clientra.tech/",
    image: "/projects/formdrop-live.png",
  },
  {
    slug: "leados",
    title: "leadOS",
    kind: "Sales CRM",
    blurb:
      "The simple CRM for small businesses. Import your contact list, work it with tap-to-call and WhatsApp, then send Cedi invoices with MoMo payment. Paid deals move to Won on their own.",
    tags: ["CRM", "WhatsApp dialer", "MoMo invoices"],
    domain: "leados.clientra.tech",
    href: "https://leados.clientra.tech/",
    image: "/projects/leados-v2.png",
  },
  {
    slug: "notiworld",
    title: "Notiworld",
    kind: "Notifications API",
    blurb:
      "Reach your users after they close the tab. One API call puts your web app's notifications on their desktop and phone, with buttons they can answer. No email server, no SMS bills.",
    tags: ["API", "Actionable alerts", "Desktop & phone"],
    domain: "notiworld.clientra.tech",
    href: "https://notiworld.clientra.tech/",
    image: "/projects/notiworld-v2.png",
  },
  {
    slug: "dummypet",
    title: "DummyPet",
    kind: "macOS app",
    blurb:
      "A very good dog that lives on your Mac. It naps on your Dock, chases the ball you throw, and gets bored if you ignore it. Seven breeds, eight tricks, free to download.",
    tags: ["macOS", "Desktop pet", "Free"],
    domain: "dummypet.clientra.tech",
    href: "https://dummypet.clientra.tech/",
    image: "/projects/dummypet.png",
  },
  {
    slug: "xome",
    title: "XOME",
    kind: "Creator marketplace",
    blurb:
      "Where Ghana's brands and creators connect. Brands find creators by niche, platform and audience; creators get found and paid for what they already post, with the money held safe until the work is approved.",
    tags: ["Creator search", "Escrow", "MoMo payouts"],
    domain: "xome.clientra.tech",
    href: "https://xome.clientra.tech/",
    image: "/projects/xome-v3.png",
  },
  {
    slug: "ringline",
    title: "Ringline",
    kind: "Live outreach",
    blurb:
      "Talk to customers while they're still on your site. See who's live on your product and what they're doing, then ring them in the browser. One tap to accept, nothing to install, never recorded.",
    tags: ["Live users", "In-browser calls", "Voice only"],
    domain: "ringline.clientra.tech",
    href: "https://ringline.clientra.tech/",
    image: "/projects/ringline-v2.png",
  },
  {
    slug: "vloid",
    title: "Vloid",
    kind: "AI voice outreach",
    blurb:
      "Stop paying people to dial down a spreadsheet. Vloid's AI voice agents call your customer list, ask what you need to know and hand back answers you can filter. In early access.",
    tags: ["Voice agents", "Campaign briefs", "Early access"],
    domain: "vloid.clientra.tech",
    href: "https://vloid.clientra.tech/",
    image: "/projects/vloid-v2.png",
  },
  {
    slug: "voxium",
    title: "Voxium",
    kind: "Architecture guardrails",
    blurb:
      "Agents write the code. Your architecture stays. Define it once and Voxium hands it to Claude Code, Cursor and Codex through AGENTS.md and an MCP server, checks every pull request against it and makes changing the rules an approved act.",
    tags: ["Coding agents", "MCP server", "PR checks"],
    domain: "voxium.clientra.tech",
    href: "https://voxium.clientra.tech/",
    image: "/projects/voxium.png",
  },
  {
    slug: "mailnest",
    title: "Mailnest",
    kind: "Open-source dev tool",
    blurb:
      "Send the email, see it instantly. A local SMTP server with a live inbox: run npx mailnest, point your app at localhost:1025 and every message lands in front of you, checked for what breaks in real inboxes.",
    tags: ["Open source", "SMTP", "Email checks"],
    domain: "cnaallotey.github.io/mailnest",
    href: "https://cnaallotey.github.io/mailnest/",
    image: "/projects/mailnest.png",
  },
  {
    slug: "docubase",
    title: "Docubase",
    kind: "Docs platform",
    blurb:
      "Markdown in, a docs site out. One command turns a folder of Markdown into fast, searchable docs that people and coding agents can read, with Ask AI on your own key, an MCP server and drift checks in CI. Open source, MIT licensed.",
    tags: ["Open source", "MCP server", "Offline search"],
    domain: "docubase.clientra.tech",
    href: "https://docubase.clientra.tech/",
    image: "/projects/docubase.png",
  },
  {
    slug: "autoformfiller",
    title: "auto-form-filler",
    kind: "Open-source library",
    blurb:
      "Fill any form from its link. Put values in a URL's query string and the matching fields are filled in when the page opens, for signup links, campaign links and UTM values that survive the visit. No dependencies, under 7 kB.",
    tags: ["npm package", "Zero dependencies", "TypeScript"],
    domain: "cnaallotey.github.io/auto-form-filler",
    href: "https://cnaallotey.github.io/auto-form-filler/",
    image: "/projects/auto-form-filler.png",
  },
  {
    slug: "glimmerui",
    title: "Glimmer UI",
    kind: "Open-source UI library",
    blurb:
      "Thirty shader effects you drop into a page. Backgrounds, image effects and tilting cards as ordinary components for React, Vue and Nuxt, all sharing one WebGL context, with CSS fallbacks and reduced motion built in.",
    tags: ["WebGL", "React, Vue & Nuxt", "npm package"],
    domain: "cnaallotey.github.io/glimmerui",
    href: "https://cnaallotey.github.io/glimmerui/",
    image: "/projects/glimmerui.png",
  },
  {
    slug: "dsskincarehub",
    title: "DS Skin Care Hub",
    kind: "Client storefront",
    blurb:
      "A storefront for proper skincare in Ghana. Shoppers browse the full catalogue, get one-on-one advice on WhatsApp and pay with Mobile Money, with same-day dispatch in Accra.",
    tags: ["E-commerce", "WhatsApp orders", "MoMo"],
    domain: "dsskincarehub.clientra.tech",
    href: "https://dsskincarehub.clientra.tech/",
    image: "/projects/dsskincarehub.png",
  },
  {
    slug: "caringhands",
    title: "Caring Hands",
    kind: "Client website",
    blurb:
      "Home and hospital nursing across Ghana, easy to ask for. Families browse nine care services, choose a shift and request a nurse online, on WhatsApp or by phone, at any hour.",
    tags: ["Healthcare", "Nurse requests", "WhatsApp"],
    domain: "caringhandshomenursing.org",
    href: "https://caringhandshomenursing.org/",
    image: "/projects/caringhands.png",
  },
  {
    slug: "pawhaven",
    title: "PawHaven",
    kind: "Landing page concept",
    blurb:
      "Modern vet care, in motion. A highly animated landing page for a fictional clinic with five locations in Germany, in German and English, kept smooth by animating only transform and opacity.",
    tags: ["Concept", "Motion", "German & English"],
    domain: "pawhaven-amber.vercel.app",
    href: "https://pawhaven-amber.vercel.app/en/",
    image: "/projects/pawhaven.png",
  },
];
