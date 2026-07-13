import { useMemo, useState } from 'react';
import type { Cargo, Item } from '../types';
import { NIVELES } from '../data/seed';

interface Props {
  cargos: Cargo[];
  items: Item[];
}

export default function CargosView({ cargos, items }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedCargo = useMemo(
    () => cargos.find((c) => c.id === selectedId) ?? null,
    [cargos, selectedId]
  );

  const assignedItems = useMemo(() => {
    if (!selectedCargo) return [];
    const idSet = new Set(selectedCargo.itemIds);
    return items.filter((i) => idSet.has(i.id));
  }, [selectedCargo, items]);

  return (
    <div className="view">
      <header className="view-header">
        <h1>Cargos</h1>
        <p>Explora los niveles jerárquicos y selecciona un cargo para ver sus acciones, logros, resultados clave y KPIs asignados.</p>
      </header>

      <div className="cargos-columns">
        {NIVELES.map((nivel) => {
          const cargosNivel = cargos.filter((c) => c.nivel === nivel.key);
          return (
            <div className="cargos-column" key={nivel.key}>
              <div className="cargos-column-head" style={{ background: nivel.color }}>
                <span>{nivel.label}</span>
                <span className="cargos-column-count">{cargosNivel.length}</span>
              </div>
              <div className="cargos-column-body">
                {cargosNivel.length === 0 && (
                  <div className="empty-hint">Sin cargos en este nivel</div>
                )}
                {cargosNivel.map((c) => (
                  <button
                    key={c.id}
                    className={`cargo-chip ${selectedId === c.id ? 'active' : ''}`}
                    onClick={() => setSelectedId(c.id)}
                  >
                    <span>{c.nombre}</span>
                    <span className="cargo-chip-badge">{c.itemIds.length}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selectedCargo && (
        <div className="detail-overlay" onClick={() => setSelectedId(null)}>
          <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
            <div className="detail-panel-head">
              <div>
                <div className="detail-panel-nivel" style={{ color: nivelInfoColor(selectedCargo.nivel) }}>
                  {nivelLabel(selectedCargo.nivel)}
                </div>
                <h2>{selectedCargo.nombre}</h2>
              </div>
              <button className="icon-btn" onClick={() => setSelectedId(null)}>✕</button>
            </div>

            {assignedItems.length === 0 ? (
              <div className="empty-state">
                <p>Este cargo aún no tiene acciones asignadas.</p>
                <p className="muted">Ve a la sección <strong>Asignar</strong> para vincular acciones, logros, resultados clave y KPIs a este cargo.</p>
              </div>
            ) : (
              <div className="item-card-list">
                {assignedItems.map((it) => (
                  <div className="item-card" key={it.id}>
                    <div className="item-card-row">
                      <span className="item-card-label">Acción</span>
                      <span>{it.accion}</span>
                    </div>
                    <div className="item-card-row">
                      <span className="item-card-label">Logro</span>
                      <span>{it.logro}</span>
                    </div>
                    <div className="item-card-row">
                      <span className="item-card-label">Resultado clave</span>
                      <span>{it.resultadoClave}</span>
                    </div>
                    <div className="item-card-row">
                      <span className="item-card-label">KPI</span>
                      <span>{it.kpi}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function nivelLabel(key: Cargo['nivel']) {
  return NIVELES.find((n) => n.key === key)?.label ?? key;
}
function nivelInfoColor(key: Cargo['nivel']) {
  return NIVELES.find((n) => n.key === key)?.color ?? '#333';
}
