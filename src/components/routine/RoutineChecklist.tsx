import { useState } from "react";

import { RoutineItem } from "@/types/routine";

type RoutineChecklistProps = {
  title: string;
  items: RoutineItem[];
  onChange: (items: RoutineItem[]) => void;
  disabled?: boolean;
};

export default function RoutineChecklist({
  title,
  items,
  onChange,
  disabled = false,
}: RoutineChecklistProps) {
  const [newItemLabel, setNewItemLabel] = useState("");
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const completedCount = items.filter((item) => item.completed).length;

  const toggleItem = (itemId: string) => {
    if (disabled) return;

    onChange(
      items.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const updateItemLabel = (itemId: string, label: string) => {
    if (disabled) return;

    onChange(
      items.map((item) => (item.id === itemId ? { ...item, label } : item)),
    );
  };

  const finishEditing = () => {
    setEditingItemId(null);
  };

  const addItem = () => {
    if (disabled) return;

    const label = newItemLabel.trim();
    if (!label) return;

    onChange([
      ...items,
      {
        id: `custom-${Date.now()}`,
        label,
        completed: false,
      },
    ]);
    setNewItemLabel("");
  };

  const removeItem = (itemId: string) => {
    if (disabled) return;

    onChange(items.filter((item) => item.id !== itemId));
  };

  const moveDraggedItem = (targetItemId: string) => {
    if (disabled || !draggedItemId || draggedItemId === targetItemId) return;

    const draggedIndex = items.findIndex((item) => item.id === draggedItemId);
    const targetIndex = items.findIndex((item) => item.id === targetItemId);
    if (draggedIndex < 0 || targetIndex < 0) return;

    const reorderedItems = [...items];
    const [draggedItem] = reorderedItems.splice(draggedIndex, 1);
    reorderedItems.splice(targetIndex, 0, draggedItem);
    onChange(reorderedItems);
  };

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-black text-text">{title}</h3>
        <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-black text-text/70">
          {completedCount}/{items.length}
        </span>
      </div>

      <div className="mt-4 grid gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            draggable={!disabled}
            onDragStart={() => setDraggedItemId(item.id)}
            onDragOver={(event) => {
              event.preventDefault();
              moveDraggedItem(item.id);
            }}
            onDragEnd={() => setDraggedItemId(null)}
            className={`grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-2 rounded-md bg-white/[0.06] p-2 text-sm text-text transition hover:bg-white/10 ${
              draggedItemId === item.id ? "opacity-45" : ""
            }`}
          >
            <span
              className={`flex h-8 w-6 items-center justify-center rounded-md text-base text-text/35 ${
                disabled ? "cursor-not-allowed" : "cursor-grab active:cursor-grabbing"
              }`}
              aria-hidden="true"
            >
              ::
            </span>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleItem(item.id)}
              disabled={disabled}
              className="h-5 w-5 accent-primary"
            />
            <input
              type="text"
              value={item.label}
              onChange={(event) => updateItemLabel(item.id, event.target.value)}
              onDoubleClick={() => {
                if (!disabled) setEditingItemId(item.id);
              }}
              onBlur={finishEditing}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === "Escape") {
                  finishEditing();
                }
              }}
              readOnly={disabled || editingItemId !== item.id}
              className={`min-w-0 rounded-md px-2 py-2 text-sm text-text read-only:cursor-default ${
                editingItemId === item.id ? "bg-background/70 ring-1 ring-primary/50" : "bg-transparent"
              } ${
                item.completed ? "text-text/55 line-through" : ""
              }`}
              aria-label={`${title} item aanpassen`}
              title={
                disabled
                  ? "Deze dag kan niet meer aangepast worden"
                  : "Dubbelklik om tekst te bewerken"
              }
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              disabled={disabled}
              className="rounded-md px-2 py-2 text-xs font-black text-text/45 transition hover:bg-white/10 hover:text-text disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-text/45"
              aria-label={`${item.label} verwijderen`}
            >
              Wis
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <input
          type="text"
          value={newItemLabel}
          onChange={(event) => setNewItemLabel(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") addItem();
          }}
          disabled={disabled}
          className="min-w-0 rounded-md border border-white/10 bg-background/70 px-3 py-2 text-sm text-text placeholder:text-text/40 disabled:cursor-not-allowed disabled:opacity-55"
          placeholder="Nieuw routine-item"
        />
        <button
          type="button"
          onClick={addItem}
          disabled={disabled}
          className="rounded-md bg-primary px-3 py-2 text-sm font-black text-white transition hover:bg-primary-shadow disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:bg-primary"
        >
          Toevoegen
        </button>
      </div>
    </section>
  );
}
