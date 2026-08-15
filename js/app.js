/**
 * SKILL MASTERS - Single Page Static Website Script
 * Interactive logic, dynamic modals, project filtering, form validation & animations.
 */

// ==========================================
// Centralized Configuration
// ==========================================
const SITE_CONFIG = {
  name: "SKILL MASTERS",
  tagline: "Paid Works & Digital Solutions",
  email: "skillmasters3567@gmail.com",
  instagram: {
    handle: "SKILL_MASTERS_25",
    url: "https://instagram.com/SKILL_MASTERS_25",
  },
  facebook: {
    handle: "SKILL_MASTERS_25",
    url: "https://facebook.com/SKILL_MASTERS_25",
  },
  whatsapp: {
    number: "+919361136053", // Configurable WhatsApp phone number
    display: "+91 93611 36053",
    defaultMessage: "Hello SKILL MASTERS! I am interested in discussing a project/paid work.",
  }
};

// ==========================================
// Services Data
// ==========================================
const SERVICES_DATA = [
  {
    id: "freelancing",
    title: "Freelancing",
    badge: "Flexible & Fast",
    shortDesc: "Get professional digital work delivered with quality and on-time execution.",
    fullDesc: "Need specialized digital assistance, rapid feature implementation, bug resolution, or custom scripting? Our freelancing services deliver milestone-based execution with reliable quality and clean source code.",
    features: [
      "Custom software & feature development",
      "Bug fixing, debugging & code reviews",
      "API integrations & automation scripts",
      "Dedicated milestone updates & sprint delivery"
    ],
    deliverables: ["Clean Source Code", "Deployment Assistance", "Support & Walkthrough"]
  },
  {
    id: "college-projects",
    title: "College Projects",
    badge: "Student Favorite",
    shortDesc: "Complete academic projects with modern technologies and proper documentation.",
    fullDesc: "Comprehensive assistance for mini-projects, major final-year capstones, research implementations, and academic software. We supply complete working source code, PPT presentation slides, IEEE synopsis/reports, and step-by-step viva explanations.",
    features: [
      "Final year major & mini projects",
      "IEEE format reports, synopsis & PPT decks",
      "Complete code explanation & viva guidance",
      "100% working setup on your local machine"
    ],
    deliverables: ["Full Project Source Code", "Complete IEEE Documentation", "Presentation Slides (PPT)", "Viva Preparation Notes"]
  },
  {
    id: "ms-office",
    title: "MS Office",
    badge: "Precision & Speed",
    shortDesc: "Professional Excel, PowerPoint and Word solutions for academic and business needs.",
    fullDesc: "High-impact spreadsheets with automated formulas & visual dashboards, boardroom-ready executive presentation decks, and professionally formatted thesis reports, dissertations, and corporate documentation.",
    features: [
      "Advanced Excel formulas, VBA macros & visual dashboards",
      "Modern PowerPoint pitch decks & academic slides",
      "Custom Word formatting, thesis layouts & typography",
      "Data cleaning, statistical charts & summary models"
    ],
    deliverables: ["Formatted XLSX / PPTX / DOCX", "PDF Export Ready", "Customizable Templates"]
  },
  {
    id: "mern-projects",
    title: "Full Stack & MERN Projects",
    badge: "High Demand",
    shortDesc: "Modern full-stack web applications using React, Node.js, Express and MongoDB.",
    fullDesc: "End-to-end production-grade web applications built with modern architectural standards. From responsive frontends in React / Next.js to robust REST APIs and scalable MongoDB database models with authentication and payment integrations.",
    features: [
      "React.js & Next.js frontend with Tailwind CSS",
      "Node.js & Express.js RESTful API backends",
      "MongoDB / PostgreSQL database architecture",
      "JWT Authentication, role management & cloud deployment"
    ],
    deliverables: ["Production Web Application", "API Documentation", "Git Repository", "Live Cloud Deployment"]
  },
  {
    id: "ai-projects",
    title: "AI-Based Projects",
    badge: "Trending Tech",
    shortDesc: "AI-powered applications, automation solutions and intelligent project development.",
    fullDesc: "Cutting-edge artificial intelligence, machine learning, and deep learning solutions. We build LLM-powered chatbots, computer vision pipelines, natural language processing tools, and predictive models using Python, TensorFlow, and PyTorch.",
    features: [
      "Custom LLM wrappers & RAG knowledge chatbots",
      "Computer vision (OpenCV, YOLO object detection)",
      "Machine learning classification & regression models",
      "Interactive Streamlit / Gradio / React web interfaces"
    ],
    deliverables: ["Python / Jupyter Notebooks", "Trained Model Weights", "Interactive Web Interface", "Dataset Analysis Report"]
  },
  {
    id: "posters",
    title: "Posters",
    badge: "High Visual Impact",
    shortDesc: "Creative and professional posters for events, promotions and digital marketing.",
    fullDesc: "Eye-catching graphic designs that command attention. Whether you need promotional event flyers, college symposium posters, social media campaign graphics, or corporate banners, we create visually stunning high-resolution assets.",
    features: [
      "College symposium & event banners",
      "Social media posters (Instagram, LinkedIn, Facebook)",
      "Corporate flyers, product infographics & brochures",
      "Vector artwork & print-ready CMYK/RGB exports"
    ],
    deliverables: ["Ultra HD Print PDF", "Web Optimized PNG/JPEG", "Editable Source Files"]
  },
  {
    id: "ui-ux",
    title: "UI/UX Designing",
    badge: "Pixel Perfect",
    shortDesc: "Modern, user-friendly interfaces designed for better usability and visual impact.",
    fullDesc: "User-centric interface and experience designs crafted in Figma. We focus on modern design trends (dark mode, glassmorphism, clean typography, micro-interactions) with design systems and developer-ready handoff specs.",
    features: [
      "Interactive Figma wireframes & high-fidelity prototypes",
      "Responsive mobile app & web dashboard designs",
      "Design systems, typography scales & color tokens",
      "User journey mapping & usability optimization"
    ],
    deliverables: ["Interactive Figma Project Link", "Component Design System", "Asset Exports (SVG/PNG)"]
  },
  {
    id: "video-editing",
    title: "Promo Videos & Video Editing",
    badge: "Viral Quality",
    shortDesc: "Creative promotional videos and professional video editing for brands and businesses.",
    fullDesc: "Dynamic video creation with crisp cuts, engaging sound design, motion graphics, subtitles, and color grading. Ideal for college project demos, brand promo reels, YouTube videos, and social media campaigns.",
    features: [
      "Product showcase & promotional video ads",
      "High-retention Reels, TikToks & Shorts editing",
      "Software & project demonstration walkthroughs",
      "Motion graphics, kinetic typography & sound mastering"
    ],
    deliverables: ["4K / 1080p Master Video (MP4)", "Multi-aspect ratio exports (16:9, 9:16)", "Project files upon request"]
  }
];

// ==========================================
// Projects Data
// ==========================================
const PROJECTS_DATA = [
  {
    id: "mern-ecom",
    title: "NexStore – Full Stack E-Commerce Platform",
    categories: ["mern", "web"],
    categoryLabel: "MERN Web Application",
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    shortDesc: "Complete full-stack online shopping platform with payment gateway integration, real-time inventory management, and an admin dashboard.",
    fullDesc: "NexStore is an enterprise-grade e-commerce web application featuring user authentication, product catalog filtering, Stripe payment gateway, cart state management, and an interactive admin dashboard for order tracking and sales analytics.",
    tags: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Stripe API"],
    metrics: "99.9% Uptime • Sub-second search latency • 100% responsive",
    highlights: [
      "JWT-based role authentication (Admin / Customer)",
      "Secure Stripe checkout with webhook receipt generation",
      "Dynamic filtering by categories, price range, and rating",
      "Comprehensive Admin panel with sales revenue charts"
    ]
  },
  {
    id: "ai-vision-analyzer",
    title: "NeuroVision – AI Medical X-Ray Analyzer",
    categories: ["ai", "college"],
    categoryLabel: "AI-Based Application",
    gradient: "from-purple-600 via-pink-600 to-rose-600",
    shortDesc: "Deep learning computer vision application for automated anomaly detection in pulmonary chest X-rays with heatmap localization.",
    fullDesc: "An advanced convolutional neural network (CNN) trained to identify anomalies in medical radiology images. Built with PyTorch and wrapped into an interactive Gradio/React dashboard for instant diagnosis preview and Grad-CAM visual heatmaps.",
    tags: ["Python", "PyTorch", "OpenCV", "CNN", "FastAPI", "React"],
    metrics: "94.8% Validation Accuracy • Real-time Grad-CAM visual explanations",
    highlights: [
      "Custom ResNet-50 transfer learning pipeline",
      "Grad-CAM visual heatmap generation for explainability",
      "Instant PDF diagnostic report export",
      "Complete IEEE final year documentation included"
    ]
  },
  {
    id: "campus-portal",
    title: "EduPulse – Smart Campus Management System",
    categories: ["college", "web"],
    categoryLabel: "College Project",
    gradient: "from-cyan-600 via-teal-600 to-blue-600",
    shortDesc: "Comprehensive academic management portal for student attendance, internal assessment grading, timetable scheduling, and fee tracking.",
    fullDesc: "Developed as a final year capstone project, EduPulse streamlines university workflows by bridging students, faculty, and administrative staff with real-time notifications, automated attendance QR codes, and grade sheet generation.",
    tags: ["React", "Firebase", "Node.js", "Tailwind CSS", "Chart.js"],
    metrics: "Zero lag queries • Full IEEE documentation & Viva PPT ready",
    highlights: [
      "Automated attendance computation with deficit warning alerts",
      "Role-based access for Faculty, Student, and HOD",
      "Instant PDF Hall Ticket and Marks transcript generation",
      "Includes complete 75-page IEEE report and presentation deck"
    ]
  },
  {
    id: "fintech-uiux",
    title: "NovaPay – Crypto & Banking Mobile App UI/UX",
    categories: ["design"],
    categoryLabel: "UI/UX Design",
    gradient: "from-violet-600 via-purple-600 to-cyan-600",
    shortDesc: "Sleek, dark-mode fintech mobile user interface with fluid glassmorphic cards, biometric onboarding, and portfolio analytics.",
    fullDesc: "A complete mobile app design system crafted in Figma consisting of 40+ responsive screens, custom micro-interactions, dark/light token architecture, and high-fidelity prototype flows ready for developer handoff.",
    tags: ["Figma", "UI/UX", "Design System", "Prototyping", "Mobile App"],
    metrics: "40+ Screens • 100% Auto-Layout • Complete Component Design System",
    highlights: [
      "Clean dark-mode aesthetic with neon accent highlights",
      "Comprehensive interaction prototypes with micro-animations",
      "Design tokens for colors, typography, spacing, and iconography",
      "Ready-to-export SVG icon library & developer spec sheet"
    ]
  },
  {
    id: "tech-summit-poster",
    title: "CyberX 2026 – National Tech Fest Poster Suite",
    categories: ["design"],
    categoryLabel: "Poster Design",
    gradient: "from-amber-500 via-pink-600 to-purple-600",
    shortDesc: "Futuristic visual branding, social media campaign flyers, and high-resolution print banners for a national college symposium.",
    fullDesc: "A vibrant, cyber-themed design campaign created for a premier technical symposium. Includes main event posters, social media carousel posts, certificates, and ID card templates engineered in Ultra HD resolution.",
    tags: ["Photoshop", "Illustrator", "Branding", "Print Design", "Typography"],
    metrics: "300 DPI Print-Ready • 4K Digital Assets • 8 Coordinated Templates",
    highlights: [
      "Dynamic 3D typography and cyberpunk lighting aesthetic",
      "Social media kit for Instagram, WhatsApp, and LinkedIn",
      "Print-ready CMYK files with bleed margins and vector logos",
      "Custom sponsor badges and interactive registration QR codes"
    ]
  },
  {
    id: "brand-promo-video",
    title: "Apex Fitness – Cinematic Product Launch Reel",
    categories: ["video"],
    categoryLabel: "Promotional Video",
    gradient: "from-rose-600 via-purple-600 to-indigo-700",
    shortDesc: "High-energy commercial promo video featuring 3D product motion graphics, sound design, and speed-ramp transitions.",
    fullDesc: "A captivating 45-second commercial engineered for high viewer retention and social media conversion. Features seamless kinetic typography, custom sound design, cinematic color grading, and dynamic music beat sync.",
    tags: ["Premiere Pro", "After Effects", "Motion Graphics", "Sound Design", "4K Video"],
    metrics: "4K 60FPS Master • Optimized for 9:16 Reels & 16:9 YouTube",
    highlights: [
      "Custom kinetic typography & glowing text animations",
      "Immersive sound mastering and beat-matched transitions",
      "Color graded in Rec.709 with cinematic contrast curve",
      "Multi-format delivery for Instagram Reels, TikTok, and YouTube"
    ]
  },
  {
    id: "ai-llm-chatbot",
    title: "DocuQuery – Enterprise RAG AI Knowledge Assistant",
    categories: ["ai", "web"],
    categoryLabel: "AI-Based Application",
    gradient: "from-pink-600 via-indigo-600 to-cyan-500",
    shortDesc: "Intelligent document question-answering assistant powered by vector embeddings and local LLMs for instant accurate research insights.",
    fullDesc: "DocuQuery allows users to upload PDF textbooks, research papers, and spreadsheets, querying them in natural conversational English. Powered by LangChain, ChromaDB vector search, and Llama 3 / OpenAI models.",
    tags: ["Python", "LangChain", "Vector DB", "OpenAI / Llama", "Streamlit", "React"],
    metrics: "Instant sub-second semantic retrieval • Citation page references",
    highlights: [
      "Chunking and embedding with hybrid semantic keyword search",
      "Precise source citation linking directly to document page numbers",
      "Chat history persistence with token usage analytics",
      "Modern glassmorphism chat interface with Markdown code highlighting"
    ]
  },
  {
    id: "iot-home-system",
    title: "IoT Sense – Automated Smart Environmental Monitor",
    categories: ["college", "web"],
    categoryLabel: "College Project",
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
    shortDesc: "Hardware simulation and cloud telemetry dashboard for monitoring air quality, ambient temperature, and energy efficiency in real-time.",
    fullDesc: "An IoT academic project integrating ESP32 / Arduino sensor telemetry with an interactive cloud dashboard. Features live MQTT stream visualization, emergency SMS threshold alerts, and an IEEE publication-ready report.",
    tags: ["IoT / ESP32", "MQTT", "Node.js", "React Dashboard", "C++", "Firebase"],
    metrics: "Live sensor graphs • Complete circuit diagrams & simulation files",
    highlights: [
      "Real-time MQTT data streaming with low-latency charts",
      "Threshold anomaly alert notifications via Telegram / Email",
      "Full Proteus/Wokwi circuit simulation schematics included",
      "Includes complete presentation deck and viva question bank"
    ]
  }
];

// ==========================================
// Initialization & Event Bindings
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollEffects();
  renderProjects('all');
  initProjectFilters();
  initContactForm();
  initWhatsAppButton();
});

// Top Scroll Progress & Navbar Darken
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Navbar scroll background change & active links
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('bg-dark-950/85', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-3.5', 'shadow-2xl');
      navbar.classList.remove('bg-transparent', 'py-5');
    } else {
      navbar.classList.remove('bg-dark-950/85', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-3.5', 'shadow-2xl');
      navbar.classList.add('bg-transparent', 'py-5');
    }

    // Scroll Progress bar
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.remove('opacity-0', 'invisible', 'translate-y-4');
        backToTop.classList.add('opacity-100', 'visible', 'translate-y-0');
      } else {
        backToTop.classList.add('opacity-0', 'invisible', 'translate-y-4');
        backToTop.classList.remove('opacity-100', 'visible', 'translate-y-0');
      }
    }
  }, { passive: true });
}

function initScrollEffects() {
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ==========================================
// Project Gallery & Filter
// ==========================================
function renderProjects(category) {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const filtered = category === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.categories.includes(category));

  container.innerHTML = filtered.map(project => `
    <div class="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer" onclick="openProjectModal('${project.id}')">
      <!-- Visual Mockup Banner -->
      <div class="relative h-48 bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between overflow-hidden">
        <div class="absolute inset-0 bg-dark-950/40 backdrop-blur-[2px]"></div>
        <div class="absolute inset-0 bg-tech-grid opacity-20"></div>

        <div class="relative z-10 flex items-center justify-between">
          <span class="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-dark-950/80 text-cyan-300 border border-cyan-500/30">
            ${project.categoryLabel}
          </span>
          <div class="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </div>
        </div>

        <div class="relative z-10">
          <h4 class="text-lg font-bold font-display text-white line-clamp-2 drop-shadow-md">
            ${project.title}
          </h4>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
            ${project.shortDesc}
          </p>
          <div class="flex flex-wrap gap-1.5 mb-6">
            ${project.tags.map(tag => `
              <span class="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-slate-300 border border-white/5">
                ${tag}
              </span>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-purple-300 transition-colors">
          <span>View Details &amp; Specs</span>
          <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </div>
      </div>
    </div>
  `).join('');
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-gradient-to-r', 'from-purple-600', 'to-cyan-500', 'text-white', 'border-white/20');
        b.classList.add('text-slate-400', 'bg-white/[0.03]');
      });
      btn.classList.add('bg-gradient-to-r', 'from-purple-600', 'to-cyan-500', 'text-white', 'border-white/20');
      btn.classList.remove('text-slate-400', 'bg-white/[0.03]');

      const category = btn.getAttribute('data-filter');
      renderProjects(category);
    });
  });
}

// ==========================================
// Modal Handlers (Services & Projects)
// ==========================================
function openServiceModal(serviceId) {
  const service = SERVICES_DATA.find(s => s.id === serviceId);
  if (!service) return;

  const modalBackdrop = document.getElementById('global-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  modalTitle.textContent = service.title;
  modalBody.innerHTML = `
    <div class="space-y-6">
      <div class="flex items-center gap-3">
        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-950 border border-purple-500/40 text-purple-300">
          ${service.badge}
        </span>
        <span class="text-xs text-slate-400">Available for Fast Delivery</span>
      </div>

      <p class="text-slate-200 text-sm sm:text-base leading-relaxed">
        ${service.fullDesc}
      </p>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-cyan-300 mb-3 flex items-center gap-2">
          <span>What We Provide</span>
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${service.features.map(feat => `
            <div class="flex items-start gap-2 text-xs sm:text-sm text-slate-300 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span class="text-emerald-400 font-bold">✓</span>
              <span>${feat}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
          Included Deliverables:
        </h4>
        <div class="flex flex-wrap gap-2">
          ${service.deliverables.map(item => `
            <span class="px-3 py-1 rounded-lg bg-dark-950 border border-white/10 text-xs font-mono text-slate-300">
              ✓ ${item}
            </span>
          `).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
        <button onclick="closeModal()" class="px-5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/10 text-sm font-semibold transition-colors">
          Close
        </button>
        <button onclick="requestService('${service.title}')" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-primary-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-purple-900/30 hover:scale-105 transition-all">
          Request This Service
        </button>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openProjectModal(projectId) {
  const project = PROJECTS_DATA.find(p => p.id === projectId);
  if (!project) return;

  const modalBackdrop = document.getElementById('global-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  modalTitle.textContent = project.title;
  modalBody.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-950 border border-cyan-500/40 text-cyan-300">
          ${project.categoryLabel}
        </span>
        <span class="px-3 py-1 rounded-full text-xs font-mono text-purple-300 bg-purple-950/60 border border-purple-500/30">
          ${project.metrics}
        </span>
      </div>

      <p class="text-slate-200 text-sm sm:text-base leading-relaxed">
        ${project.fullDesc}
      </p>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-cyan-300 mb-3">
          Architecture &amp; Key Highlights
        </h4>
        <div class="space-y-2">
          ${project.highlights.map(item => `
            <div class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <span class="text-emerald-400 font-bold">✓</span>
              <span>${item}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
          Technologies Applied:
        </h4>
        <div class="flex flex-wrap gap-2">
          ${project.tags.map(tag => `
            <span class="px-3 py-1 rounded-lg bg-dark-950 border border-purple-500/20 text-xs font-mono text-cyan-300">
              ${tag}
            </span>
          `).join('')}
        </div>
      </div>

      <div class="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
        <button onclick="closeModal()" class="px-5 py-2.5 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/10 text-sm font-semibold transition-colors">
          Close
        </button>
        <button onclick="requestService('Similar to ${project.title}')" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-primary-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-purple-900/30 hover:scale-105 transition-all">
          Request Similar Project
        </button>
      </div>
    </div>
  `;

  modalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modalBackdrop = document.getElementById('global-modal');
  if (modalBackdrop) {
    modalBackdrop.classList.remove('active');
  }
  document.body.style.overflow = 'unset';
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// ==========================================
// Promotional Discount & Service Prefill
// ==========================================
function claimStudentDiscount() {
  // Trigger festive confetti if loaded
  if (window.confetti) {
    window.confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#A855F7', '#22D3EE', '#EC4899', '#F59E0B']
    });
  }

  // Pre-fill promo code in contact form
  const promoInput = document.getElementById('contact-discount');
  const promoBadge = document.getElementById('promo-applied-badge');
  if (promoInput) {
    promoInput.value = 'STUDENT30';
  }
  if (promoBadge) {
    promoBadge.classList.remove('hidden');
  }

  showToast('🎉 30% Student Discount Applied!', 'Promo code "STUDENT30" added to your form. Fill your requirements below to claim.', 'success');

  // Scroll to contact form
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function requestService(serviceName) {
  closeModal();

  const serviceSelect = document.getElementById('contact-service');
  const detailsText = document.getElementById('contact-details');

  if (serviceSelect) {
    for (let i = 0; i < serviceSelect.options.length; i++) {
      if (serviceName.toLowerCase().includes(serviceSelect.options[i].text.toLowerCase()) ||
          serviceSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
        serviceSelect.selectedIndex = i;
        break;
      }
    }
  }

  if (detailsText && !detailsText.value) {
    detailsText.value = `I am interested in requesting: ${serviceName}. Please share milestones and quote.`;
  }

  showToast('Service Selected', `Selected "${serviceName}". Complete form to request.`, 'info');

  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// ==========================================
// Contact Form & Validation
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const service = document.getElementById('contact-service').value;
    const details = document.getElementById('contact-details').value.trim();
    const discount = document.getElementById('contact-discount').value.trim();

    // Validation
    if (!name) {
      showToast('Validation Error', 'Please enter your full name.', 'error');
      document.getElementById('contact-name').focus();
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Validation Error', 'Please provide a valid email address.', 'error');
      document.getElementById('contact-email').focus();
      return;
    }

    if (!phone || phone.length < 7) {
      showToast('Validation Error', 'Please enter a valid phone or WhatsApp number.', 'error');
      document.getElementById('contact-phone').focus();
      return;
    }

    if (!details) {
      showToast('Validation Error', 'Please briefly describe your requirements.', 'error');
      document.getElementById('contact-details').focus();
      return;
    }

    const submitBtn = document.getElementById('contact-submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Enquiry...';

    // Simulate submission
    setTimeout(() => {
      const refCode = `SM-${Math.floor(100000 + Math.random() * 900000)}`;

      // Replace form with success message
      const formContainer = document.getElementById('form-container');
      formContainer.innerHTML = `
        <div class="py-12 text-center space-y-6 animate-fadeIn">
          <div class="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold">
            ✓
          </div>

          <div class="space-y-2">
            <h3 class="text-2xl font-bold font-display text-white">
              Enquiry Submitted Successfully!
            </h3>
            <p class="text-slate-300 text-sm max-w-md mx-auto">
              Thank you for choosing SKILL MASTERS. Our team has received your brief and will connect with you within 2 hours.
            </p>
          </div>

          <div class="p-4 rounded-xl bg-dark-950/80 border border-white/10 max-w-xs mx-auto text-xs font-mono text-cyan-300">
            Reference ID: <span class="font-bold text-white">${refCode}</span>
          </div>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a href="https://wa.me/${SITE_CONFIG.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello SKILL MASTERS! I just submitted an enquiry (Ref: ${refCode}) regarding ${service}.`)}" target="_blank" class="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/40 hover:scale-105 transition-transform flex items-center gap-2">
              <span>Message on WhatsApp</span>
            </a>
            <button onclick="location.reload()" class="px-5 py-3 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/15 transition-colors">
              Send Another
            </button>
          </div>
        </div>
      `;

      showToast('Enquiry Received!', `Ref Code: ${refCode}. We will contact you shortly.`, 'success');
    }, 1000);
  });
}

function initWhatsAppButton() {
  const waBtn = document.getElementById('floating-whatsapp-btn');
  if (waBtn) {
    const cleanNumber = SITE_CONFIG.whatsapp.number.replace(/\D/g, '');
    waBtn.href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsapp.defaultMessage)}`;
  }
}

// ==========================================
// Toast Notification System
// ==========================================
function showToast(title, message, type = 'info') {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const borderColors = {
    success: 'border-emerald-500/40 bg-dark-900/95 shadow-emerald-950/40 text-emerald-400',
    error: 'border-rose-500/40 bg-dark-900/95 shadow-rose-950/40 text-rose-400',
    info: 'border-cyan-500/40 bg-dark-900/95 shadow-cyan-950/40 text-cyan-400',
  };

  const toastEl = document.createElement('div');
  toastEl.className = `flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl transition-all duration-300 mb-3 ${borderColors[type] || borderColors.info}`;
  toastEl.innerHTML = `
    <div class="flex-1 text-sm">
      <h4 class="font-bold text-white mb-0.5">${title}</h4>
      <p class="text-slate-300 text-xs leading-relaxed">${message}</p>
    </div>
    <button onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white p-1">
      ✕
    </button>
  `;

  toastContainer.appendChild(toastEl);

  setTimeout(() => {
    toastEl.style.opacity = '0';
    toastEl.style.transform = 'translateY(10px)';
    setTimeout(() => toastEl.remove(), 300);
  }, 4500);
}
