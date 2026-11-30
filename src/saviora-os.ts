import { sitePath } from './site';

export const osPath = (path = '') => sitePath('saviora-os/' + path);

export const modules = [
  {
    name: 'Panel admin con IA',
    description: 'Describí el evento en el chat. La IA prepara un borrador para que tu equipo lo revise y edite.',
    summary: 'Borradores de eventos para revisar y editar.',
    monthly: 99,
  },
  {
    name: 'Web',
    description: 'Publicá la página del evento o retiro en tu sitio y vinculala con su inscripción en Reservas.',
    summary: 'Sitio y páginas de eventos con tu marca.',
    monthly: 79,
  },
  {
    name: 'Reservas',
    description: 'Definí fechas, cupos y tarifas. Recibí inscripciones y gestioná cobros, cambios y llegadas.',
    summary: 'Inscripciones, cobros y gestión de reservas.',
    monthly: 149,
  },
] as const;

export const roadmap = [
  {
    name: 'Aulas para retiros',
    monthly: 79,
    description: 'Acompañá a cada participante día a día con prácticas, audios y materiales antes, durante y después del retiro.',
  },
  {
    name: 'Membresías y bonos',
    monthly: 59,
    description: 'Ofrecé beneficios a tu comunidad y bonos para usar en próximos encuentros o experiencias.',
  },
] as const;

export const setupOptions = [
  {
    name: 'Traé tu marca',
    oneTime: 390,
    description: 'Adaptamos la web, el panel y las reservas a tu logo, colores y tipografías.',
  },
  {
    name: 'Creá tu marca desde cero',
    oneTime: 990,
    description: 'Diseñamos el logo, la paleta, las tipografías y la guía de marca. Incluye la configuración.',
  },
] as const;

export const demoSteps = [
  {
    title: 'Panel admin con IA',
    description: 'Describí el retiro y revisá el borrador del contenido antes de publicarlo.',
  },
  {
    title: 'Web',
    description: 'Publicá la página del retiro con tu marca y vinculá su inscripción.',
  },
  {
    title: 'Reservas',
    description: 'Configurá los cupos y reuní inscripciones, cobros y cambios en un mismo panel.',
  },
] as const;

const email = import.meta.env.PUBLIC_SAVIORA_DEMO_EMAIL?.trim() ?? '';
export const guidedDemoEmail = /^[a-z0-9._+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ? email : '';
