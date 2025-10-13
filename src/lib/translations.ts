// Translation keys structure
export interface TranslationKeys {
  nav: {
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    description1: string;
    description2: string;
    viewLinkedIn: string;
    viewGitHub: string;
  };
  experience: {
    title: string;
    current: string;
    learnMore: string;
  };
  projects: {
    title: string;
    code: string;
    preview: string;
  };
  contact: {
    title: string;
    description: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: {
    rights: string;
  };
  months: {
    january: string;
    february: string;
    march: string;
    april: string;
    may: string;
    june: string;
    july: string;
    august: string;
    september: string;
    october: string;
    november: string;
    december: string;
  };
}

export type Locale = 'es' | 'en';

export const translations: Record<Locale, TranslationKeys> = {
  es: {
    nav: {
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto'
    },
    hero: {
      greeting: '¡Hola! Soy Jeankarlo Santana',
      description1: 'Soy Ingeniero de Software especializado en el desarrollo de aplicaciones web modernas. Apasionado por crear soluciones end-to-end eficientes y escalables.',
      description2: 'Destaco por mi capacidad de aprendizaje rápido, trabajo en equipo y adaptabilidad a nuevas tecnologías. Experiencia sólida en metodologías ágiles y arquitecturas modernas de software.',
      viewLinkedIn: 'Ver LinkedIn',
      viewGitHub: 'Ver GitHub'
    },
    experience: {
      title: 'Experiencia laboral',
      current: 'Actualmente...',
      learnMore: 'Saber más'
    },
    projects: {
      title: 'Proyectos',
      code: 'Code',
      preview: 'Preview'
    },
    contact: {
      title: 'Contacto',
      description: 'Completa el formulario para ponerte en contacto.',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'Tu email',
      subject: 'Asunto',
      subjectPlaceholder: 'Asunto',
      message: 'Mensaje',
      messagePlaceholder: 'Tu mensaje',
      send: 'Enviar mensaje',
      sending: 'Abriendo correo...',
      success: '¡Se abrió tu cliente de correo! Envía el mensaje para completar.',
      error: 'Error al abrir el correo. Por favor, intenta de nuevo.'
    },
    footer: {
      rights: 'Todos los derechos reservados.'
    },
    months: {
      january: 'enero',
      february: 'febrero',
      march: 'marzo',
      april: 'abril',
      may: 'mayo',
      june: 'junio',
      july: 'julio',
      august: 'agosto',
      september: 'septiembre',
      october: 'octubre',
      november: 'noviembre',
      december: 'diciembre'
    }
  },
  en: {
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Hi! I\'m Jeankarlo Santana',
      description1: 'I\'m a Software Engineer specialized in developing modern web applications. Passionate about creating efficient and scalable end-to-end solutions.',
      description2: 'I stand out for my fast learning ability, teamwork, and adaptability to new technologies. Solid experience in agile methodologies and modern software architectures.',
      viewLinkedIn: 'View LinkedIn',
      viewGitHub: 'View GitHub'
    },
    experience: {
      title: 'Work Experience',
      current: 'Currently...',
      learnMore: 'Learn more'
    },
    projects: {
      title: 'Projects',
      code: 'Code',
      preview: 'Preview'
    },
    contact: {
      title: 'Contact',
      description: 'Fill out the form to get in touch.',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'Your email',
      subject: 'Subject',
      subjectPlaceholder: 'Subject',
      message: 'Message',
      messagePlaceholder: 'Your message',
      send: 'Send message',
      sending: 'Opening email...',
      success: 'Your email client has been opened! Send the message to complete.',
      error: 'Error opening email. Please try again.'
    },
    footer: {
      rights: 'All rights reserved.'
    },
    months: {
      january: 'January',
      february: 'February',
      march: 'March',
      april: 'April',
      may: 'May',
      june: 'June',
      july: 'July',
      august: 'August',
      september: 'September',
      october: 'October',
      november: 'November',
      december: 'December'
    }
  }
} as const;
