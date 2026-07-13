import { useMemo, useState } from 'react';
import type { Item, NivelKey } from '../types';
import { NIVELES } from '../data/seed';

interface Props {
  items: Item[];
  onAdd: (item: Omit<Item, 'id'>) => void;
  onUpdate: (id: string, item: Omit<Item, 'id'>) => void;
  onDelete: (id: string) => void;
}

const emptyForm: Omit<Item, 'id'> = {
  nivel: 'INTERMEDIO',
  accion: '',
  logro: '',
  resultadoClave: '',
  kpi: '',
};

export default function ModificacionView({ items, onAdd, onUpdate, onDelete }: Props) {
  const [filterNivel, setFilterNivel] = useState<NivelKey | 'TODOS'>('TODOS');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Item, 'id'>>(emptyForm);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      const matchNivel = filterNivel === 'TODOS' || it.nivel === filterNivel;
      const q = search.trim().toLowerCase();
      const matchSearch =
        q === '' ||
        it.accion.toLowerCase().includes(q) ||
        it.logro.toLowerCase().includes(q) ||
        it.resultadoClave.toLowerCase().includes(q) ||
        it.kpi.toLowerCase().includes(q);
      return matchNivel && matchSearch;
    });
  }, [items, filterNivel, search]);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }

  function startAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function startEdit(it: Item) {
    setEditingId(it.id);
    setForm({ nivel: it.nivel, accion: it.accion, logro: it.logro, resultadoClave: it.resultadoClave, kpi: it.kpi });
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.accion.trim()) return;
    if (editingId) {
      onUpdate(editingId, form);
      flash('Cambios guardados');
    } else {
      onAdd(form);
      flash('Acción agregada');
    }
    closeForm();
  }

  function handleDelete(it: Item) {
    if (confirm(`¿Eliminar la acción "${it.accion}"? También se quitará de cualquier cargo donde esté asignada.`)) {
      onDelete(it.id);
      flash('Acción eliminada');
    }
  }

  return (
    <div className="view">
      <header className="view-header">
        <h1>Modificación</h1>
        <p>Agrega, edita o elimina acciones, logros, resultados clave y KPIs. Los cambios se guardan automáticamente.</p>
      </header>

      <div className="toolbar">
        <select value={filterNivel} onChange={(e) => setFilterNivel(e.target.value as NivelKey | 'TODOS')}>
          <option value="TODOS">Todos los niveles</option>
          {NIVELES.map((n) => (
            <option key={n.key} value={n.key}>{n.label}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Buscar por acción, logro, resultado clave o KPI..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn-primary" onClick={startAdd}>+ Nueva acción</button>
      </div>

      {toast && <div className="toast">{toast}</div>}

      <div className="item-table">
        <div className="item-table-head">
          <span>Nivel</span>
          <span>Acción</span>
          <span>Logro</span>
          <span>Resultado clave</span>
          <span>KPI</span>
          <span></span>
        </div>
        {filtered.length === 0 && <div className="empty-hint" style={{ padding: 24 }}>No hay resultados.</div>}
        {filtered.map((it) => {
          const nivel = NIVELES.find((n) => n.key === it.nivel)!;
          return (
            <div className="item-table-row" key={it.id}>
              <span>
                <span className="nivel-pill" style={{ background: nivel.colorSoft, color: nivel.color }}>
                  {nivel.label}
                </span>
              </span>
              <span>{it.accion}</span>
              <span>{it.logro}</span>
              <span>{it.resultadoClave}</span>
              <span>{it.kpi}</span>
              <span className="row-actions">
                <button className="icon-btn" onClick={() => startEdit(it)} title="Editar">✏️</button>
                <button className="icon-btn" onClick={() => handleDelete(it)} title="Eliminar">🗑️</button>
              </span>
            </div>
          );
        })}
      </div>

      {showForm && (
        <div className="detail-overlay" onClick={closeForm}>
          <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
            <div className="detail-panel-head">
              <h2>{editingId ? 'Editar acción' : 'Nueva acción'}</h2>
              <button className="icon-btn" onClick={closeForm}>✕</button>
            </div>
            <form className="form" onSubmit={submit}>
              <label>
                Nivel
                <select
                  value={form.nivel}
                  onChange={(e) => setForm({ ...form, nivel: e.target.value as NivelKey })}
                >
                  {NIVELES.map((n) => (
                    <option key={n.key} value={n.key}>{n.label}</option>
                  ))}
                </select>
              </label>
              <label>
                Acción
                <textarea
                  required
                  value={form.accion}
                  onChange={(e) => setForm({ ...form, accion: e.target.value })}
                  rows={2}
                />
              </label>
              <label>
                Logro
                <textarea
                  value={form.logro}
                  onChange={(e) => setForm({ ...form, logro: e.target.value })}
                  rows={2}
                />
              </label>
              <label>
                Resultado clave
                <textarea
                  value={form.resultadoClave}
                  onChange={(e) => setForm({ ...form, resultadoClave: e.target.value })}
                  rows={2}
                />
              </label>
              <label>
                KPI
                <textarea
                  value={form.kpi}
                  onChange={(e) => setForm({ ...form, kpi: e.target.value })}
                  rows={2}
                />
              </label>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={closeForm}>Cancelar</button>
                <button type="submit" className="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
