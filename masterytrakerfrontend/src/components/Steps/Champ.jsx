import React, { useEffect, useState } from 'react';
import { FaRandom, FaSearch } from 'react-icons/fa';

const TAGS = ['All', 'Assassin', 'Fighter', 'Mage', 'Marksman', 'Support', 'Tank'];


export default function ChampStep({ selectedChampion, onSelect }) {
  const [champs, setChamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [tagFilter, setTagFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:8080/api/lol-data/champs/db')
      .then(res => res.json())
      .then(({ version }) => {
        fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`)
          .then(res => res.json())
          .then(json => {
            const arr = Object.values(json.data).map(ch => ({
              id: Number(ch.key),
              name: ch.id,
              img: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${ch.id}.png`,
              tags: ch.tags
            }));
            setChamps(arr);
            setLoading(false);
          })
          .catch(() => {
            setError('Failed to load champion data');
            setLoading(false);
          });
      })
      .catch(() => {
        setError('Failed to load version');
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center py-4">Loading champions…</p>;
  if (error)   return <p className="text-error text-center py-4">Error: {error}</p>;

  const filtered = champs
    .filter(ch => {
      const matchName = ch.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchTag = tagFilter === 'All' || ch.tags.includes(tagFilter);
      return matchName && matchTag;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const pickRandom = () => {
    if (!filtered.length) return;
    const { id } = filtered[Math.floor(Math.random() * filtered.length)];
    onSelect(id);
  };

  return (
    <div className="relative">
      <div className="flex justify-end items-center gap-2 mb-4">
        <button onClick={pickRandom} className="btn btn-sm btn-outline flex items-center space-x-1">
          <FaRandom /><span>Random</span>
        </button>
        <div className="form-control">
          <div className="input-group input-group-sm">
            <input
              type="text"
              placeholder="Search champions..."
              className="input input-sm input-bordered flex-1"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="form-control">
          <select className="select select-sm select-bordered" value={tagFilter} onChange={e => setTagFilter(e.target.value)}>
            {TAGS.map(tag => <option key={tag} value={tag}>{tag}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-y-auto" style={{ maxHeight: '65vh' }}>
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-3">
          {filtered.map(ch => {
            const isSelected = selectedChampion === ch.id;
            return (
              <button
                key={ch.id}
                className={`flex flex-col items-center p-1 bg-base-100 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition duration-150 ${isSelected ? 'ring-4 ring-primary' : ''}`}
                onClick={() => onSelect(ch.id)}
              >
                <img src={ch.img} alt={ch.name} className="w-full h-auto object-contain" />
                <span className="text-xs mt-1 truncate w-full text-center font-medium">{ch.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
