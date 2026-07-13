import type { View } from '../App';

interface Props {
  view: View;
  onChange: (v: View) => void;
  totalItems: number;
}

const NAV: { key: View; label: string; icon: string; hint: string }[] = [
  { key: 'cargos', label: 'Cargos', icon: '🗂️', hint: 'Ver cargos y sus asignaciones' },
  { key: 'modificacion', label: 'Modificación', icon: '✏️', hint: 'Crear, editar o eliminar' },
  { key: 'asignar', label: 'Asignar', icon: '🔗', hint: 'Asignar a cargos' },
];

export default function Sidebar({ view, onChange, totalItems }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">GC</div>
        <div>
          <div className="sidebar-brand-title">Gestión de</div>
          <div className="sidebar-brand-title strong">Competencias</div>
        </div>
      </div>

      <div className="sidebar-section-label">Navegación</div>
      <nav className="sidebar-nav">
        {NAV.map((n) => (
          <button
            key={n.key}
            className={`sidebar-nav-item ${view === n.key ? 'active' : ''}`}
            onClick={() => onChange(n.key)}
            title={n.hint}
          >
            <span className="sidebar-nav-icon">{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-stat">
          <span className="sidebar-stat-num">{totalItems}</span>
          <span>acciones registradas</span>
        </div>
      </div>
    </aside>
  );
}
