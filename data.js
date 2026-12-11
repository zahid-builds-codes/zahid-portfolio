/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   You don't need to touch index.html or main.js to add projects,
   change contact details or update the timeline.
   ===================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------
     CONTACT DETAILS
     Leave a value as "" to show it as "coming soon".
     email:    "you@example.com"
     linkedin: "https://www.linkedin.com/in/your-profile"
     whatsapp: "923001234567"   (country code + number, digits only)
     --------------------------------------------------------------- */
  contact: {
    email: "shiekhzahid854@gmail.com",
    linkedin: "https://www.linkedin.com/in/zahid-sharif-851443250",
    whatsapp: "923447722029", // 0344-7722029 in international format (92 = Pakistan)
    whatsappMessage: "Hi Zahid, I came across your portfolio and would like to connect.",
    github: "",
  },

  /* ---------------------------------------------------------------
     EXPERTISE  — level: 1 = Fundamentals, 2 = Practising, 3 = Applied
     --------------------------------------------------------------- */
  expertise: [
    {
      title: "Meta Ads & Media Buying",
      icon: "target",
      level: 2,
      blurb: "Planning Facebook & Instagram campaigns around the right objective, audience and creative.",
      points: ["Ads Manager & campaign structure", "Sales objectives & funnel stages", "Custom, interest & retargeting audiences", "CTR · CPC · CPM · CPA · ROAS fundamentals"],
    },
    {
      title: "E-commerce Operations",
      icon: "box",
      level: 2,
      blurb: "Understanding what happens after the click: orders, delivery and the COD reality in Pakistan.",
      points: ["Order management", "COD business model", "Returns & RTO challenges", "Customer journey"],
    },
    {
      title: "Shopify",
      icon: "bag",
      level: 2,
      blurb: "Working inside Shopify to manage products, collections and the store experience.",
      points: ["Store management basics", "Product listing concepts", "Store structure & navigation", "Conversion-minded layouts"],
    },
    {
      title: "TikTok Advertising",
      icon: "play",
      level: 1,
      blurb: "Short-form video thinking and the fundamentals of TikTok Ads for product marketing.",
      points: ["TikTok Ads fundamentals", "Short-form video hooks", "Content strategy", "TikTok's role in product discovery"],
    },
    {
      title: "Digital Marketing Strategy",
      icon: "compass",
      level: 2,
      blurb: "Connecting positioning, message and channel into one coherent plan.",
      points: ["Marketing fundamentals", "Brand positioning", "Content & social strategy", "Advertising strategy"],
    },
    {
      title: "Audience Research",
      icon: "users",
      level: 2,
      blurb: "Finding who the customer really is, what they want and what stops them buying.",
      points: ["Customer psychology", "Personas & pain points", "Interest mapping", "Message–market fit"],
    },
    {
      title: "Competitor Analysis",
      icon: "radar",
      level: 2,
      blurb: "Studying competitors' offers, creatives and positioning to find gaps worth owning.",
      points: ["Ad Library research", "Offer & pricing comparison", "Creative pattern spotting", "Positioning gaps"],
    },
    {
      title: "Marketing Fundamentals",
      icon: "layers",
      level: 3,
      blurb: "The base everything else stands on: communication, persuasion and clear thinking.",
      points: ["Marketing communication", "Copywriting basics", "Personal branding", "Canva · Make.com basics · AI workflows"],
    },
  ],

  /* ---------------------------------------------------------------
     SERVICES
     --------------------------------------------------------------- */
  services: [
    { title: "Meta Ads Campaign Planning", desc: "Campaign structure, objective selection, audience plans and creative briefs prepared before a single rupee is spent.", tags: ["Structure", "Audiences", "Creative briefs"] },
    { title: "Facebook & Instagram Advertising Support", desc: "Hands-on support setting up and organising campaigns, ad sets and ads, and reading the core metrics with you.", tags: ["Setup", "Organisation", "Metric reviews"] },
    { title: "E-commerce Operations Support", desc: "Help with order flow, COD confirmation processes and keeping an eye on returns and RTO.", tags: ["Orders", "COD", "RTO awareness"] },
    { title: "Shopify Store Assistance", desc: "Product uploads, collection organisation, listing improvements and general store housekeeping.", tags: ["Products", "Collections", "Listings"] },
    { title: "Product & Competitor Research", desc: "Structured research on products, competitors, their offers and their ads, delivered as a clear, usable document.", tags: ["Products", "Ad Library", "Reports"] },
    { title: "TikTok Advertising Support", desc: "Short-form content ideas, hook concepts and basic TikTok Ads setup support.", tags: ["Hooks", "Content ideas", "Ads basics"] },
    { title: "Digital Marketing Strategy Support", desc: "Turning your goals into a simple, realistic marketing plan with channels, messages and next steps.", tags: ["Planning", "Positioning", "Roadmap"] },
  ],

  /* ---------------------------------------------------------------
     PROJECTS + CASE STUDIES
     status: "Concept Project" or "Practice Project" (or "Client Project" later)
     image:  optional path to a screenshot, e.g. "images/mooroo.jpg"
     --------------------------------------------------------------- */
  projects: [
    {
      id: "meta-campaign",
      title: "Meta Ads Campaign Planning",
      category: "Meta Ads",
      status: "Concept Project",
      summary: "A full-funnel Facebook & Instagram campaign plan for a Pakistani fashion brand: structure, audiences and creative angles.",
      tags: ["Meta Ads", "Funnel", "Audiences"],
      visual: "funnel",
      case: {
        overview: "A planning exercise to design a complete Meta Ads campaign for a mid-sized clothing brand selling online across Pakistan with cash-on-delivery.",
        challenge: "New brands often boost random posts and spend without structure. The challenge was to design a campaign that separates cold, warm and hot audiences and gives each one the right message.",
        research: ["Studied competitor ads in the Meta Ad Library", "Mapped the target customer: age, cities, interests, buying triggers", "Listed common objections: sizing, quality, COD trust"],
        strategy: "Use a simple three-stage funnel: awareness (video views), consideration (engagement/traffic) and conversion (sales objective), with retargeting to bring warm audiences back.",
        structure: ["TOF — Broad + interest audiences · Video creatives", "MOF — Engagers & video viewers · Carousel / collection ads", "BOF — Website visitors & add-to-cart · Offer-led creatives"],
        creative: "Lifestyle-first visuals, clear price and COD messaging, Urdu/English mixed hooks, and social proof placeholders.",
        execution: ["Week 1 — Pixel/events check, audience creation", "Week 2 — Launch TOF tests with 3 creative angles", "Week 3 — Start retargeting, pause weak ads", "Week 4 — Review metrics and consolidate winners"],
        outcomes: "What I'd measure: CTR and CPC on cold traffic, cost per add-to-cart, CPA and ROAS on conversion campaigns. No real budget was spent, so no results are claimed.",
        lessons: "Planning the funnel first makes every later decision, like budget, creative and audience, easier and more deliberate.",
      },
    },
    {
      id: "mooroo",
      title: "Mooroo Clothing Brand",
      category: "E-commerce",
      status: "Practice Project",
      summary: "E-commerce project for the Mooroo clothing brand covering store thinking, positioning, customer journey and COD operations.",
      tags: ["E-commerce", "Branding", "COD"],
      visual: "store",
      case: {
        overview: "A practice project exploring how Mooroo, a clothing brand, could present itself online and run day-to-day e-commerce operations.",
        challenge: "Clothing in Pakistan's online market is crowded, and COD brings high return/RTO risk. The brand needs a clear identity and tight operations to stand out and stay profitable.",
        research: ["Reviewed competing clothing stores and their offers", "Identified customer concerns: fit, fabric quality, delivery time", "Looked at how competitors handle COD confirmation"],
        strategy: "Position on a clear style identity, make product pages answer sizing and fabric questions up front, and add an order-confirmation step to reduce fake orders and RTO.",
        structure: ["Collections by occasion & season", "Product pages with size guide & fabric details", "Order confirmation via call/WhatsApp before dispatch"],
        creative: "Clean, consistent product photography, a recognisable colour palette, and short videos showing fabric and fit.",
        execution: ["Define brand voice & visual style", "Organise catalogue & collections", "Draft the COD confirmation workflow", "Plan launch content for Instagram & TikTok"],
        outcomes: "What I'd track: confirmation rate, RTO percentage, return reasons and repeat-customer rate. This is a practice project with no sales figures claimed.",
        lessons: "In COD markets, operations are marketing. A confirmed, delivered order matters more than a placed one.",
      },
    },
    {
      id: "shopify-concept",
      title: "Shopify Store Concept",
      category: "E-commerce",
      status: "Concept Project",
      summary: "A conversion-minded Shopify store structure: homepage flow, collections, product pages and trust elements.",
      tags: ["Shopify", "UX", "Conversion"],
      visual: "grid",
      case: {
        overview: "A concept for structuring a Shopify store so that visitors from ads find what they want and feel confident ordering.",
        challenge: "Many small stores lose ad traffic because pages are cluttered, slow or don't answer basic questions.",
        research: ["Compared layouts of well-performing local stores", "Listed the questions buyers ask before ordering", "Reviewed mobile experience, since most traffic is mobile"],
        strategy: "Keep the path short: Ad → Product page → Checkout. Put trust signals like COD, delivery time and return policy close to the buy button.",
        structure: ["Homepage: hero offer · best sellers · trust bar", "Collections: filtered, clean, mobile-first", "Product page: images · size guide · FAQ · reviews"],
        creative: "Minimal theme, strong product imagery, one clear call-to-action per screen.",
        execution: ["Map sitemap & navigation", "Wireframe key pages", "Write product page template", "Checklist for launch readiness"],
        outcomes: "Metrics to watch: add-to-cart rate, checkout completion and mobile bounce rate. Concept only, no live store data.",
        lessons: "A store is the landing page for every ad. Fixing it often beats increasing ad spend.",
      },
    },
    {
      id: "competitor-analysis",
      title: "E-commerce Competitor Analysis",
      category: "E-commerce",
      status: "Practice Project",
      summary: "A structured comparison of competing online stores: offers, pricing, ad creatives and positioning gaps.",
      tags: ["Research", "Ad Library", "Positioning"],
      visual: "radar",
      case: {
        overview: "A research project comparing several online stores in the same category to understand how they compete for attention.",
        challenge: "Without research, brands copy each other and blend in. The aim was to find gaps a new brand could own.",
        research: ["Collected active ads from the Meta Ad Library", "Compared price points, offers and delivery promises", "Noted creative formats and recurring hooks"],
        strategy: "Summarise findings in a comparison matrix and highlight underserved angles such as quality proof, sizing clarity or faster delivery.",
        structure: ["Competitor matrix: offer · price · USP · creatives", "Creative pattern log", "Opportunity list ranked by effort and impact"],
        creative: "Insights turned into 3–5 creative angles a brand could test.",
        execution: ["Select competitors", "Collect data", "Analyse patterns", "Present recommendations"],
        outcomes: "Deliverable: a clear research document a brand could act on. No performance claims.",
        lessons: "Good research tells you what not to do, which is often as valuable as what to do.",
      },
    },
    {
      id: "tiktok-strategy",
      title: "TikTok Ads Strategy",
      category: "TikTok",
      status: "Concept Project",
      summary: "A short-form video ad strategy: hook frameworks, content pillars and a simple TikTok Ads testing plan.",
      tags: ["TikTok", "Short-form", "Hooks"],
      visual: "wave",
      case: {
        overview: "A concept strategy for using TikTok to drive product discovery for a lifestyle e-commerce brand.",
        challenge: "TikTok rewards native, entertaining content. Polished 'ad-looking' videos are often skipped.",
        research: ["Studied trending formats in the product niche", "Analysed hooks in the first 2 seconds of top videos", "Reviewed TikTok Ads campaign options"],
        strategy: "Build content around three pillars (problem/solution, behind-the-scenes, customer-style reviews) and test multiple hooks per concept.",
        structure: ["Campaign: Traffic or Conversions objective", "Ad groups split by creative theme", "3–5 hook variations per video"],
        creative: "Phone-shot, creator-style videos, captions on screen, fast first second, clear CTA.",
        execution: ["Script 10 short videos", "Produce in batches", "Test hooks", "Keep winners, refresh weekly"],
        outcomes: "Signals to measure: hook rate (2s views), average watch time, CTR and cost per result. Concept only.",
        lessons: "On TikTok the creative is the targeting. Testing ideas matters more than tweaking settings.",
      },
    },
    {
      id: "dm-strategy",
      title: "Digital Marketing Campaign Strategy",
      category: "Strategy",
      status: "Concept Project",
      summary: "An integrated campaign plan connecting positioning, content, paid ads and customer journey for a product launch.",
      tags: ["Strategy", "Content", "Launch"],
      visual: "orbit",
      case: {
        overview: "An end-to-end marketing plan for launching a new product online, connecting organic content with paid campaigns.",
        challenge: "Launches often fail when channels work in isolation. The goal was one consistent message across every touchpoint.",
        research: ["Defined target persona and core pain point", "Mapped the customer journey from discovery to repeat purchase", "Reviewed competitor launch tactics"],
        strategy: "Pre-launch teasers to build curiosity, launch-week offer with paid amplification, then retargeting and reviews to build trust.",
        structure: ["Pre-launch: organic teasers + waitlist", "Launch: Meta + TikTok ads with offer", "Post-launch: retargeting + UGC + email/WhatsApp follow-up"],
        creative: "One big idea expressed consistently across reels, static ads and the store.",
        execution: ["Messaging framework", "30-day content calendar", "Paid media plan", "Measurement plan"],
        outcomes: "KPIs to track: reach, engagement rate, landing page conversion rate, CPA. Concept only, no live results.",
        lessons: "Strategy is mostly about choosing what to focus on and saying no to the rest.",
      },
    },
  ],

  /* ---------------------------------------------------------------
     TIMELINE
     type: "work" | "education" | "community" | "training"
     --------------------------------------------------------------- */
  timeline: [
    { type: "training", date: "June 2026 — Present", title: "IT & Digital Skills Program", org: "Apna Kamao Pakistan", desc: "Specialising in E-commerce Operations, with practical learning in Meta Ads, TikTok Ads and Digital Marketing." },
    { type: "community", date: "Ambassador", title: "Apna Kamao Ambassador", org: "Faisalabad", desc: "Selected to raise awareness among Faisalabad's youth about digital skills, online earning, IT education and digital career pathways." },
    { type: "community", date: "Community", title: "Community & Development Engagement", org: "Lincoln Corner & NGO initiatives", desc: "Took part in educational and development-focused community activities associated with Lincoln Corner and NGO initiatives." },
    { type: "training", date: "Training", title: "Amazon Virtual Assistant Training", org: "NAVTTC", desc: "Training in Amazon marketplace operations and virtual assistant work." },
    { type: "training", date: "Training", title: "IT Course", org: "PMML", desc: "Foundational IT and digital skills course." },
    { type: "education", date: "Degree", title: "BS International Relations", org: "Bachelor's Degree", desc: "Built strengths in communication, diplomacy, negotiation, human behaviour and strategic thinking, now applied to marketing and consumer psychology." },
  ],
};
