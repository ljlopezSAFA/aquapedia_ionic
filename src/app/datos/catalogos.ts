

// Catálogos copiados del script de la BBDD (script_acuarofiliadb.sql).
// ¡Los ids tienen que coincidir con los de tu BBDD! Si añades filas allí, añádelas aquí.
// Más adelante se pueden pedir a la API en lugar de tenerlos escritos.

import {Familia, ItemCatalogo, TipoOrganismo} from "../modelos/catalogo";

/** Ids de cat_tipo_organismo, para no escribir números sueltos en el código. */
export const TIPO = { PEZ: 1, PLANTA: 2, INVERTEBRADO: 3 } as const;

export const TIPOS_ORGANISMO: TipoOrganismo[] = [
  { id: 1, codigo: 'PEZ', nombre: 'Pez', icono: 'fish-outline' },
  { id: 2, codigo: 'PLANTA', nombre: 'Planta', icono: 'leaf-outline' },
  { id: 3, codigo: 'INVERTEBRADO', nombre: 'Invertebrado', icono: 'bug-outline' },
];

export const TIPOS_AGUA: ItemCatalogo[] = [
  { id: 1, codigo: 'DULCE', nombre: 'Dulce' },
  { id: 2, codigo: 'SALOBRE', nombre: 'Salobre' },
  { id: 3, codigo: 'MARINA', nombre: 'Marina' },
];

export const DIFICULTADES: ItemCatalogo[] = [
  { id: 1, codigo: 'FACIL', nombre: 'Fácil' },
  { id: 2, codigo: 'MEDIA', nombre: 'Media' },
  { id: 3, codigo: 'DIFICIL', nombre: 'Difícil' },
  { id: 4, codigo: 'EXPERTO', nombre: 'Experto' },
];

export const FAMILIAS: Familia[] = [
  { id: 1, codigo: 'CHARACIDAE', nombre: 'Characidae', idTipoOrganismo: 1 },
  { id: 2, codigo: 'CALLICHTHYIDAE', nombre: 'Callichthyidae', idTipoOrganismo: 1 },
  { id: 3, codigo: 'OSPHRONEMIDAE', nombre: 'Osphronemidae', idTipoOrganismo: 1 },
  { id: 4, codigo: 'CICHLIDAE', nombre: 'Cichlidae', idTipoOrganismo: 1 },
  { id: 5, codigo: 'POECILIIDAE', nombre: 'Poeciliidae', idTipoOrganismo: 1 },
  { id: 6, codigo: 'ATYIDAE', nombre: 'Atyidae', idTipoOrganismo: 3 },
  { id: 7, codigo: 'ARACEAE', nombre: 'Araceae', idTipoOrganismo: 2 },
];

export const BIOTOPOS: ItemCatalogo[] = [
  { id: 1, codigo: 'AMAZONAS', nombre: 'Amazonas - aguas negras' },
  { id: 2, codigo: 'PARANA', nombre: 'Cuenca del Paraná' },
  { id: 3, codigo: 'ARROZALES', nombre: 'Arrozales del Sudeste Asiático' },
  { id: 4, codigo: 'TAIWAN', nombre: 'Arroyos de Taiwán y sur de China' },
  { id: 5, codigo: 'AFRICA_OCC', nombre: 'Ríos de África occidental' },
];

// ── Peces e invertebrados ────────────────────────────────────
export const DIETAS: ItemCatalogo[] = [
  { id: 1, codigo: 'HERBIVORO', nombre: 'Herbívoro' },
  { id: 2, codigo: 'CARNIVORO', nombre: 'Carnívoro' },
  { id: 3, codigo: 'OMNIVORO', nombre: 'Omnívoro' },
  { id: 4, codigo: 'DETRITIVORO', nombre: 'Detritívoro' },
  { id: 5, codigo: 'PLANCTIVORO', nombre: 'Planctívoro' },
];

export const TEMPERAMENTOS: ItemCatalogo[] = [
  { id: 1, codigo: 'PACIFICO', nombre: 'Pacífico' },
  { id: 2, codigo: 'SEMI_AGRESIVO', nombre: 'Semiagresivo' },
  { id: 3, codigo: 'AGRESIVO', nombre: 'Agresivo' },
  { id: 4, codigo: 'TERRITORIAL', nombre: 'Territorial' },
];

export const NIVELES_NADO: ItemCatalogo[] = [
  { id: 1, codigo: 'SUPERFICIE', nombre: 'Superficie' },
  { id: 2, codigo: 'MEDIO', nombre: 'Medio' },
  { id: 3, codigo: 'FONDO', nombre: 'Fondo' },
  { id: 4, codigo: 'TODOS', nombre: 'Todos los niveles' },
];

export const TIPOS_REPRODUCCION: ItemCatalogo[] = [
  { id: 1, codigo: 'OVIPARO_DISPERSOR', nombre: 'Ovíparo dispersor' },
  { id: 2, codigo: 'OVIPARO_ADHERENTE', nombre: 'Ovíparo de huevos adherentes' },
  { id: 3, codigo: 'NIDO_BURBUJAS', nombre: 'Nido de burbujas' },
  { id: 4, codigo: 'INCUBADOR_BUCAL', nombre: 'Incubador bucal' },
  { id: 5, codigo: 'CUEVA', nombre: 'Desovador en cueva' },
  { id: 6, codigo: 'VIVIPARO', nombre: 'Vivíparo' },
  { id: 7, codigo: 'KILLI_ANUAL', nombre: 'Killi anual' },
  { id: 8, codigo: 'NO_REPRODUCIBLE_CAUTIVIDAD', nombre: 'No se reproduce en cautividad' },
];

export const ESTADOS_CONSERVACION: ItemCatalogo[] = [
  { id: 1, codigo: 'NE', nombre: 'No evaluado' },
  { id: 2, codigo: 'DD', nombre: 'Datos insuficientes' },
  { id: 3, codigo: 'LC', nombre: 'Preocupación menor' },
  { id: 4, codigo: 'NT', nombre: 'Casi amenazado' },
  { id: 5, codigo: 'VU', nombre: 'Vulnerable' },
  { id: 6, codigo: 'EN', nombre: 'En peligro' },
  { id: 7, codigo: 'CR', nombre: 'En peligro crítico' },
  { id: 8, codigo: 'EW', nombre: 'Extinto en estado silvestre' },
  { id: 9, codigo: 'EX', nombre: 'Extinto' },
];

// ── Plantas ──────────────────────────────────────────────────
export const TIPOS_PLANTADO: ItemCatalogo[] = [
  { id: 1, codigo: 'TAPIZANTE', nombre: 'Tapizante' },
  { id: 2, codigo: 'ENTERRADA', nombre: 'Enterrada en sustrato' },
  { id: 3, codigo: 'RIZOMA', nombre: 'Rizoma (anclada a decoración)' },
  { id: 4, codigo: 'FLOTANTE', nombre: 'Flotante' },
  { id: 5, codigo: 'MUSGO', nombre: 'Musgo' },
  { id: 6, codigo: 'BULBO', nombre: 'Bulbo / tubérculo' },
  { id: 7, codigo: 'EMERGIDA', nombre: 'Emergida / paludario' },
];

export const POSICIONES_PLANTA: ItemCatalogo[] = [
  { id: 1, codigo: 'DELANTERA', nombre: 'Delantera' },
  { id: 2, codigo: 'MEDIA', nombre: 'Zona media' },
  { id: 3, codigo: 'TRASERA', nombre: 'Trasera (fondo)' },
  { id: 4, codigo: 'SUPERFICIE', nombre: 'Superficie' },
];

export const NIVELES_LUZ: ItemCatalogo[] = [
  { id: 1, codigo: 'BAJA', nombre: 'Baja' },
  { id: 2, codigo: 'MEDIA', nombre: 'Media' },
  { id: 3, codigo: 'ALTA', nombre: 'Alta' },
];

export const TASAS_CRECIMIENTO: ItemCatalogo[] = [
  { id: 1, codigo: 'MUY_LENTA', nombre: 'Muy lenta' },
  { id: 2, codigo: 'LENTA', nombre: 'Lenta' },
  { id: 3, codigo: 'MEDIA', nombre: 'Media' },
  { id: 4, codigo: 'RAPIDA', nombre: 'Rápida' },
];

// ── Invertebrados ────────────────────────────────────────────
export const GRUPOS_INVERTEBRADO: ItemCatalogo[] = [
  { id: 1, codigo: 'GAMBA', nombre: 'Gamba' },
  { id: 2, codigo: 'CANGREJO', nombre: 'Cangrejo' },
  { id: 3, codigo: 'CANGREJO_RIO', nombre: 'Cangrejo de río' },
  { id: 4, codigo: 'CARACOL', nombre: 'Caracol' },
  { id: 5, codigo: 'BIVALVO', nombre: 'Bivalvo' },
  { id: 6, codigo: 'OTRO', nombre: 'Otro' },
];
