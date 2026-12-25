// Única fuente de contactos, enlaces propios y datos del programa
const instagram = (cuenta) => ({ cuenta: `@${cuenta}`, url: `https://www.instagram.com/${cuenta}` });

export const SITIO = {
  nombre: 'Administrativa Medellín',
  autor: { nombre: 'Santiago Escobar Arias', instagram: instagram('s_escobar__'), github: 'https://github.com/S3scobar', correo: 'saescobara@unal.edu.co' },
  representacion: {
    instagram: instagram('ing_admin_unal'),
    personas: [
      { nombre: 'Qadir Ramirez', cargo: 'Delegado de la carrera', instagram: instagram('qramirezt'), correo: 'qramirez@unal.edu.co' },
    ],
  },
  whatsapp: 'https://chat.whatsapp.com/HsQZqiMk9VHA8iPMY1t3Dk',
  grupos: [
    { id: 'prexia', nombre: 'PREXIA', que: 'Semillero de investigación', instagram: instagram('prexia.un'), buscar: 'prexia|semillero|consultoria',
      texto: 'Semillero del área de Ingeniería Administrativa e Industrial: investigación, consultoría, emprendimiento y comunicación. Organiza el Encuentro Internacional de Semilleros.' },
    { id: 'aneiap', nombre: 'ANEIAP', que: 'Capítulo UNAL Medellín', instagram: instagram('aneiapunalmed'), buscar: 'aneiap|saio',
      texto: 'Asociación Nacional de Estudiantes de Ingeniería Industrial, Administrativa y de Producción: liderazgo, red nacional y conexión con empresas, con su seminario SAIO.' },
    { id: 'unvesting', nombre: 'UNVESTING', que: 'Inversiones y mercado de valores', instagram: instagram('unvesting_'), buscar: 'unvesting|inversion|bolsa',
      texto: 'Para aprender a invertir y entender la bolsa, con acompañamiento de profesores del Departamento de Ingeniería de la Organización.' },
  ],
  programa: {
    nombre: 'Ingeniería Administrativa', titulo: 'Ingeniero(a) Administrador(a)', creditos: 166, semestres: 10, codigoSia: '3528', snies: '125', creacion: 1960,
    contacto: { areaCurricular: 'areasfm_med@unal.edu.co', estudiantes: 'fmcontigo_med@unal.edu.co' },
    enlaces: {
      pagina: 'https://old-minas.medellin.unal.edu.co/formacion/pregrado/ingenieriaadministrativa',
      malla: 'https://old-minas.medellin.unal.edu.co/images/2026/mallas/Malla_Ing_Administrativa_V2.pdf',
      pep: 'https://old-minas.medellin.unal.edu.co/descargas/PEP/PEPIngenieriaAdministrativa.pdf',
      tutorias: 'https://sites.google.com/unal.edu.co/gea-unal-sede-medellin/tutorías',
    },
  },
};
