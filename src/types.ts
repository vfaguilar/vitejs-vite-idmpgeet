export type NivelKey =
  | 'SUPERIOR_ESTRATEGICO'
  | 'SUPERIOR_TACTICO'
  | 'INTERMEDIO'
  | 'INICIAL';

export interface NivelInfo {
  key: NivelKey;
  label: string;
  color: string;
  colorSoft: string;
}

// Un "Item" agrupa Acción + Logro + Resultado Clave + KPI, todo a un mismo nivel.
export interface Item {
  id: string;
  nivel: NivelKey;
  accion: string;
  logro: string;
  resultadoClave: string;
  kpi: string;
}

export interface Cargo {
  id: string;
  nombre: string;
  nivel: NivelKey;
  itemIds: string[];
}

export interface AppData {
  items: Item[];
  cargos: Cargo[];
}
