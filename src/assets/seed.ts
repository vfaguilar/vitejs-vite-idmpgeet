import raw from './raw-data.json';
import type { Item, Cargo, NivelInfo, NivelKey } from '../types';

// ---- Catálogo de niveles (orden jerárquico, de mayor a menor) ----
export const NIVELES: NivelInfo[] = [
  { key: 'SUPERIOR_ESTRATEGICO', label: 'Superior Estratégico', color: '#7c5cff', colorSoft: '#efeaff' },
  { key: 'SUPERIOR_TACTICO', label: 'Superior Táctico', color: '#1f2f4d', colorSoft: '#e7eaf1' },
  { key: 'INTERMEDIO', label: 'Intermedio', color: '#d63b34', colorSoft: '#fbe7e6' },
  { key: 'INICIAL', label: 'Inicial', color: '#64748b', colorSoft: '#eef1f4' },
];

export function nivelInfo(key: NivelKey): NivelInfo {
  return NIVELES.find((n) => n.key === key) ?? NIVELES[2];
}

// Convierte cualquier variante escrita (con tildes, mayúsculas, typos como
// "SUERIOR TACTICO") en una clave canónica de nivel.
export function normalizeNivel(raw: string): NivelKey {
  const s = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();

  if (s.includes('ESTRATEG')) return 'SUPERIOR_ESTRATEGICO';
  if (s.includes('TACTIC')) return 'SUPERIOR_TACTICO'; // cubre "SUERIOR TACTICO"
  if (s.includes('INICIAL')) return 'INICIAL';
  return 'INTERMEDIO';
}

function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

interface RawAccion {
  Nivel: string;
  'Acción': string;
  Logro: string;
  'Resultado Clave': string;
  KPIs: string;
}

interface RawCargo {
  CARGO: string;
  NIVEL: string;
}

const rawData = raw as { acciones: RawAccion[]; cargos: RawCargo[] };

export const seedItems: Item[] = rawData.acciones.map((a, i) => ({
  id: `item-${i + 1}`,
  nivel: normalizeNivel(a.Nivel),
  accion: a['Acción'],
  logro: a.Logro,
  resultadoClave: a['Resultado Clave'],
  kpi: a.KPIs,
}));

export const seedCargos: Cargo[] = rawData.cargos.map((c, i) => ({
  id: `cargo-${slugify(c.CARGO) || i}`,
  nombre: c.CARGO,
  nivel: normalizeNivel(c.NIVEL),
  itemIds: [],
}));
