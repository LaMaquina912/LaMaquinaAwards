export interface Nominado {
  id: string;
  nombre: string;
  subtitulo?: string;
  imagen: string;
  videoUrl?: string;
}

export interface Categoria {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  tipo: "video" | "jugador" | "partido";
  nominados: Nominado[];
}

export const CATEGORIAS: Categoria[] = [
  {
    id: "gol-del-ano",
    slug: "gol-del-ano",
    titulo: "Gol del Año",
    descripcion: "El mejor tanto de la temporada 2026.",
    tipo: "video",
    nominados: [
      {
        id: "gol-correa-independiente",
        nombre: "Correa vs. Independiente",
        subtitulo: "Ángel Correa",
        imagen: "/images/nominados/gol-correa-independiente.png",
        videoUrl: "",
      },
      {
        id: "gol-driussi-racing",
        nombre: "Driussi vs. Racing",
        subtitulo: "Sebastián Driussi",
        imagen: "/images/nominados/gol-driussi-racing.png",
        videoUrl: "",
      },
      {
        id: "gol-galvan-ind-rivadavia",
        nombre: "Galván vs. Independiente Rivadavia",
        subtitulo: "Tomás Galván",
        imagen: "/images/nominados/gol-galvan-ind-rivadavia.png",
        videoUrl: "",
      },
      {
        id: "gol-quintero-gimnasia",
        nombre: "Juanfer Quintero vs. Gimnasia",
        subtitulo: "Juan Fernando Quintero",
        imagen: "/images/nominados/gol-quintero-gimnasia.png",
        videoUrl: "",
      },
    ],
  },
  {
    id: "asistencia-del-ano",
    slug: "asistencia-del-ano",
    titulo: "Asistencia del Año",
    descripcion: "El mejor pase gol de la temporada 2026.",
    tipo: "video",
    nominados: [
      {
        id: "asis-quintero-acuna",
        nombre: "Juanfer Quintero a Acuña",
        subtitulo: "vs. San Lorenzo",
        imagen: "/images/nominados/asis-quintero-acuna.png",
        videoUrl: "",
      },
      {
        id: "asis-correa-almada",
        nombre: "Correa a Almada",
        subtitulo: "vs. Banfield",
        imagen: "/images/nominados/asis-correa-almada.jpg",
        videoUrl: "",
      },
      {
        id: "asis-andrada-correa",
        nombre: "Andrada a Correa",
        subtitulo: "vs. Independiente",
        imagen: "/images/nominados/asis-andrada-correa.jpg",
        videoUrl: "",
      },
      {
        id: "asis-gonzalez-salas",
        nombre: "Facundo González a Salas",
        subtitulo: "vs. Carabobo",
        imagen: "/images/nominados/asis-gonzalez-salas.jpg",
        videoUrl: "",
      },
    ],
  },
  {
    id: "partido-del-ano",
    slug: "partido-del-ano",
    titulo: "Partido del Año",
    descripcion: "El encuentro más memorable del año.",
    tipo: "partido",
    nominados: [
      {
        id: "partido-belgrano",
        nombre: "vs. Belgrano",
        subtitulo: "Temporada 2026",
        imagen: "/images/nominados/partido-belgrano.jpg",
      },
      {
        id: "partido-independiente",
        nombre: "vs. Independiente",
        subtitulo: "Temporada 2026",
        imagen: "/images/nominados/partido-independiente.jpg",
      },
      {
        id: "partido-instituto",
        nombre: "vs. Instituto",
        subtitulo: "Temporada 2026",
        imagen: "/images/nominados/partido-instituto.jpg",
      },
      {
        id: "partido-central",
        nombre: "vs. Rosario Central",
        subtitulo: "Temporada 2026",
        imagen: "/images/nominados/partido-central.jpg",
      },
    ],
  },
  {
    id: "fichaje-del-ano",
    slug: "fichaje-del-ano",
    titulo: "Fichaje del Año",
    descripcion: "La mejor incorporación de la temporada.",
    tipo: "jugador",
    nominados: [
      { id: "fichaje-otamendi", nombre: "Nicolás Otamendi", imagen: "/images/nominados/otamendi.png" },
      { id: "fichaje-andrada", nombre: "Tobías Andrada", imagen: "/images/nominados/andrada.png" },
      { id: "fichaje-almada", nombre: "Thiago Almada", imagen: "/images/nominados/almada.png" },
      { id: "fichaje-correa", nombre: "Ángel Correa", imagen: "/images/nominados/correa.png" },
    ],
  },
  {
    id: "revelacion-del-ano",
    slug: "revelacion-del-ano",
    titulo: "Revelación del Año",
    descripcion: "El jugador que sorprendió en 2026.",
    tipo: "jugador",
    nominados: [
      { id: "rev-beltran", nombre: "Santiago Beltrán", imagen: "/images/nominados/beltran.png" },
      { id: "rev-espindola", nombre: "Santiago Espíndola", imagen: "/images/nominados/espindola.png" },
      { id: "rev-andrada", nombre: "Tobías Andrada", imagen: "/images/nominados/andrada.png" },
      { id: "rev-galvan", nombre: "Tomás Galván", imagen: "/images/nominados/galvan.png" },
    ],
  },
  {
    id: "decepcion-del-ano",
    slug: "decepcion-del-ano",
    titulo: "Decepción del Año",
    descripcion: "El rendimiento que quedó por debajo de lo esperado.",
    tipo: "jugador",
    nominados: [
      { id: "dec-subiabre", nombre: "Ian Subiabre", imagen: "/images/nominados/subiabre.png" },
      { id: "dec-salas", nombre: "Salas", imagen: "/images/nominados/salas.png" },
      { id: "dec-paez", nombre: "Kendry Páez", imagen: "/images/nominados/paez.png" },
      { id: "dec-castano", nombre: "Kevin Castaño", imagen: "/images/nominados/castano.png" },
    ],
  },
  {
    id: "peor-jugador-del-ano",
    slug: "peor-jugador-del-ano",
    titulo: "Peor Jugador del Año",
    descripcion: "El nivel más flojo de la temporada 2026.",
    tipo: "jugador",
    nominados: [
      { id: "peor-martinez-quarta", nombre: "Lucas Martínez Quarta", imagen: "/images/nominados/martinez-quarta.png" },
      { id: "peor-borre", nombre: "Rafael Santos Borré", imagen: "/images/nominados/borre.png" },
      { id: "peor-arambarri", nombre: "Mauro Arambarri", imagen: "/images/nominados/arambarri.png" },
      { id: "peor-bustos", nombre: "Fabricio Bustos", imagen: "/images/nominados/bustos.png" },
    ],
  },
  {
    id: "mejor-jugador",
    slug: "mejor-jugador",
    titulo: "Mejor Jugador del Año",
    descripcion: "La categoría principal de LaMaquinaAwards 2026.",
    tipo: "jugador",
    nominados: [
      { id: "mvp-beltran", nombre: "Santiago Beltrán", imagen: "/images/nominados/beltran.png" },
      { id: "mvp-acuna", nombre: "Marcos Acuña", imagen: "/images/nominados/acuna.png" },
      { id: "mvp-montiel", nombre: "Gonzalo Montiel", imagen: "/images/nominados/montiel.png" },
      { id: "mvp-otamendi", nombre: "Nicolás Otamendi", imagen: "/images/nominados/otamendi.png" },
      { id: "mvp-andrada", nombre: "Tobías Andrada", imagen: "/images/nominados/andrada.png" },
      { id: "mvp-galvan", nombre: "Tomás Galván", imagen: "/images/nominados/galvan.png" },
      { id: "mvp-correa", nombre: "Ángel Correa", imagen: "/images/nominados/correa.png" },
      { id: "mvp-driussi", nombre: "Sebastián Driussi", imagen: "/images/nominados/driussi.png" },
      { id: "mvp-almada", nombre: "Thiago Almada", imagen: "/images/nominados/almada.png" },
    ],
  },
];