/**
 * Una fila de una tabla de catálogo de la BBDD (cat_dieta, cat_tipo_agua, familia…).
 * El "id" es el que hay que enviar a la API; el "nombre" es lo que se muestra.
 */
export interface ItemCatalogo {
  id: number;
  codigo: string;
  nombre: string;
}

export interface Familia extends ItemCatalogo {
  idTipoOrganismo: number;     // para mostrar solo las familias de peces, de plantas…
}

export interface TipoOrganismo extends ItemCatalogo {
  icono: string;
}

/** Valor de un ion-range con dos tiradores. */
export interface RangoDoble {
  lower: number;
  upper: number;
}
