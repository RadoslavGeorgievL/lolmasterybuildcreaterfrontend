import React, { useEffect, useState } from 'react';
import { fetchRunesFromDb } from '../../apis/loldataApi';

export default function RunesStep({ primaryRunes, secondaryRunes, onChangePrimary, onChangeSecondary }) {
  const [version, setVersion] = useState(null);
  const [runeMeta, setRuneMeta] = useState([]);
  const [trees, setTrees] = useState([]);
  const [primaryPath, setPrimaryPath] = useState(null);
  const [secondaryPath, setSecondaryPath] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRunesFromDb()
      .then(({ version, runes }) => {
        setVersion(version);
        setRuneMeta(runes); 
        return fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/runesReforged.json`);
      })
      .then(res => res.json())
      .then(setTrees)
      .catch(() => setError('Failed to load runes'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-4">Loading runes…</p>;
  if (error) return <p className="text-error text-center py-4">{error}</p>;

  const pickPath = id => {
    if (primaryPath == null) setPrimaryPath(id);
    else if (secondaryPath == null && id !== primaryPath) setSecondaryPath(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex space-x-6">
        {trees.map(tree => (
          <div key={tree.id} className="flex flex-col items-center">
            <img
              src={`https://ddragon.leagueoflegends.com/cdn/img/${tree.icon}`}
              alt={tree.name}
              className={`w-12 h-12 rounded-full cursor-pointer border-2 p-1 ${
                tree.id === primaryPath
                  ? 'border-red-500'
                  : tree.id === secondaryPath
                    ? 'border-yellow-400'
                    : 'border-transparent'
              }`}
              onClick={() => pickPath(tree.id)}
            />
            <span className="text-xs mt-1">{tree.name}</span>
          </div>
        ))}
      </div>

      {primaryPath && (
        <div>
          <h3 className="font-semibold text-lg mb-2">Primary Path</h3>
          <div className="grid grid-cols-4 gap-4">
            {trees
              .find(t => t.id === primaryPath)
              .slots.map((slot, slotIdx) => {
                const existing = slot.runes
                  .map(r => r.id)
                  .find(id => primaryRunes.includes(id));

                return (
                  <div key={slotIdx} className="space-y-1">
                    {slot.runes.map(rune => (
                      <div
                        key={rune.id}
                        className="flex flex-col items-center"
                        onClick={() => {
                          if (existing && existing !== rune.id) {
                            onChangePrimary(existing);
                          }
                          onChangePrimary(rune.id);
                        }}
                      >
                        <img
                          src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
                          alt={rune.name}
                          className={`w-10 h-10 rounded cursor-pointer ${
                            primaryRunes.includes(rune.id)
                              ? 'ring-2 ring-red-500'
                              : ''
                          }`}
                        />
                        <span className="text-[10px] text-center">{rune.name}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {secondaryPath && (
        <div>
          <h3 className="font-semibold text-lg mb-2">Secondary Path</h3>
          <div className="max-h-60 overflow-y-auto border border-base-300 rounded p-2">
            <div className="grid grid-cols-4 gap-4">
              {trees
                .find(t => t.id === secondaryPath)
                .slots.map((slot, slotIdx) => {
                  const isPickable = slotIdx >= 1 && slotIdx <= 3;
                  const existing = slot.runes
                    .map(r => r.id)
                    .find(id => secondaryRunes.includes(id));

                  return (
                    <div key={slotIdx} className="space-y-1">
                      {slot.runes.map(rune => (
                        <div
                          key={rune.id}
                          className="flex flex-col items-center"
                          onClick={() => {
                            if (!isPickable) return;
                            if (existing && existing !== rune.id) {
                              onChangeSecondary(existing);
                            }
                            if (
                              secondaryRunes.includes(rune.id) ||
                              secondaryRunes.length < 2
                            ) {
                              onChangeSecondary(rune.id);
                            }
                          }}
                        >
                          <img
                            src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
                            alt={rune.name}
                            className={`w-10 h-10 rounded cursor-pointer ${
                              secondaryRunes.includes(rune.id)
                                ? 'ring-2 ring-yellow-400'
                                : slotIdx === 0
                                  ? 'opacity-40'
                                  : ''
                            }`}
                          />
                          <span className="text-[10px] text-center">{rune.name}</span>
                        </div>
                      ))}
                    </div>
                  );
                })}
            </div>
          </div>
          <p className="text-xs text-base-content/50 mt-1">
            (pick exactly two runes, one from any two of tiers 2–4)
          </p>
        </div>
      )}
    </div>
  );
}
