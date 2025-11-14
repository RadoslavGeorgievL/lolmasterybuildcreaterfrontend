// src/components/Steps/SortableItem.jsx
import React, { useEffect, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import axios from 'axios';

export default function SortableItem({ id, name, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const [version, setVersion] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/api/lol-data/items/db')
      .then(({ data }) => {
        setVersion(data.version);
      })
      .catch(() => {
        console.error('Failed to load DDragon version for SortableItem');
      });
  }, []);

  if (!version) return null;

  const imgSrc = `https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${id}.png`;

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="card card-compact w-40 bg-base-100 shadow cursor-move"
      {...attributes}
      {...listeners}
    >
      <figure className="p-2">
        <img
          src={imgSrc}
          alt={name}
          onError={e => {
            e.currentTarget.src = imgSrc; 
          }}
        />
      </figure>
      <div className="card-body p-2">
        <h2 className="card-title text-sm">{name}</h2>
        <button
          className="btn btn-xs btn-error mt-2"
          onClick={() => onRemove(id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
