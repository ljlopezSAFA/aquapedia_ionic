/**
 * Lo que la API espera en POST /api/v1/especies y PUT /api/v1/especies/{id}
 * (el mismo JSON que en Postman).
 *
 * No es lo mismo que el modelo "Especie" que usan las pantallas: aquí los catálogos van
 * por id (idFamilia, idDieta…) porque así los guarda la BBDD.
 *
 * Los campos de cada subtipo son opcionales: solo se envían los del tipo elegido.
 */
export interface EspecieRequest {
  // ── Comunes (tabla especie) ──────────────────────────────
  idTipoOrganismo: number | null;      // 1 PEZ · 2 PLANTA · 3 INVERTEBRADO
  nombreComun: string;
  nombreCientifico: string;
  slug: string;
  descripcion: string;
  temperaturaMin: number | null;
  temperaturaMax: number | null;
  phMin: number | null;
  phMax: number | null;
  ghMin: number | null;
  ghMax: number | null;
  khMin: number | null;
  khMax: number | null;
  publicada: boolean;
  fuentes: string | null;
  idFamilia: number | null;
  idTipoAgua: number;
  idDificultad: number;
  idCreadoPor: number | null;
  idsBiotopos: number[];

  // ── Peces (tabla especie_pez) ────────────────────────────
  tamanoMaximoCm?: number | null;          // también invertebrados
  esperanzaVidaAnos?: number | null;       // también invertebrados
  volumenMinimoL?: number | null;          // también invertebrados
  largoMinimoAcuarioCm?: number | null;
  idDieta?: number | null;                 // también invertebrados
  idTemperamento?: number | null;          // también invertebrados
  idNivelNado?: number | null;
  esCardumen?: boolean;
  tamanoMinimoGrupo?: number | null;       // también invertebrados
  comePlantas?: boolean;                   // también invertebrados
  comeInvertebrados?: boolean;
  esSaltador?: boolean;
  idTipoReproduccion?: number | null;
  idDificultadReproduccion?: number | null;
  dimorfismoSexual?: string | null;
  notasReproduccion?: string | null;
  idEstadoConservacion?: number | null;

  // ── Plantas (tabla especie_planta) ───────────────────────
  idTipoPlantado?: number | null;
  idPosicion?: number | null;
  idRequerimientoLuz?: number | null;
  requiereCo2?: boolean;
  idTasaCrecimiento?: number | null;
  alturaMinCm?: number | null;
  alturaMaxCm?: number | null;
  colorPredominante?: string | null;
  requiereAbonoRaiz?: boolean;
  puedeCultivarseEmersa?: boolean;
  metodoPropagacion?: string | null;

  // ── Invertebrados (tabla especie_invertebrado) ───────────
  idGrupo?: number | null;
  sensibleCobre?: boolean;
  seReproduceAguaDulce?: boolean;
  notasMuda?: string | null;
}
