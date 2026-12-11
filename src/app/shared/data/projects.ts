import tesla from "../../../assets/img/projects/Tesla/tesla.webp"
import photoDetectionLogin from "../../../assets/img/projects/photoDetection/login.webp"
import photoDetectionhome from "../../../assets/img/projects/photoDetection/home.webp"
import photoDetectionhome1 from "../../../assets/img/projects/photoDetection/home1.webp"
import ticketsHome from "../../../assets/img/projects/Ticket/ticketHome.webp"
import ticketsCreate from "../../../assets/img/projects/Ticket/ticketCreate.webp"
import ticketsList from "../../../assets/img/projects/Ticket/TicketList.webp"
import pucPlayStore from "../../../assets/img/projects/Puc/playStorePuc.webp"
import pucDetail from "../../../assets/img/projects/Puc/detailPuc.webp"
import pucPage from "../../../assets/img/projects/Puc/pucPage.webp"
import ml from "../../../assets/img/projects/ML/image.webp"
import ml1 from "../../../assets/img/projects/ML/image1.webp"
import ml2 from "../../../assets/img/projects/ML/image2.webp"
import ml3 from "../../../assets/img/projects/ML/image3.webp"
import memoryImg from "../../../assets/img/projects/MemoryGame/img.webp"
import memoryImg2 from "../../../assets/img/projects/MemoryGame/img2.webp"
import memoryImg3 from "../../../assets/img/projects/MemoryGame/img3.webp"
import atreveteCover from "../../../assets/img/projects/Atrevete/cover.webp"
import atreveteLobby from "../../../assets/img/projects/Atrevete/lobby.webp"
import atreveteReto from "../../../assets/img/projects/Atrevete/reto.webp"
import atreveteVerdad from "../../../assets/img/projects/Atrevete/verdad.webp"
import atreveteSorteo from "../../../assets/img/projects/Atrevete/sorteo.webp"
import kontaCover from "../../../assets/img/projects/Konta/cover.webp"
import kontaHome from "../../../assets/img/projects/Konta/home.webp"
import kontaMisiones from "../../../assets/img/projects/Konta/misiones.webp"
import kontaTienda from "../../../assets/img/projects/Konta/tienda.webp"
import kontaStats from "../../../assets/img/projects/Konta/stats.webp"
import auraMain from "../../../assets/img/projects/Aura/aura-main.webp"
import type { ProjectsInterface } from "../interfaces/contextInterfaces";

export const projects: ProjectsInterface[] = [
  {
    id: 8,
    title: "Atrévete — Verdad o Reto",
    tecnologies: ["React Native", "Expo SDK 58", "TypeScript", "Zustand", "MMKV", "Reanimated", "Gesture Handler", "FlashList", "AdMob", "EAS Update"],
    img: [atreveteCover, atreveteLobby, atreveteReto, atreveteVerdad, atreveteSorteo],
    git: "https://github.com/desingkuro/partydare",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.kuroprogram.atrevete",
    link: [
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.kuroprogram.atrevete" },
    ],
    description:
      "Juego de fiesta Verdad o Reto publicado en Google Play, con estética arcade nocturno. Incluye mazos Clásico, Picante y Extremo, turnos rotativos con dado animado, cartas con flip 3D y swipe para resolver, háptica y un editor para crear tus propias cartas. Estado con Zustand persistido en MMKV, animaciones en el hilo de UI con Reanimated 4, listas virtualizadas con FlashList, un design system propio basado en tokens y actualizaciones OTA con EAS Update.",
    category: "project",
  },
  {
    id: 9,
    title: "Konta — Finanzas gamificadas",
    tecnologies: ["React Native", "Expo SDK 55", "TypeScript", "SQLite", "MMKV", "Reanimated", "Clean Architecture", "Vitest", "AdMob", "EAS Update"],
    img: [kontaCover, kontaHome, kontaMisiones, kontaTienda, kontaStats],
    git: "https://github.com/desingkuro/Konta",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.yeiler2209.Konta",
    link: [
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.yeiler2209.Konta" },
    ],
    description:
      "App Android de finanzas personales que convierte el registro de gastos e ingresos en un RPG: niveles y XP, logros, misiones semanales, cofres, racha con congelador, boss semanal de gasto y tienda de skins. Es offline-first (SQLite en modo WAL + MMKV), con arquitectura por capas Domain/Data/Presentation, inyección de dependencias manual, tests con Vitest y actualizaciones OTA. Las capturas son recreaciones fieles de la interfaz.",
    category: "project",
  },
  {
    id: 1,
    title: "App PUC — Plan Único de Cuentas",
    tecnologies: ["React Native"],
    img: [pucPlayStore,pucDetail,pucPage],
    git: "https://github.com/desingkuro/puc.git",
    //'link':'https://puc.uptodown.com/android',
    link: [
      { name: "Page", url: "https://puc-app-mobile.netlify.app/" },
      { name: "PlayStore", url: "https://play.google.com/store/apps/details?id=com.yeiler2209.puc&hl=es_CO" },
      { name: "Repositorio", url: "https://github.com/desingkuro/puc" }
    ],
    description:
      "App móvil desarrollada en React Native para consultar cuentas y códigos del Plan Único de Cuentas (PUC). Diseñada para apoyar el aprendizaje de estudiantes de contabilidad.",
    category: "project",
  },
  {
    id: 2,
    title: "FotoMulta",
    description: "Plataforma para administrar y gestionar las infracciones detectadas por cámaras de fotomultas. Permite validar la veracidad de cada infracción, marcarla como verificada o rechazada por el agente de tránsito y administrar el despliegue de cámaras y su asignación.",
    git: "",
    img: [photoDetectionLogin, photoDetectionhome, photoDetectionhome1],
    tecnologies: ["Angular 18", "Module Federation", "Compodoc", "Jest"],
    link: null,
    category: "experience",
    experience: {
      company: "ServiConnect",
      role: "Desarrollador Full-Stack",
      period: "Nov 2023 — Sep 2025",
    },
  },
  {
    id: 3,
    title: "Landing page de Tesla",
    tecnologies: ["Astro", "HTML", "Tailwind", "TypeScript"],
    img: [tesla],
    git: "https://github.com/desingkuro/tesla-landing-copy.git",
    link: [{ name: "Page", url: "https://tesla-landing-copy.netlify.app/", }, { name: "Repo", url: "https://github.com/desingkuro/tesla-landing-copy.git" }],
    description:
      "Landing page inspirada en la página oficial de Tesla, construida con Astro, Tailwind CSS y TypeScript.",
    category: "project",
  },
  {
    id: 4,
    title: "Tickets",
    tecnologies: ["React", "Firebase", "Tailwind", "TypeScript", "Redux"],
    img: [ticketsHome, ticketsCreate, ticketsList],
    git: "",
    link: null,
    description: "Sistema de gestión de tickets desarrollado con React y Firebase. Permite la creación, asignación, seguimiento y cierre de incidencias, con autenticación de usuarios y almacenamiento en tiempo real.",
    category: "experience",
    experience: {
      company: "ServiConnect",
      role: "Desarrollador Full-Stack",
      period: "Nov 2023 — Sep 2025",
    },
  },
  {
    id: 5,
    title: 'Trabajo Final ML — Clasificación de caracteres japoneses',
    tecnologies: ['Python 3.12', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'SciPy', 'OpenCV', 'Jupyter Notebook'],
    img: [ml, ml1, ml2, ml3],
    git: 'https://github.com/desingkuro/ML-Python-Analicis-de-caracteres-japoneses.git',
    link: [{ name: "Repo", url: "https://github.com/desingkuro/ML-Python-Analicis-de-caracteres-japoneses.git" }],
    description: 'Trabajo final de Machine Learning: clasificación de 10 caracteres hiragana a partir de imágenes de 28×28 píxeles. Incluye análisis exploratorio, preprocesamiento y entrenamiento de modelos con Python, TensorFlow y Scikit-learn.',
    category: "project",
  },
  {
    id: 6,
    title: "Memory Game — Rick & Morty",
    tecnologies: ["React", "TypeScript", "CSS Animations", "Rick and Morty API"],
    img: [memoryImg, memoryImg2, memoryImg3],
    git: "https://github.com/desingkuro/Memory-Game.git",
    link: [
      { name: "Page", url: "https://memorygamerickandmorty.netlify.app/" },
      { name: "Repo", url: "https://github.com/desingkuro/Memory-Game.git" }
    ],
    description: "Juego de memoria temático de Rick and Morty. Consume la API pública de la serie para obtener personajes, los voltea aleatoriamente y el jugador debe encontrar las parejas. Incluye animaciones 3D de card-flip, contador de movimientos y temporizador.",
    category: "project",
  },
  {
    id: 7,
    title: "Aura SDDM Manager",
    tecnologies: ["Kotlin", "Compose Multiplatform", "Gradle KTS", "Clean Architecture", "PolicyKit"],
    img: [auraMain],
    git: "https://github.com/desingkuro/Aura-SDDM-Manager.git",
    link: [
      { name: "Repo", url: "https://github.com/desingkuro/Aura-SDDM-Manager" }
    ],
    description: "Aplicación de escritorio para Linux que permite gestionar los fondos de pantalla de SDDM. Importa imágenes y videos, genera miniaturas con ffmpeg, previsualiza el tema con sddm-greeter y aplica el fondo con permisos de administrador mediante pkexec. Incluye respaldos automáticos y restauración de la configuración anterior.",
    category: "project",
  }
];
