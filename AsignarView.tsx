import { useMemo, useState } from 'react';
import type { Cargo, Item } from '../types';
import { NIVELES } from '../data/seed';

interface Props {
  cargos: Cargo[];
  items: Item[];
  onToggleAssignment: (cargoId: string, itemId: string) => void;
}

export default function AsignarView({ cargos, items, onToggleAssignment }: Props) {
  const [selectedCargoId, setSelectedCargoId] = useState<string | null>(cargos[0]?.id ?? null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedCargo = useMemo(
    () => cargos.find((c) => c.id === selectedCargoId) ?? null,
    [cargos, selectedCargoId]
  );

  // Solo se pueden asignar acciones del MISMO nivel que el cargo.
  const itemsDelNivel = useMemo(() => {
    if (!selectedCargo) return [];
    return items.filter((it) => it.nivel === selectedCargo.nivel);
  }, [items, selectedCargo]);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 1400);
  }

  function toggle(itemId: string) {
    if (!selectedCargo) return;
    onToggleAssignment(selectedCargo.id, itemId);
    flash('Guardado');
  }

  return (
    <div className="view">
      <header className="view-header">
        <h1>Asignar</h1>
        <p>Selecciona un cargo y marca las acciones de <strong>su mismo nivel</strong> que le correspondan.</p>
      </header>

      <div className="asignar-layout">
        <div className="asignar-cargos-list">
          {NIVELES.map((nivel) => {
            const cargosNivel = cargos.filter((c) => c.nivel === nivel.key);
            if (cargosNivel.length === 0) return null;
            return (
              <div key={nivel.key} className="asignar-nivel-group">
                <div className="asignar-nivel-label" style={{ color: nivel.color }}>{nivel.label}</div>
                {cargosNivel.map((c) => (
                  <button
                    key={c.id}
                    className={`asignar-cargo-item ${selectedCargoId === c.id ? 'active' : ''}`}
                    onClick={() => setSelectedCargoId(c.id)}
                  >
                    <span>{c.nombre}</span>
                    <span className="cargo-chip-badge">{c.itemIds.length}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>

        <div className="asignar-items-panel">
          {!selectedCargo ? (
            <div className="empty-state"><p>Selecciona un cargo para comenzar.</p></div>
          ) : (
            <>
              <div className="asignar-items-head">
                <div>
                  <div className="detail-panel-nivel" style={{ color: nivelColor(selectedCargo.nivel) }}>
                    {nivelLabel(selectedCargo.nivel)}
                  </div>
                  <h2>{selectedCargo.nombre}</h2>
                </div>
                <div className="asignar-progress">
                  {selectedCargo.itemIds.length} de {itemsDelNivel.length} asignadas
                </div>
              </div>

              {itemsDelNivel.length === 0 ? (
                <div className="empty-state">
                  <p>No hay acciones registradas en el nivel <strong>{nivelLabel(selectedCargo.nivel)}</strong>.</p>
                  <p className="muted">Crea acciones de este nivel en la sección Modificación.</p>
                </div>
              ) : (
                <div className="asignar-item-list">
                  {itemsDelNivel.map((it) => {
                    const checked = selectedCargo.itemIds.includes(it.id);
                    return (
                      <label key={it.id} className={`asignar-item-row ${checked ? 'checked' : ''}`}>
                        <input type="checkbox" checked={checked} onChange={() => toggle(it.id)} />
                        <div>
                          <div className="asignar-item-accion">{it.accion}</div>
                          <div className="asignar-item-meta">
                            <span><strong>Logro:</strong> {it.logro}</span>
                            <span><strong>Resultado clave:</strong> {it.resultadoClave}</span>
                            <span><strong>KPI:</strong> {it.kpi}</span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function nivelLabel(key: Cargo['nivel']) {
  return NIVELES.find((n) => n.key === key)?.label ?? key;
}
function nivelColor(key: Cargo['nivel']) {
  return NIVELES.find((n) => n.key === key)?.color ?? '#333';
}
