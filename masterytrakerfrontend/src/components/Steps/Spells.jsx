import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function SpellsStep({
  selectedSpells,
  onChange,
  title,
  onTitleChange,
}) {
  const [version, setVersion] = useState(null);
  const [spells, setSpells] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('http://localhost:8080/api/lol-data/spells/db')
      .then(async ({ data }) => {
        setVersion(data.version);

        const riotData = await fetch(
          `https://ddragon.leagueoflegends.com/cdn/${data.version}/data/en_US/summoner.json`
        ).then(res => res.json());

        const list = Object.entries(data.spells)
          .map(([id, keyName]) => ({
            id: Number(id),
            keyName,
          }))
          .filter(sp => riotData.data[sp.keyName]?.modes?.includes('CLASSIC') || riotData.data[sp.keyName]?.maps?.['11']);

        setSpells(list);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load spells');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-4">Loading spells…</p>;
  if (error) return <p className="text-error text-center py-4">{error}</p>;

  function toggleSpell(id) {
    const exists = selectedSpells.includes(id);
    let next;
    if (exists) next = selectedSpells.filter(x => x !== id);
    else if (selectedSpells.length < 2) next = [...selectedSpells, id];
    else next = [selectedSpells[1], id];
    onChange(next);
  }

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Enter build name…"
        className="input input-bordered w-full"
        value={title}
        onChange={e => onTitleChange(e.target.value)}
      />

      <div className="grid grid-cols-4 gap-4">
        {spells.map(sp => {
          const isSel = selectedSpells.includes(sp.id);
          const imgSrc = `https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${sp.keyName}.png`;
          return (
            <div
              key={sp.id}
              className={`card p-2 cursor-pointer text-center ${
                isSel ? 'border-2 border-purple-500 ring-1 ring-purple-300' : 'border-transparent'
              }`}
              onClick={() => toggleSpell(sp.id)}
            >
              <img src={imgSrc} alt={sp.keyName} className="mx-auto mb-1 w-12 h-12" />
              <p className="text-sm">{sp.keyName}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
