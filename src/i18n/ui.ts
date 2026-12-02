import { routeSlugs, type Locale, type RouteKey } from "./config.ts";
import type { ServiceId } from "../config/contact.ts";

export type ServiceItem = {
  title: string;
  summary: string;
  description: string;
  imageAlt: string;
  icon: string;
};

export type ServiceLandingContent = {
  audienceTitle: string;
  audienceCopy: string;
  scopeTitle: string;
  scopeCopy: string;
  scopeItems: { title: string; copy: string }[];
  // Only real work photos belong here; omit the gallery when none are available.
  gallery?: { title: string; copy: string; photos: { src: string; alt: string }[] };
  coordinationTitle: string;
  coordinationCopy: string;
  coordinationSteps: { title: string; copy: string }[];
  additionalTitle: string;
  additionalCopy: string;
  coverageTitle: string;
  coverageCopy: string;
  finalTitle: string;
  finalCopy: string;
};

export type Translation = {
  localeName: string;
  brandSuffix: string;
  siteName: string;
  description: string;
  ogLocale: string;
  accessibility: { skipToContent: string; menu: string; logo: string };
  footer: { navigation: string; coverage: string; contact: string; copyright: string; schedule: string; address: string };
  nav: { key: RouteKey; label: string }[];
  buttons: {
    whatsapp: string;
    whatsappQuote: string;
    whatsappQuoteShort: string;
    callNow: string;
    viewServices: string;
    viewCoverage: string;
    airbnbDetails: string;
    sendRequest: string;
    requestQuote: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    copy: string;
    imageAlt: string;
    coverageLabel: string;
    benefits: { title: string; copy: string }[];
    stats: { title: string; copy: string }[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    copy: string;
    photoPending: string;
    detailsLabel: string;
  };
  services: ServiceItem[];
  complementaryServices: {
    eyebrow: string;
    title: string;
    copy: string;
    items: { title: string; description: string }[];
    note: string;
  };
  why: {
    eyebrow: string;
    title: string;
    bullets: string[];
    stats: { title: string; copy: string }[];
  };
  coverage: {
    eyebrow: string;
    title: string;
    copy: string;
    itemCopy: string;
  };
  beforeAfter: {
    eyebrow: string;
    title: string;
    copy: string;
    items: { label: string; before: string; after: string; description: string }[];
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
  };
  testimonials: { quote: string; author: string; role: string }[];
  faqSection: {
    eyebrow: string;
    title: string;
  };
  faqs: { question: string; answer: string }[];
  cta: {
    title: string;
    copy: string;
  };
  airbnbLanding: ServiceLandingContent;
  villaLanding: ServiceLandingContent;
  officeLanding: ServiceLandingContent;
  contact: {
    title: string;
    copy: string;
    formTitle: string;
    formCopy: string;
    directTitle: string;
    addressLabel: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      service: string;
      zone: string;
      date: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      phone: string;
      zone: string;
      date: string;
      message: string;
    };
  };
  pages: Record<RouteKey, { title: string; description: string; heroEyebrow: string; heroTitle: string; heroCopy: string }>;
};

export const siteSettings = {
  url: "https://www.cleangopuntacana.com",
  fullName: "Clean GO Punta Cana",
  phoneDisplay: "+1 (849) 381-5983",
  phoneHref: "tel:+18493815983",
  whatsappNumber: "+18493815983",
  email: "cleangodominicana@gmail.com",
  address: "Punta Cana, Dominican Republic",
  schedule: "Mon - Sun: 7:00 AM - 7:00 PM",
  openingHours: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "07:00",
    closes: "19:00"
  },
  areas: ["Punta Cana", "Bávaro", "Cap Cana", "Verón"],
  social: {
    instagram: "https://www.instagram.com/cleangord/",
    facebook: "https://www.facebook.com/people/Clean-Go-Punta-Cana/61589121790624/",
    tiktok: "https://www.tiktok.com/@cleangord",
  },
} as const;

export const socialLinks = Object.entries(siteSettings.social).filter(([, url]) =>
  URL.canParse(url) && new URL(url).protocol === 'https:'
);

export const dictionaries: Record<Locale, Translation> = {
  en: {
    localeName: "English",
    brandSuffix: "Punta Cana",
    siteName: "Clean GO Punta Cana",
    description: "Professional cleaning services in Punta Cana for Airbnb, villas, apartments, and property care.",
    ogLocale: "en_US",
    accessibility: { skipToContent: "Skip to content", menu: "Toggle navigation menu", logo: "Clean GO Punta Cana logo" },
    footer: {
      navigation: "Navigation", coverage: "Coverage", contact: "Contact",
      copyright: "© 2026 Clean GO. All rights reserved.",
      schedule: siteSettings.schedule, address: siteSettings.address,
    },
    nav: [
      { key: "home", label: "Home" },
      { key: "services", label: "Services" },
      { key: "coverage", label: "Coverage" },
      { key: "about", label: "About" },
      { key: "contact", label: "Contact" },
    ],
    buttons: {
      whatsapp: "Contact us on WhatsApp",
      whatsappQuote: "Get a cleaning quote on WhatsApp",
      whatsappQuoteShort: "Get a Quote on WhatsApp",
      callNow: "Call now",
      viewServices: "View services",
      viewCoverage: "View coverage",
      airbnbDetails: "Explore the service",
      sendRequest: "Send request",
      requestQuote: "Request a quote",
    },
    hero: {
      eyebrow: "Your property, our priority",
      title: "Professional cleaning for Airbnb, villas, and properties in Punta Cana",
      copy: "We help owners, hosts, and property managers keep every space spotless, guest-ready, and aligned with premium standards.",
      imageAlt: "Bright and spotless interior of a freshly cleaned property",
      coverageLabel: "Coverage",
      benefits: [
        { title: "Fast response", copy: "Clear coordination and punctual service" },
        { title: "Trusted teams", copy: "Careful attention to detail" },
        { title: "Guest-ready results", copy: "Spaces prepared to impress" },
      ],
      stats: [
        { title: "Airbnb Ready", copy: "Reliable turnovers between bookings" },
        { title: "Local in Punta Cana", copy: "Fast coordination and nearby coverage" },
      ],
    },
    servicesSection: {
      eyebrow: "Our services",
      title: "Cleaning services for homes, rentals, and managed properties",
      copy: "Choose the support that fits your property and request a quote based on its spaces, condition, and cleaning needs.",
      photoPending: "Approved photo pending",
      detailsLabel: "Service details",
    },
    services: [
      { title: "Airbnb & Vacation Rental Cleaning", summary: "Professional cleaning and careful presentation for vacation rentals, including hotel-style beds, property condition updates, and supply or laundry coordination when requested.", description: "Complete cleaning of bedrooms, bathrooms, kitchens, floors, and windows, with hotel-style bed presentation and careful property organization. When requested, we can document the property's condition, report issues, restock supplies, and coordinate laundry.", imageAlt: "Bed prepared for guests with white pillows and a throw folded into a bow", icon: "🛏️" },
      { title: "Villa & Apartment Cleaning", summary: "One-time or recurring cleaning for villas, apartments, and private homes, with optional ventilation, visual inspections, and photo updates during longer absences.", description: "One-time or recurring cleaning for owners, residents, and property managers, covering bathrooms, kitchens, bedrooms, floors, windows, and surfaces. Visits during longer absences can also include ventilation, a basic visual inspection, and photo updates.", imageAlt: "Clean bedroom with a made bed and wooden furniture", icon: "🏡" },
      { title: "Post-Construction Cleaning", summary: "Detailed cleaning after construction or renovation, focused on dust, floors, windows, bathrooms, surfaces, and light residue to prepare the property for use.", description: "Cleaning for newly built or renovated properties, focused on construction dust, floors, windows, bathrooms, surfaces, and light debris so the space is ready to occupy. Cement residue treatment and floor polishing are evaluated according to each surface.", imageAlt: "Professional cleaning of a property after construction or renovation", icon: "✨" },
      { title: "Common Area Cleaning", summary: "Cleaning for hallways, stairs, elevators, parking areas, and shared spaces in residential communities, condominiums, and buildings, with recurring visits available.", description: "Cleaning for residential communities, condominiums, and buildings, including hallways, stairs, elevators, parking areas, circulation spaces, and shared areas around pools. Recurring visits can be arranged according to the property's needs.", imageAlt: "Clean common area in a residential building", icon: "🏢" },
      { title: "Office Cleaning", summary: "Cleaning options for offices and shared workspaces, covering surfaces, floors, bathrooms, windows, and common areas according to the needs of each space.", description: "Cleaning support available for evaluation for offices and shared workspaces, including surfaces, floors, bathrooms, windows, and common areas. Contact us to discuss the space, preferred schedule, and service requirements.", imageAlt: "Clean, organized, and professional office workspace", icon: "🧹" },
    ],
    complementaryServices: {
      eyebrow: "Additional options",
      title: "Coordinated solutions for your property",
      copy: "Tell us what your property needs. We will confirm the scope and coordinate specialized support when required.",
      items: [
        { title: "Deep cleaning", description: "Detailed cleaning for properties that need more extensive attention." },
        { title: "Mattresses, furniture & upholstery", description: "Cleaning of mattresses, upholstered furniture, and fabrics, including stain treatment when appropriate for the material." },
        { title: "Laundry & supplies", description: "Laundry coordination plus restocking and management of property supplies." },
        { title: "Specialized property care", description: "Preventive air-conditioning cleaning and maintenance, pool cleaning and maintenance, gardening, and floor polishing." },
      ],
      note: "Some specialized services are coordinated with specialist collaborators and are confirmed after evaluating the request.",
    },
    why: {
      eyebrow: "Why choose us",
      title: "A cleaner property. Less stress. Better guest experience.",
      bullets: ["Responsible service focused on spotless presentation.", "Great fit for Airbnb, villas, and properties that need to stay guest-ready.", "Clear communication and quick coordination.", "A practical approach that helps you save time and protect your reputation."],
      stats: [
        { title: "Airbnb Ready", copy: "Fast preparation between reservations" },
        { title: "Quick response", copy: "Timely communication and scheduling" },
        { title: "Property Checks & Reports", copy: "We inspect the property and report any issues identified during the service." },
        { title: "Punta Cana", copy: "Local service in key areas" },
      ],
    },
    coverage: {
      eyebrow: "Local coverage",
      title: "Punta Cana and nearby areas",
      copy: "We focus on strategic local coverage to respond faster, coordinate better, and deliver a more reliable service.",
      itemCopy: "Local property care and cleaning",
    },
    beforeAfter: {
      eyebrow: "Results that speak",
      title: "Before and after",
      copy: "A visible difference helps communicate trust, quality, and professional care from the first look.",
      items: [
        { label: "Bedroom", before: "Before", after: "After", description: "Neat beds, fresh feel, and a stronger first impression." },
        { label: "Kitchen", before: "Before", after: "After", description: "Cleaner surfaces and a sharper presentation for guests and owners." },
        { label: "Bathroom", before: "Before", after: "After", description: "A more polished, sanitary, and guest-ready finish." },
      ],
    },
    testimonialsSection: {
      eyebrow: "What clients say",
      title: "Trust built through consistent results",
    },
    testimonials: [
      { quote: "Excellent service. They always leave the property ready for my guests.", author: "Michael T.", role: "Airbnb host" },
      { quote: "They helped us keep our villa spotless during the entire season. Highly recommended.", author: "Laura R.", role: "Villa manager" },
      { quote: "The best part is peace of mind. They respond fast and work with real attention to detail.", author: "Carlos M.", role: "Property owner" },
    ],
    faqSection: {
      eyebrow: "Frequently asked questions",
      title: "Everything clear before you hire us",
    },
    faqs: [
      { question: "Do you work with Airbnb properties?", answer: "Yes. We clean and prepare vacation rentals, including bedrooms, bathrooms, kitchens, floors, windows, beds, and the overall presentation of the property." },
      { question: "Do you service villas and apartments?", answer: "Yes. We work with villas, apartments, vacation rentals, and residential properties in Punta Cana and nearby areas." },
      { question: "Can I arrange recurring cleaning visits?", answer: "Yes. We can coordinate recurring visits according to how the property is used and the cleaning support it needs." },
      { question: "How can I request a quote?", answer: "You can message us on WhatsApp or fill out the contact form. We will get back to you as soon as possible." },
    ],
    cta: {
      title: "Ready to keep your property spotless?",
      copy: "Send us a message today and get fast help coordinating your cleaning service.",
    },
    airbnbLanding: {
      audienceTitle: "Cleaning support for owners and property managers",
      audienceCopy: "We coordinate vacation rental cleaning between reservations for individual properties and portfolios with multiple listings. Each quote reflects the property, its use, and the agreed service requirements.",
      scopeTitle: "What can be included",
      scopeCopy: "The service is coordinated around the property and the presentation expected for incoming guests.",
      scopeItems: [
        { title: "Cleaning between stays", copy: "Cleaning of bedrooms, bathrooms, kitchens, floors, and surfaces before the next guest arrival." },
        { title: "Property presentation", copy: "Organization of the space and bed preparation according to the requirements agreed with the owner or manager." },
        { title: "Property checks and reports", copy: "Visual inspection and communication of issues identified during the service, with follow-up photos or videos when included in the agreed coordination." },
        { title: "Supplies by agreement", copy: "Restocking of agreed property supplies when the owner or manager has arranged the required inventory and instructions." },
      ],
      gallery: {
        title: "Properties prepared by our team",
        copy: "Real photos from properties serviced by Clean GO.",
        photos: [
          { src: "/images/work/airbnb-cama-preparada.webp", alt: "Made bed with white pillows and a throw folded into a bow" },
          { src: "/images/work/airbnb-dormitorio-toallas.webp", alt: "Bedroom with a made bed, grey throw, and rolled towels for guests" },
          { src: "/images/work/airbnb-bano.webp", alt: "Clean bathroom with a white vanity and toilet" },
          { src: "/images/work/airbnb-sala.webp", alt: "Tidy living area with a light sofa and a patterned accent wall" },
        ],
      },
      coordinationTitle: "A clear coordination process",
      coordinationCopy: "We define the practical details before service so the cleaning team can follow the property's instructions.",
      coordinationSteps: [
        { title: "1. Share the property details", copy: "Tell us the location, property type, number of spaces, preferred date or frequency, and any access requirements." },
        { title: "2. Confirm the agreed scope", copy: "We review cleaning priorities, presentation instructions, supplies, reporting, and any additional services to be quoted." },
        { title: "3. Coordinate each service", copy: "The visit follows the agreed instructions, with communication about relevant issues identified at the property." },
      ],
      additionalTitle: "Additional services are quoted separately",
      additionalCopy: "Laundry, deep cleaning, upholstery care, specialized maintenance, and other extraordinary tasks are not automatically included. We confirm their scope and availability for each request.",
      coverageTitle: "Coverage for vacation rentals",
      coverageCopy: "We serve properties in Punta Cana, Bávaro, Cap Cana, Verón, and the nearby areas covered by Clean GO. Share the residential complex or location so we can confirm coordination.",
      finalTitle: "Request an Airbnb cleaning quote",
      finalCopy: "Tell us about the property, location, and preferred date or frequency. You can contact us on WhatsApp or use the quote form.",
    },
    villaLanding: {
      audienceTitle: "For owners, residents, and property managers",
      audienceCopy: "We clean villas, apartments, and private homes, whether you live in the property, visit it a few times a year, or manage it for someone else. Each quote reflects the size, condition, and agreed scope.",
      scopeTitle: "What can be included",
      scopeCopy: "The scope is agreed before the visit according to the property and how often it is used.",
      scopeItems: [
        { title: "Bedrooms and living areas", copy: "Dusting, surfaces, floors, and organization of bedrooms, living rooms, and dining areas." },
        { title: "Kitchens and bathrooms", copy: "Cleaning of counters, sinks, fixtures, showers, toilets, and exterior surfaces of appliances." },
        { title: "One-time or recurring visits", copy: "A single cleaning before an arrival or an event, or recurring visits on an agreed schedule." },
        { title: "Visits during longer absences", copy: "When agreed, visits can include ventilation, a basic visual inspection, and photo updates for owners who are away." },
      ],
      gallery: {
        title: "Properties prepared by our team",
        copy: "Real photos from villas and apartments serviced by Clean GO.",
        photos: [
          { src: "/images/work/villa-sala.webp", alt: "Bright living room with a sectional sofa, red cushions, and a wooden coffee table" },
          { src: "/images/work/villa-comedor.webp", alt: "Clean dining area with a wooden table and upholstered chairs" },
          { src: "/images/work/villa-cocina.webp", alt: "Kitchen with stainless steel appliances and a clean granite counter" },
          { src: "/images/work/villa-bano.webp", alt: "Clean bathroom with a glass shower screen" },
        ],
      },
      coordinationTitle: "How we coordinate the service",
      coordinationCopy: "We confirm the practical details first so the visit matches what the property needs.",
      coordinationSteps: [
        { title: "1. Share the property details", copy: "Tell us the location, property type, number of bedrooms and bathrooms, and preferred date or frequency." },
        { title: "2. Confirm the scope", copy: "We review priorities, access, and any additional services that need a separate quote." },
        { title: "3. Coordinate the visit", copy: "The team follows the agreed instructions, and we communicate any relevant issues identified at the property." },
      ],
      additionalTitle: "Additional services are quoted separately",
      additionalCopy: "Deep cleaning, post-construction cleaning, laundry, upholstery and mattress care, and other extraordinary tasks are not automatically included. We confirm their scope and availability for each request.",
      coverageTitle: "Coverage for villas and apartments",
      coverageCopy: "We serve properties in Punta Cana, Bávaro, Cap Cana, Verón, and the nearby areas covered by Clean GO. Share the residential complex or location so we can confirm coordination.",
      finalTitle: "Request a villa or apartment cleaning quote",
      finalCopy: "Tell us about the property, location, and preferred date or frequency. You can contact us on WhatsApp or use the quote form.",
    },
    officeLanding: {
      audienceTitle: "For businesses, offices, and shared workspaces",
      audienceCopy: "We review each workspace before quoting: its size, how it is used, the preferred schedule, and the areas that need attention. Each quote reflects the agreed scope.",
      scopeTitle: "What can be included",
      scopeCopy: "The scope is defined after reviewing the space and how it is used day to day.",
      scopeItems: [
        { title: "Workstations and surfaces", copy: "Dusting and cleaning of desks, tables, shelves, and accessible surfaces." },
        { title: "Floors and windows", copy: "Sweeping and mopping of floors, plus cleaning of interior glass and windows within reach." },
        { title: "Bathrooms and kitchenettes", copy: "Cleaning of toilets, sinks, counters, and shared kitchen or break areas." },
        { title: "Reception and shared areas", copy: "Cleaning of entrances, reception, meeting rooms, and hallways inside the office." },
      ],
      coordinationTitle: "How we coordinate the service",
      coordinationCopy: "We review the space first so the scope and schedule fit how your team works.",
      coordinationSteps: [
        { title: "1. Share the workspace details", copy: "Tell us the location, approximate size, number of bathrooms, and preferred schedule or frequency." },
        { title: "2. Confirm the scope", copy: "We review priorities, access, the preferred schedule, and any additional services that need a separate quote." },
        { title: "3. Coordinate the visits", copy: "The team follows the agreed instructions, and we communicate any relevant issues identified during the service." },
      ],
      additionalTitle: "Additional services are quoted separately",
      additionalCopy: "Deep cleaning, post-construction cleaning, upholstery care, and other extraordinary tasks are not automatically included. We confirm their scope and availability for each request.",
      coverageTitle: "Coverage for offices",
      coverageCopy: "We serve workspaces in Punta Cana, Bávaro, Cap Cana, Verón, and the nearby areas covered by Clean GO. Share the location so we can confirm coordination.",
      finalTitle: "Request an office cleaning quote",
      finalCopy: "Tell us about the workspace, location, and preferred schedule or frequency. You can contact us on WhatsApp or use the quote form.",
    },
    contact: {
      title: "Let’s talk about your property",
      copy: "Message us to schedule a cleaning, ask about availability, or request information about scheduled services in Punta Cana.",
      formTitle: "Request a Cleaning Quote",
      formCopy: "Tell us what kind of cleaning you need, and we'll contact you to prepare a quote.",
      directTitle: "Direct contact",
      addressLabel: "Address",
      fields: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        service: "Service",
        zone: "Area or residential complex",
        date: "Date or frequency",
        message: "Message",
      },
      placeholders: {
        name: "Your name",
        email: "you@email.com",
        phone: "+1 (809) 000-0000",
        zone: "e.g., Bávaro, Cap Cana",
        date: "e.g., Dec 15 or weekly",
        message: "Tell us what you need",
      },
    },
    pages: {
      home: {
        title: "Clean GO | Professional Cleaning Services in Punta Cana",
        description: "Professional cleaning services in Punta Cana for Airbnb, villas, apartments, and property care.",
        heroEyebrow: "Punta Cana cleaning services",
        heroTitle: "Professional cleaning services for Airbnb, villas, and apartments in Punta Cana",
        heroCopy: "A conversion-focused local cleaning brand built to help you attract guests, protect your reviews, and keep your property ready.",
      },
      services: {
        title: "Cleaning Services in Punta Cana | Clean GO",
        description: "Cleaning services in Punta Cana for Airbnb rentals, villas, apartments, post-construction spaces, common areas, and offices.",
        heroEyebrow: "Services",
        heroTitle: "Cleaning services for vacation rentals, homes, and managed properties",
        heroCopy: "From property presentation to recurring care, we tailor each quote to the space and the cleaning support you need.",
      },
      airbnbService: {
        title: "Airbnb Cleaning Services in Punta Cana | Clean GO",
        description: "Airbnb and vacation rental cleaning in Punta Cana, Bávaro, and Cap Cana, with guest-ready preparation, property checks, and coordinated reporting.",
        heroEyebrow: "Airbnb & vacation rental cleaning",
        heroTitle: "Airbnb cleaning services in Punta Cana",
        heroCopy: "Cleaning and guest-ready preparation between reservations, coordinated with owners and property managers according to each property's needs.",
      },
      villaService: {
        title: "Villa & Apartment Cleaning in Punta Cana | Clean GO",
        description: "One-time or recurring cleaning for villas and apartments in Punta Cana, Bávaro, and Cap Cana, including visits during longer owner absences.",
        heroEyebrow: "Villa & apartment cleaning",
        heroTitle: "Villa and apartment cleaning in Punta Cana",
        heroCopy: "One-time or recurring cleaning for owners, residents, and property managers, coordinated around how each property is used.",
      },
      officeService: {
        title: "Office Cleaning in Punta Cana | Clean GO",
        description: "Office and workspace cleaning in Punta Cana and Bávaro: surfaces, floors, bathrooms, windows, and shared areas, with schedules agreed for each space.",
        heroEyebrow: "Office cleaning",
        heroTitle: "Office cleaning in Punta Cana",
        heroCopy: "Cleaning for offices and shared workspaces, with the scope, schedule, and frequency agreed after reviewing each space.",
      },
      coverage: {
        title: "Coverage in Punta Cana | Clean GO",
        description: "Local cleaning coverage in Punta Cana, Bávaro, Cap Cana, and Verón for Airbnb, villas, apartments, and property care.",
        heroEyebrow: "Coverage",
        heroTitle: "Local cleaning coverage in Punta Cana and nearby areas",
        heroCopy: "We focus on strategic areas to offer faster response times, easier scheduling, and a better client experience.",
      },
      about: {
        title: "About Clean GO | Punta Cana Cleaning Company",
        description: "Learn about Clean GO and our approach to trusted cleaning services for Airbnb, villas, apartments, and property care in Punta Cana.",
        heroEyebrow: "About us",
        heroTitle: "A local brand built to give owners and hosts peace of mind",
        heroCopy: "Clean GO was created to help every property look cleaner, feel cared for, and project confidence from the first impression.",
      },
      contact: {
        title: "Contact Clean GO | Punta Cana Cleaning Services",
        description: "Contact Clean GO to request a tailored quote for residential, vacation rental, or property cleaning services in Punta Cana.",
        heroEyebrow: "Contact",
        heroTitle: "Tell us about your property",
        heroCopy: "Let us know what kind of cleaning support you need and we will help you coordinate the best next step.",
      },
      privacy: {
        title: "Privacy Policy | Clean GO Punta Cana",
        description: "Learn how Clean GO Punta Cana uses contact and analytics data and how visitors can manage consent and privacy requests.",
        heroEyebrow: "Privacy",
        heroTitle: "Privacy policy",
        heroCopy: "Learn what information we use, why we use it, and how to manage your analytics consent or contact us about privacy.",
      },
    },
  },
  es: {
    localeName: "Español",
    brandSuffix: "Punta Cana",
    siteName: "Clean GO Punta Cana",
    description: "Servicios de limpieza profesional en Punta Cana para Airbnb, villas, apartamentos y cuidado general de propiedades.",
    ogLocale: "es_DO",
    accessibility: { skipToContent: "Saltar al contenido", menu: "Abrir o cerrar el menú de navegación", logo: "Logotipo de Clean GO Punta Cana" },
    footer: {
      navigation: "Navegación", coverage: "Cobertura", contact: "Contacto",
      copyright: "© 2026 Clean GO. Todos los derechos reservados.",
      schedule: "Lun - Dom: 7:00 a. m. - 7:00 p. m.", address: "Punta Cana, República Dominicana",
    },
    nav: [
      { key: "home", label: "Inicio" },
      { key: "services", label: "Servicios" },
      { key: "coverage", label: "Cobertura" },
      { key: "about", label: "Nosotros" },
      { key: "contact", label: "Contacto" },
    ],
    buttons: {
      whatsapp: "Contactar por WhatsApp",
      whatsappQuote: "Cotizar limpieza por WhatsApp",
      whatsappQuoteShort: "Cotizar por WhatsApp",
      callNow: "Llámanos ahora",
      viewServices: "Ver servicios",
      viewCoverage: "Ver cobertura",
      airbnbDetails: "Conocer el servicio",
      sendRequest: "Enviar solicitud",
      requestQuote: "Solicitar cotización",
    },
    hero: {
      eyebrow: "Tu propiedad, nuestra prioridad",
      title: "Limpieza profesional para Airbnb, villas y propiedades en Punta Cana",
      copy: "Ayudamos a propietarios, anfitriones y administradores a mantener cada espacio impecable, listo para recibir huéspedes y alineado con un estándar premium.",
      imageAlt: "Interior luminoso e impecable de una propiedad recién limpiada",
      coverageLabel: "Cobertura",
      benefits: [
        { title: "Respuesta rápida", copy: "Coordinación clara y servicio puntual" },
        { title: "Equipos confiables", copy: "Atención cuidadosa al detalle" },
        { title: "Resultados para huéspedes", copy: "Espacios listos para impresionar" },
      ],
      stats: [
        { title: "Lista para Airbnb", copy: "Limpiezas consistentes entre reservas" },
        { title: "Locales en Punta Cana", copy: "Coordinación rápida y cobertura cercana" },
      ],
    },
    servicesSection: {
      eyebrow: "Nuestros servicios",
      title: "Servicios de limpieza para viviendas, alojamientos y propiedades administradas",
      copy: "Elige el apoyo que necesita tu propiedad y solicita una cotización según sus espacios, condiciones y necesidades de limpieza.",
      photoPending: "Fotografía aprobada pendiente",
      detailsLabel: "Detalles del servicio",
    },
    services: [
      { title: "Limpieza de Airbnb y Alquileres Vacacionales", summary: "Limpieza profesional y presentación cuidada de alojamientos vacacionales, incluyendo camas estilo hotelero, documentación del inmueble y coordinación de insumos o lavandería cuando se solicite.", description: "Limpieza completa de habitaciones, baños, cocina, pisos y cristales, con preparación de camas estilo hotelero y cuidado de la presentación. Cuando se solicita, podemos documentar el estado de la propiedad, comunicar incidencias, reponer insumos y coordinar la lavandería.", imageAlt: "Cama preparada para huéspedes con almohadas blancas y una manta doblada en forma de lazo", icon: "🛏️" },
      { title: "Limpieza de Villas y Apartamentos", summary: "Limpiezas puntuales o recurrentes para villas, apartamentos y viviendas particulares, con ventilación, inspección visual y documentación fotográfica opcionales durante ausencias prolongadas.", description: "Limpiezas puntuales o recurrentes para propietarios, residentes y administradores, incluyendo baños, cocina, habitaciones, pisos, cristales y superficies. Durante ausencias prolongadas, las visitas también pueden incluir ventilación, inspección visual básica y documentación fotográfica.", imageAlt: "Habitación limpia con la cama hecha y muebles de madera", icon: "🏡" },
      { title: "Limpieza Postobra", summary: "Limpieza detallada después de construcciones o remodelaciones, enfocada en polvo, pisos, cristales, baños, superficies y residuos ligeros para preparar la propiedad.", description: "Limpieza para propiedades recién construidas o remodeladas, enfocada en polvo de construcción, pisos, cristales, baños, superficies y residuos ligeros para dejar el espacio preparado para habitar. Los restos de cemento y el pulido se evalúan según cada superficie.", imageAlt: "Limpieza profesional de una propiedad después de construcción o remodelación", icon: "✨" },
      { title: "Limpieza de Áreas Comunes", summary: "Limpieza de pasillos, escaleras, ascensores, parqueos y espacios compartidos en residenciales, condominios y edificios, con posibilidad de coordinar visitas periódicas.", description: "Limpieza para residenciales, condominios y edificios, incluyendo pasillos, escaleras, ascensores, parqueos, zonas de circulación y espacios compartidos alrededor de piscinas. Las visitas periódicas se coordinan según las necesidades del inmueble.", imageAlt: "Área común limpia en un edificio residencial", icon: "🏢" },
      { title: "Limpieza de Oficinas", summary: "Opciones de limpieza para oficinas y espacios de trabajo, incluyendo superficies, pisos, baños, cristales y áreas comunes según las necesidades de cada espacio.", description: "Servicio disponible para evaluación en oficinas y espacios de trabajo compartidos, con limpieza de superficies, pisos, baños, cristales y áreas comunes. Contáctanos para conversar sobre el espacio, el horario preferido y los requisitos del servicio.", imageAlt: "Espacio de oficina limpio, organizado y profesional", icon: "🧹" },
    ],
    complementaryServices: {
      eyebrow: "Opciones adicionales",
      title: "Soluciones coordinadas para tu propiedad",
      copy: "Cuéntanos qué necesita tu propiedad. Confirmaremos el alcance y coordinaremos apoyo especializado cuando sea necesario.",
      items: [
        { title: "Limpieza profunda", description: "Limpieza detallada para propiedades que requieren una atención más amplia." },
        { title: "Colchones, muebles y tapicerías", description: "Limpieza de colchones, muebles tapizados y textiles, con tratamiento de manchas cuando sea adecuado para el material." },
        { title: "Lavandería e insumos", description: "Coordinación de lavandería, reposición y gestión de insumos para la propiedad." },
        { title: "Cuidado especializado", description: "Limpieza y mantenimiento preventivo de aires acondicionados, limpieza y mantenimiento de piscinas, jardinería y pulido de pisos." },
      ],
      note: "Algunos servicios especializados se coordinan con colaboradores y se confirman después de evaluar la solicitud.",
    },
    why: {
      eyebrow: "Por qué elegirnos",
      title: "Una propiedad más limpia, menos estrés y mejor experiencia para tus huéspedes",
      bullets: ["Servicio responsable enfocado en una presentación impecable.", "Ideal para Airbnb, villas y propiedades que necesitan verse listas en todo momento.", "Comunicación clara y coordinación rápida.", "Un enfoque práctico que te ayuda a ahorrar tiempo y proteger tu reputación."],
      stats: [
        { title: "Lista para Airbnb", copy: "Preparación rápida entre reservas" },
        { title: "Respuesta ágil", copy: "Comunicación y coordinación a tiempo" },
        { title: "Supervisión y reportes", copy: "Inspeccionamos la propiedad y comunicamos cualquier incidencia detectada durante el servicio." },
        { title: "Punta Cana", copy: "Servicio local en zonas clave" },
      ],
    },
    coverage: {
      eyebrow: "Cobertura local",
      title: "Punta Cana y zonas cercanas",
      copy: "Nos enfocamos en una cobertura estratégica para responder más rápido, coordinarnos mejor y ofrecer un servicio más confiable.",
      itemCopy: "Cuidado y limpieza de propiedades en la zona",
    },
    beforeAfter: {
      eyebrow: "Resultados que hablan",
      title: "Antes y después",
      copy: "Una diferencia visible ayuda a comunicar confianza, calidad y cuidado profesional desde el primer vistazo.",
      items: [
        { label: "Habitación", before: "Antes", after: "Después", description: "Camas ordenadas, sensación de frescura y mejor primera impresión." },
        { label: "Cocina", before: "Antes", after: "Después", description: "Superficies más limpias y una presentación superior para huéspedes y propietarios." },
        { label: "Baño", before: "Antes", after: "Después", description: "Un acabado más pulido, higiénico y listo para recibir." },
      ],
    },
    testimonialsSection: {
      eyebrow: "Lo que dicen nuestros clientes",
      title: "La confianza se construye con resultados consistentes",
    },
    testimonials: [
      { quote: "Excelente servicio. Siempre dejan la propiedad lista para mis huéspedes.", author: "Michael T.", role: "Anfitrión de Airbnb" },
      { quote: "Nos ayudaron a mantener la villa impecable durante toda la temporada. Muy recomendados.", author: "Laura R.", role: "Administradora de villa" },
      { quote: "Lo mejor es la tranquilidad. Responden rápido y trabajan con atención real al detalle.", author: "Carlos M.", role: "Propietario" },
    ],
    faqSection: {
      eyebrow: "Preguntas frecuentes",
      title: "Todo claro antes de contratarnos",
    },
    faqs: [
      { question: "¿Trabajan con propiedades Airbnb?", answer: "Sí. Limpiamos y preparamos alojamientos vacacionales, incluyendo habitaciones, baños, cocina, pisos, cristales, camas y la presentación general de la propiedad." },
      { question: "¿Atienden villas y apartamentos?", answer: "Sí. Trabajamos con villas, apartamentos, alquileres vacacionales y propiedades residenciales en Punta Cana y zonas cercanas." },
      { question: "¿Puedo coordinar visitas de limpieza recurrentes?", answer: "Sí. Podemos coordinar visitas recurrentes según el uso de la propiedad y el apoyo de limpieza que necesite." },
      { question: "¿Cómo solicito una cotización?", answer: "Puedes escribirnos por WhatsApp o completar el formulario de contacto. Te responderemos lo antes posible." },
    ],
    cta: {
      title: "¿Listo para tener tu propiedad impecable?",
      copy: "Escríbenos hoy mismo y recibe ayuda rápida para coordinar tu servicio de limpieza.",
    },
    airbnbLanding: {
      audienceTitle: "Apoyo para propietarios y administradores",
      audienceCopy: "Coordinamos la limpieza de alojamientos vacacionales entre reservas para propiedades individuales y administradores con varios alojamientos. Cada cotización considera la propiedad, su uso y los requerimientos acordados.",
      scopeTitle: "Qué puede incluir el servicio",
      scopeCopy: "Coordinamos el servicio según las características de la propiedad y la presentación esperada para recibir a los próximos huéspedes.",
      scopeItems: [
        { title: "Limpieza entre reservas", copy: "Limpieza de habitaciones, baños, cocina, pisos y superficies antes de la llegada del próximo huésped." },
        { title: "Presentación de la propiedad", copy: "Organización de los espacios y preparación de camas según los requerimientos acordados con el propietario o administrador." },
        { title: "Inspección y reportes", copy: "Inspección visual y comunicación de incidencias detectadas durante el servicio, con fotografías o videos de seguimiento cuando formen parte de la coordinación acordada." },
        { title: "Insumos según acuerdo", copy: "Reposición de los insumos acordados cuando el propietario o administrador haya coordinado el inventario y las instrucciones necesarias." },
      ],
      gallery: {
        title: "Propiedades preparadas por nuestro equipo",
        copy: "Fotos reales de propiedades atendidas por Clean GO.",
        photos: [
          { src: "/images/work/airbnb-cama-preparada.webp", alt: "Cama preparada con almohadas blancas y una manta doblada en forma de lazo" },
          { src: "/images/work/airbnb-dormitorio-toallas.webp", alt: "Habitación con la cama hecha, manta gris y toallas enrolladas para los huéspedes" },
          { src: "/images/work/airbnb-bano.webp", alt: "Baño limpio con lavamanos blanco e inodoro" },
          { src: "/images/work/airbnb-sala.webp", alt: "Sala ordenada con sofá claro y pared decorativa" },
        ],
      },
      coordinationTitle: "Un proceso de coordinación claro",
      coordinationCopy: "Definimos los detalles prácticos antes del servicio para que el equipo pueda seguir las instrucciones de la propiedad.",
      coordinationSteps: [
        { title: "1. Comparte los datos de la propiedad", copy: "Indica la ubicación, el tipo de alojamiento, la cantidad de espacios, la fecha o frecuencia y los requisitos de acceso." },
        { title: "2. Confirmamos el alcance acordado", copy: "Revisamos prioridades de limpieza, presentación, insumos, reportes y servicios adicionales que deban cotizarse." },
        { title: "3. Coordinamos cada servicio", copy: "La visita sigue las instrucciones acordadas y comunicamos las incidencias relevantes detectadas en la propiedad." },
      ],
      additionalTitle: "Los servicios adicionales se cotizan por separado",
      additionalCopy: "La lavandería, limpieza profunda, cuidado de tapicerías, mantenimiento especializado y otras tareas extraordinarias no están incluidos automáticamente. Confirmamos su alcance y disponibilidad en cada solicitud.",
      coverageTitle: "Cobertura para alojamientos vacacionales",
      coverageCopy: "Atendemos propiedades en Punta Cana, Bávaro, Cap Cana, Verón y zonas cercanas dentro de la cobertura de Clean GO. Comparte el residencial o la ubicación para confirmar la coordinación.",
      finalTitle: "Solicita una cotización de limpieza Airbnb",
      finalCopy: "Cuéntanos sobre la propiedad, su ubicación y la fecha o frecuencia que necesitas. Puedes escribirnos por WhatsApp o utilizar el formulario.",
    },
    villaLanding: {
      audienceTitle: "Para propietarios, residentes y administradores",
      audienceCopy: "Limpiamos villas, apartamentos y viviendas particulares, tanto si vives en la propiedad como si la visitas pocas veces al año o la administras para otra persona. Cada cotización considera el tamaño, el estado y el alcance acordado.",
      scopeTitle: "Qué puede incluir el servicio",
      scopeCopy: "El alcance se acuerda antes de la visita según la propiedad y la frecuencia con que se utiliza.",
      scopeItems: [
        { title: "Habitaciones y áreas de estar", copy: "Limpieza de polvo, superficies y pisos, y organización de habitaciones, salas y comedores." },
        { title: "Cocina y baños", copy: "Limpieza de encimeras, fregaderos, grifería, duchas, inodoros y superficies exteriores de los electrodomésticos." },
        { title: "Visitas puntuales o recurrentes", copy: "Una limpieza antes de una llegada o un evento, o visitas recurrentes con la frecuencia acordada." },
        { title: "Visitas durante ausencias prolongadas", copy: "Cuando se acuerda, las visitas pueden incluir ventilación, inspección visual básica y fotografías de seguimiento para propietarios que están fuera." },
      ],
      gallery: {
        title: "Propiedades preparadas por nuestro equipo",
        copy: "Fotos reales de villas y apartamentos atendidos por Clean GO.",
        photos: [
          { src: "/images/work/villa-sala.webp", alt: "Sala luminosa con sofá seccional, cojines rojos y mesa de centro de madera" },
          { src: "/images/work/villa-comedor.webp", alt: "Comedor limpio con mesa de madera y sillas tapizadas" },
          { src: "/images/work/villa-cocina.webp", alt: "Cocina con electrodomésticos de acero inoxidable y encimera de granito limpia" },
          { src: "/images/work/villa-bano.webp", alt: "Baño limpio con mampara de cristal" },
        ],
      },
      coordinationTitle: "Cómo coordinamos el servicio",
      coordinationCopy: "Primero confirmamos los detalles prácticos para que la visita responda a lo que necesita la propiedad.",
      coordinationSteps: [
        { title: "1. Comparte los datos de la propiedad", copy: "Indica la ubicación, el tipo de propiedad, la cantidad de habitaciones y baños, y la fecha o frecuencia." },
        { title: "2. Confirmamos el alcance", copy: "Revisamos prioridades, acceso y los servicios adicionales que deban cotizarse por separado." },
        { title: "3. Coordinamos la visita", copy: "El equipo sigue las instrucciones acordadas y comunicamos las incidencias relevantes detectadas en la propiedad." },
      ],
      additionalTitle: "Los servicios adicionales se cotizan por separado",
      additionalCopy: "La limpieza profunda, la limpieza postobra, la lavandería, el cuidado de tapicerías y colchones, y otras tareas extraordinarias no están incluidos automáticamente. Confirmamos su alcance y disponibilidad en cada solicitud.",
      coverageTitle: "Cobertura para villas y apartamentos",
      coverageCopy: "Atendemos propiedades en Punta Cana, Bávaro, Cap Cana, Verón y zonas cercanas dentro de la cobertura de Clean GO. Comparte el residencial o la ubicación para confirmar la coordinación.",
      finalTitle: "Solicita una cotización de limpieza de villa o apartamento",
      finalCopy: "Cuéntanos sobre la propiedad, su ubicación y la fecha o frecuencia que necesitas. Puedes escribirnos por WhatsApp o utilizar el formulario.",
    },
    officeLanding: {
      audienceTitle: "Para empresas, oficinas y espacios de trabajo",
      audienceCopy: "Revisamos cada espacio antes de cotizar: su tamaño, cómo se utiliza, el horario preferido y las áreas que necesitan atención. Cada cotización refleja el alcance acordado.",
      scopeTitle: "Qué puede incluir el servicio",
      scopeCopy: "El alcance se define después de revisar el espacio y su uso diario.",
      scopeItems: [
        { title: "Puestos de trabajo y superficies", copy: "Limpieza de polvo y superficies en escritorios, mesas, estanterías y zonas accesibles." },
        { title: "Pisos y cristales", copy: "Barrido y trapeado de pisos, y limpieza de cristales y ventanas interiores al alcance." },
        { title: "Baños y cocinetas", copy: "Limpieza de inodoros, lavamanos, encimeras y áreas compartidas de cocina o descanso." },
        { title: "Recepción y áreas compartidas", copy: "Limpieza de entradas, recepción, salas de reuniones y pasillos dentro de la oficina." },
      ],
      coordinationTitle: "Cómo coordinamos el servicio",
      coordinationCopy: "Primero revisamos el espacio para que el alcance y el horario se adapten a la forma de trabajar de tu equipo.",
      coordinationSteps: [
        { title: "1. Comparte los datos del espacio", copy: "Indica la ubicación, el tamaño aproximado, la cantidad de baños y el horario o la frecuencia que prefieres." },
        { title: "2. Confirmamos el alcance", copy: "Revisamos prioridades, acceso, horario preferido y los servicios adicionales que deban cotizarse por separado." },
        { title: "3. Coordinamos las visitas", copy: "El equipo sigue las instrucciones acordadas y comunicamos las incidencias relevantes detectadas durante el servicio." },
      ],
      additionalTitle: "Los servicios adicionales se cotizan por separado",
      additionalCopy: "La limpieza profunda, la limpieza postobra, el cuidado de tapicerías y otras tareas extraordinarias no están incluidos automáticamente. Confirmamos su alcance y disponibilidad en cada solicitud.",
      coverageTitle: "Cobertura para oficinas",
      coverageCopy: "Atendemos espacios de trabajo en Punta Cana, Bávaro, Cap Cana, Verón y zonas cercanas dentro de la cobertura de Clean GO. Comparte la ubicación para confirmar la coordinación.",
      finalTitle: "Solicita una cotización de limpieza de oficinas",
      finalCopy: "Cuéntanos sobre el espacio, su ubicación y el horario o la frecuencia que necesitas. Puedes escribirnos por WhatsApp o utilizar el formulario.",
    },
    contact: {
      title: "Hablemos de tu propiedad",
      copy: "Escríbenos para coordinar una limpieza, consultar disponibilidad o solicitar información sobre servicios programados en Punta Cana.",
      formTitle: "Solicita tu cotización",
      formCopy: "Cuéntanos qué tipo de limpieza necesitas y te contactaremos para preparar una cotización.",
      directTitle: "Contacto directo",
      addressLabel: "Dirección",
      fields: {
        name: "Nombre",
        email: "Correo",
        phone: "Teléfono",
        service: "Servicio",
        zone: "Zona o residencial",
        date: "Fecha o frecuencia",
        message: "Mensaje",
      },
      placeholders: {
        name: "Tu nombre",
        email: "tu@email.com",
        phone: "+1 (809) 000-0000",
        zone: "Ej.: Bávaro, Cap Cana",
        date: "Ej.: 15 de diciembre o semanal",
        message: "Cuéntanos qué necesitas",
      },
    },
    pages: {
      home: {
        title: "Clean GO | Limpieza profesional en Punta Cana",
        description: "Servicios de limpieza profesional en Punta Cana para Airbnb, villas, apartamentos y cuidado general de propiedades.",
        heroEyebrow: "Servicios de limpieza en Punta Cana",
        heroTitle: "Limpieza profesional para Airbnb, villas y apartamentos en Punta Cana",
        heroCopy: "Una marca local creada para atraer clientes, dar confianza y mantener tu propiedad lista para impresionar.",
      },
      services: {
        title: "Servicios de limpieza en Punta Cana | Clean GO",
        description: "Servicios de limpieza en Punta Cana para Airbnb, villas, apartamentos, propiedades postobra, áreas comunes y oficinas.",
        heroEyebrow: "Servicios",
        heroTitle: "Servicios de limpieza para alojamientos, viviendas y propiedades administradas",
        heroCopy: "Desde la presentación de la propiedad hasta su cuidado recurrente, adaptamos cada cotización al espacio y al apoyo que necesitas.",
      },
      airbnbService: {
        title: "Limpieza de Airbnb en Punta Cana | Clean GO",
        description: "Limpieza de Airbnb y alquileres vacacionales en Punta Cana, Bávaro y Cap Cana, con preparación para huéspedes, inspección y reportes coordinados.",
        heroEyebrow: "Limpieza de Airbnb y alquileres vacacionales",
        heroTitle: "Limpieza de Airbnb en Punta Cana",
        heroCopy: "Limpieza y preparación entre reservas, coordinada con propietarios y administradores según las necesidades de cada alojamiento.",
      },
      villaService: {
        title: "Limpieza de villas y apartamentos en Punta Cana | Clean GO",
        description: "Limpieza puntual o recurrente de villas y apartamentos en Punta Cana, Bávaro y Cap Cana, incluidas visitas durante ausencias prolongadas del propietario.",
        heroEyebrow: "Limpieza de villas y apartamentos",
        heroTitle: "Limpieza de villas y apartamentos en Punta Cana",
        heroCopy: "Limpiezas puntuales o recurrentes para propietarios, residentes y administradores, coordinadas según el uso de cada propiedad.",
      },
      officeService: {
        title: "Limpieza de oficinas en Punta Cana | Clean GO",
        description: "Limpieza de oficinas y espacios de trabajo en Punta Cana y Bávaro: superficies, pisos, baños, cristales y áreas compartidas, con horarios acordados para cada espacio.",
        heroEyebrow: "Limpieza de oficinas",
        heroTitle: "Limpieza de oficinas en Punta Cana",
        heroCopy: "Limpieza para oficinas y espacios de trabajo compartidos, con alcance, horario y frecuencia acordados después de revisar cada espacio.",
      },
      coverage: {
        title: "Cobertura en Punta Cana | Clean GO",
        description: "Cobertura local de limpieza en Punta Cana, Bávaro, Cap Cana y Verón para Airbnb, villas, apartamentos y propiedades.",
        heroEyebrow: "Cobertura",
        heroTitle: "Cobertura local de limpieza en Punta Cana y zonas cercanas",
        heroCopy: "Nos enfocamos en zonas estratégicas para ofrecer mejor tiempo de respuesta, coordinación sencilla y una experiencia superior.",
      },
      about: {
        title: "Sobre Clean GO | Empresa de limpieza en Punta Cana",
        description: "Conoce Clean GO y nuestro enfoque de limpieza confiable para Airbnb, villas, apartamentos y cuidado de propiedades en Punta Cana.",
        heroEyebrow: "Nosotros",
        heroTitle: "Una marca local creada para dar tranquilidad a propietarios y anfitriones",
        heroCopy: "Clean GO nace para ayudar a que cada propiedad se vea más limpia, mejor cuidada y más confiable desde la primera impresión.",
      },
      contact: {
        title: "Contacto Clean GO | Limpieza en Punta Cana",
        description: "Contacta a Clean GO para solicitar una cotización personalizada de limpieza residencial, vacacional o de propiedades en Punta Cana.",
        heroEyebrow: "Contacto",
        heroTitle: "Cuéntanos sobre tu propiedad",
        heroCopy: "Déjanos saber qué tipo de apoyo necesitas y te ayudaremos a coordinar el siguiente paso ideal.",
      },
      privacy: {
        title: "Política de privacidad | Clean GO Punta Cana",
        description: "Conoce cómo Clean GO Punta Cana utiliza datos de contacto y analítica y cómo gestionar el consentimiento y las solicitudes de privacidad.",
        heroEyebrow: "Privacidad",
        heroTitle: "Política de privacidad",
        heroCopy: "Conoce qué información utilizamos, para qué la usamos y cómo gestionar tu consentimiento de analítica o contactarnos sobre privacidad.",
      },
    },
  },
};

export function t(locale: Locale) {
  return dictionaries[locale];
}

const generalWhatsappMessage: Record<Locale, string> = {
  en: "Hello, Clean GO. I'd like a cleaning quote.\n\nProperty type:\nArea or residential complex:\nApproximate date:",
  es: "Hola, Clean GO. Quisiera cotizar un servicio de limpieza.\n\nTipo de propiedad:\nZona o residencial:\nFecha aproximada:"
};

const serviceWhatsappMessages: Partial<Record<ServiceId, Record<Locale, string>>> = {
  "airbnb-cleaning": {
    en: "Hello, Clean GO. I'd like an Airbnb cleaning quote.\n\nArea or residential complex:\nApproximate date:",
    es: "Hola, Clean GO. Quisiera cotizar limpieza de Airbnb.\n\nZona o residencial:\nFecha aproximada:"
  },
  "villa-apartment-cleaning": {
    en: "Hello, Clean GO. I'd like a villa or apartment cleaning quote.\n\nArea or residential complex:\nApproximate date:",
    es: "Hola, Clean GO. Quisiera cotizar limpieza de villa o apartamento.\n\nZona o residencial:\nFecha aproximada:"
  },
  "office-cleaning": {
    en: "Hello, Clean GO. I'd like an office cleaning quote.\n\nArea or building:\nApproximate size:\nPreferred schedule or frequency:",
    es: "Hola, Clean GO. Quisiera cotizar limpieza de oficina.\n\nZona o edificio:\nTamaño aproximado:\nHorario o frecuencia preferida:"
  }
};

export function getWhatsappUrl(locale: Locale, service?: ServiceId) {
  const message = (service && serviceWhatsappMessages[service]?.[locale]) || generalWhatsappMessage[locale];
  const number = siteSettings.whatsappNumber.replace(/^\+/, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getPath(locale: Locale, route: RouteKey) {
  const slug = routeSlugs[route][locale];
  if (locale === "en") return slug ? `/${slug}/` : "/";
  return slug ? `/es/${slug}/` : "/es/";
}

export function localeAlternates(route: RouteKey) {
  return {
    en: `${siteSettings.url}${getPath("en", route)}`,
    es: `${siteSettings.url}${getPath("es", route)}`,
  };
}
