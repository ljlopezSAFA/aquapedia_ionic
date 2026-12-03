
export interface TipoOrganismoRef {
  id: number;
  codigo: 'PEZ' | 'PLANTA' | 'INVERTEBRADO';
  nombre: string;
}

export interface FamiliaDato {
  id: number;
  nombre: string;
  descripcion: string | null;
  orden?: string | null;
  tipoOrganismo: TipoOrganismoRef;
}

export interface FamiliaRequest {
  nombre: string;
  orden: string | null;
  idOrganismo: number;                // el id del tipo, no el objeto
  descripcion: string | null;
}

export interface FiltroFamilias {
  nombre: string;
  orden: string;
  idTipo: number | null;     // null = todos los tipos
}
