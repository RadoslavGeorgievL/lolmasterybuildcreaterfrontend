import React, { useEffect, useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import SortableItem from './SortableItem';

import { fetchItems } from '../../apis/loldataApi'; 

export default function ItemsStep({ selectedItems, onAdd, onRemove, onReorder }) {
  const [allItems, setAllItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [version, setVersion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let v;

    fetch('https://ddragon.leagueoflegends.com/api/versions.json')
      .then(res => res.json())
      .then(versions => {
        v = versions[0];
        setVersion(v);
        return fetchItems(); 
      })
      .then(({ version: backendVersion, items }) => {
        return fetch(`https://ddragon.leagueoflegends.com/cdn/${v}/data/en_US/item.json`)
          .then(res => res.json())
          .then(json => ({ json, dbItems: items, v }));
      })
      .then(({ json, dbItems, v }) => {
        const arr = Object.keys(dbItems)
          .map(idStr => {
            const id = Number(idStr);
            const meta = json.data[idStr];
            return {
              id,
              name: meta?.name || dbItems[id],
              img: `https://ddragon.leagueoflegends.com/cdn/${v}/img/item/${id}.png`,
              meta,
            };
          })
          .filter(d =>
            d.meta?.maps['11'] &&
            d.meta.gold.purchasable &&
            (!d.meta.into || d.meta.into.length === 0) &&
            !['Consumable','Trinket','VisionWard','Ward','Jungle','Support']
              .some(t => d.meta.tags.includes(t)) &&
            !['Doran','Cull','World Atlas']
              .some(s => d.name.includes(s))
          )
          .map(({ id, name, img, meta }) => ({ id, name, img, price: meta.gold.total }));

        setAllItems(arr);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load items');
        setLoading(false);
      });
  }, []);

  const sensors = useSensors(useSensor(PointerSensor));
  function handleDragEnd(evt) {
    const { active, over } = evt;
    if (over && active.id !== over.id) {
      const oldIdx = selectedItems.indexOf(active.id);
      const newIdx = selectedItems.indexOf(over.id);
      onReorder(oldIdx, newIdx);
    }
  }

  if (loading) return <p className="text-center py-4">Loading items…</p>;
  if (error)   return <p className="text-error text-center py-4">{error}</p>;

  const filtered = allItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="p-2">
        <input
          type="text"
          placeholder="Search items..."
          className="input input-sm input-bordered w-full"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-auto p-2">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
          {filtered.map(item => (
            <div
              key={item.id}
              className="cursor-pointer p-2 bg-base-200 rounded flex flex-col items-center"
              onClick={() => onAdd(item.id)}
              data-testid="item-card" 
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-10 h-10 object-contain"
              />
              <span
                className="text-xs mt-1 text-center truncate w-full"
                title={item.name}
              >{item.name}</span>
              <span className="text-[.65rem] font-semibold mt-0.5">{item.price}g</span>
            </div>
          ))}
        </div>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={selectedItems} strategy={verticalListSortingStrategy}>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 p-4 bg-base-200 rounded">
            {[0, 1, 2, 3, 4, 5].map(slotIndex => {
              const itemId = selectedItems[slotIndex];
              const item = allItems.find(x => x.id === itemId);

              return (
                <div key={slotIndex} className="flex flex-col items-center">
                  {item ? (
                    <SortableItem id={item.id} name={item.name} onRemove={onRemove} />
                  ) : (
                    <div className="card w-32 h-36 bg-base-300 flex items-center justify-center text-xs text-base-content/50">
                      Empty
                    </div>
                  )}
                  <span className="mt-2 text-xs text-base-content/70">Slot {slotIndex + 1}</span>
                </div>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
