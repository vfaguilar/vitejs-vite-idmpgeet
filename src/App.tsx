import { useEffect, useState } from 'react';
import type { Item, Cargo } from './types';
import { loadItems, loadCargos, saveItems, saveCargos } from './storage';
import Sidebar from './components/Sidebar';
import CargosView from './components/CargosView';
import ModificacionView from './components/ModificacionView';
import AsignarView from './components/AsignarView';
import './App.css';

export type View = 'cargos' | 'modificacion' | 'asignar';

export default function App() {
  const [view, setView] = useState<View>('cargos');
  const [items, setItems] = useState<Item[]>(() => loadItems());
  const [cargos, setCargos] = useState<Cargo[]>(() => loadCargos());

  useEffect(() => saveItems(items), [items]);
  useEffect(() => saveCargos(cargos), [cargos]);

  function handleAdd(newItem: Omit<Item, 'id'>) {
    const id = `item-${Date.now()}`;
    setItems((prev) => [...prev, { id, ...newItem }]);
  }

  function handleUpdate(id: string, updated: Omit<Item, 'id'>) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { id, ...updated } : it))
    );
  }

  function handleDelete(id: string) {
    setItems((prev) => prev.filter((it) => it.id !== id));
    // Cascada: quitar la referencia de cualquier cargo que la tuviera asignada.
    setCargos((prev) =>
      prev.map((c) => ({
        ...c,
        itemIds: c.itemIds.filter((itemId) => itemId !== id),
      }))
    );
  }

  function handleToggleAssignment(cargoId: string, itemId: string) {
    setCargos((prev) =>
      prev.map((c) => {
        if (c.id !== cargoId) return c;
        const has = c.itemIds.includes(itemId);
        return {
          ...c,
          itemIds: has
            ? c.itemIds.filter((id) => id !== itemId)
            : [...c.itemIds, itemId],
        };
      })
    );
  }

  return (
    <div className="app-shell">
      <Sidebar view={view} onChange={setView} totalItems={items.length} />
      <main className="app-content">
        {view === 'cargos' && <CargosView cargos={cargos} items={items} />}
        {view === 'modificacion' && (
          <ModificacionView
            items={items}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
        {view === 'asignar' && (
          <AsignarView
            cargos={cargos}
            items={items}
            onToggleAssignment={handleToggleAssignment}
          />
        )}
      </main>
    </div>
  );
}
