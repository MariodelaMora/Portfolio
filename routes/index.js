const express = require('express');
const router = express.Router();

const miPerfil = {
  nombre: "Mario de la Mora Martínez",
  ubicacion: "Oviedo, Asturias",
  correo: "mariodelamoram@gmail.com",
  titular: "Software Engineer | Backend Enthusiast",
  githubPersonal: "https://github.com/MariodelaMora",
  githubEstudiante: "https://github.com/uo281860",
  // ... dentro de tu objeto miPerfil en routes/index.js ...

  // ... dentro de tu objeto miPerfil en routes/index.js ...

  proyectos: [
    {
      titulo: "Social Party App",
      descripcion: "Red social móvil para gestión de eventos locales con arquitectura MVVM.",
      detalles: [
        "Sistema de amistades y perfiles de usuario.",
        "Gestión de asistencia a eventos en tiempo real.",
        "Persistencia de datos y autenticación con Firebase."
      ],
      tecnologias: ["Kotlin", "Android SDK", "Firebase"],
      tipo: "Mobile",
      github: "https://github.com/MariodelaMora"
    },
    {
      titulo: "Tactical Shooter 3D (Unreal Engine)",
      descripcion: "Minijuego de disparos en primera persona inspirado en mecánicas de Counter-Strike.",
      detalles: [
        "Implementación de lógica de disparo y colisiones.",
        "IA enemiga básica con árboles de comportamiento.",
        "Sistema de objetivos: plantado y desactivación de bomba."
      ],
      tecnologias: ["Unreal Engine 5", "C++", "Blueprints"],
      tipo: "Game Dev",
      github: "https://github.com/MariodelaMora"
    },
    {
      titulo: "2D Arcade Engine (C++)",
      descripcion: "Desarrollo de un videojuego de plataformas desde cero aplicando Programación Orientada a Objetos.",
      detalles: [
        "Gestión del ciclo de vida del juego (Game Loop).",
        "Lógica de colisiones y recolección de ítems.",
        "Gestión de recursos y renderizado de sprites."
      ],
      tecnologias: ["C++", "POO", "STL"],
      tipo: "Low Level",
      github: "https://github.com/uo281860"
    },
    {
      titulo: "Enterprise Gym Manager",
      descripcion: "Sistema integral de gestión de centros deportivos desarrollado bajo metodologías ágiles (SCRUM).",
      detalles: [
        "Desarrollo colaborativo: Gestión de ramas y control de versiones con Git.",
        "Integración de APIs: Implementación de servicios meteorológicos externos para sugerencias de actividades.",
        "Capa de Persistencia: Diseño y gestión de base de datos relacional para usuarios, reservas y horarios.",
        "Lógica de Negocio: Sistema de validación de conflictos en reservas y gestión de sesiones seguras."
      ],
      tecnologias: ["Java", "SQL", "Scrum", "REST APIs"],
      tipo: "Team Project",
      github: "https://github.com/uo281860"
    },
    {
      titulo: "Custom OS Kernel (C)",
      descripcion: "Diseño y desarrollo de un núcleo de sistema operativo básico.",
      detalles: [
        "Gestión de interrupciones de hardware y software.",
        "Control de ciclos de reloj y sincronización de procesos.",
        "Implementación de controladores básicos de Entrada/Salida (I/O).",
        "Manejo de memoria a bajo nivel."
      ],
      tecnologias: ["C", "Ensamblador", "Arquitectura de Computadores"],
      tipo: "Low Level",
      github: "https://github.com/uo281860"
    },
    {
      titulo: "Data Structures Engine (C#)",
      descripcion: "Implementación desde cero de estructuras de datos fundamentales para optimización de memoria.",
      detalles: [
        "Desarrollo de listas enlazadas, pilas y colas sin librerías externas.",
        "Gestión eficiente de punteros y referencias en .NET.",
        "Análisis de complejidad algorítmica (Big O)."
      ],
      tecnologias: ["C#", ".NET", "Algoritmia"],
      tipo: "Foundations",
      github: "https://github.com/uo281860"
    },
    {
      titulo: "Modern Booking System (React + Node)",
      descripcion: "Plataforma de reservas de alto rendimiento con arquitectura SPA.",
      detalles: [
        "Desarrollo de API RESTful escalable con Node.js y Express.",
        "Interfaz dinámica y reactiva construida con React.",
        "Gestión de estado global y consumo de servicios asíncronos.",
        "Estado: En desarrollo activo."
      ],
      tecnologias: ["React", "Node.js", "REST API", "MongoDB/SQL"],
      tipo: "Fullstack",
      estado: "In Progress",
      github: "https://github.com/MariodelaMora"
    },
    {
      titulo: "Enterprise Facility Manager (Spring Boot)",
      descripcion: "Aplicación web robusta para la gestión de instalaciones deportivas con control de acceso.",
      detalles: [
        "Sistema de autenticación y autorización (RBAC) con roles de Socio y Admin.",
        "Gestión de reservas, horarios y disponibilidad en tiempo real.",
        "Desarrollo colaborativo en equipo siguiendo estándares de industria.",
        "Arquitectura basada en Spring Framework y persistencia con JPA."
      ],
      tecnologias: ["Spring Boot", "Java", "Thymeleaf/React", "MySQL"],
      tipo: "Backend/Web",
      github: "https://github.com/uo281860"
    },
    {
      titulo: "Sentiment Analysis Engine (Python)",
      descripcion: "Desarrollo de un modelo de Procesamiento de Lenguaje Natural para clasificar críticas de cine.",
      detalles: [
        "Entrenamiento de modelos basados en datasets de opiniones reales.",
        "Implementación de lógica de comparación léxica y limpieza de datos (Stopwords, Tokenización).",
        "Predicción de polaridad (positivo/negativo) con alta precisión.",
        "Uso de estructuras de datos optimizadas para el procesamiento de texto."
      ],
      tecnologias: ["Python", "NLP", "Machine Learning Concepts"],
      tipo: "Data Science / AI",
      github: "https://github.com/MariodelaMora"
    }
  ],
}

habilidades: [
  "Desarrollo Fullstack (React, Node.js, Spring Boot)",
  "Lenguajes: Java, Python, C, C++, C#, Kotlin, JavaScript",
  "Bases de Datos: SQL (MySQL, PostgreSQL), JDBC, JPA",
  "Ingeniería: POO, Estructuras de Datos, Arquitectura de SO",
  "Herramientas: Git, GitHub, SCRUM, Metodologías Ágiles",
  "IA: Procesamiento de Lenguaje Natural (NLP)"
],

router.get('/', (req, res) => {
  res.render('index', { user: miPerfil });
});

module.exports = router;