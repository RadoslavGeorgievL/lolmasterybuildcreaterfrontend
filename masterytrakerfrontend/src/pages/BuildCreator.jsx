// src/pages/BuildCreator.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import ChampStep from '../components/Steps/Champ';
import RunesStep from '../components/Steps/Runes';
import ItemsStep from '../components/Steps/Items';
import SpellsStep from '../components/Steps/Spells';
import { createBuild } from '../apis/buildApi';

export default function BuildCreator() {
  const navigate = useNavigate();                   
  const [step, setStep] = useState(1);
  const [championId, setChampionId] = useState(null);
  const [primaryRuneIds, setPrimaryRuneIds] = useState([]);
  const [secondaryRuneIds, setSecondaryRuneIds] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedSpells, setSelectedSpells] = useState([]);
  const [buildTitle, setBuildTitle] = useState('');

  const labels = ['Champion', 'Runes', 'Items', 'Spells'];

  const canNext = () => {
    if (step === 1) return championId != null;
    if (step === 2) return primaryRuneIds.length === 4 && secondaryRuneIds.length === 2;
    if (step === 3) return selectedItems.length > 0;
    if (step === 4) return selectedSpells.length > 0 && buildTitle.trim() !== '';
    return true;
  };

  const handleNext = () => {
    if (step < 4 && canNext()) setStep(s => s + 1);
  };
  const handleBack = () => {
    if (step > 1) setStep(s => s - 1);
  };

  const handleSave = () => {
    const creatorId = parseInt(Cookies.get('userId'), 10);
    createBuild({
  creatorId,
  championId,
  title: buildTitle,
  itemIds: selectedItems,
  primaryRuneIds,
  secondaryRuneIds,
  spellIds: selectedSpells,
})
  .then(resp => {
    alert(`✔️ Build ${resp.id} created!`);
    navigate(`/builds`);  
  })
  .catch(err => alert(`❌ ${err.message}`));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <ChampStep selectedChampion={championId} onSelect={setChampionId} />;
      case 2:
        return (
          <RunesStep
            primaryRunes={primaryRuneIds}
            secondaryRunes={secondaryRuneIds}
            onChangePrimary={id =>
              setPrimaryRuneIds(ids =>
                ids.includes(id)
                  ? ids.filter(x => x !== id)
                  : ids.length < 4
                  ? [...ids, id]
                  : ids
              )
            }
            onChangeSecondary={id =>
              setSecondaryRuneIds(ids =>
                ids.includes(id)
                  ? ids.filter(x => x !== id)
                  : ids.length < 2
                  ? [...ids, id]
                  : ids
              )
            }
          />
        );
      case 3:
        return (
          <ItemsStep
            selectedItems={selectedItems}
            onAdd={id =>
              setSelectedItems(arr =>
                arr.length < 6 && !arr.includes(id) ? [...arr, id] : arr
              )
            }
            onRemove={id => setSelectedItems(arr => arr.filter(x => x !== id))}
            onReorder={(o, n) =>
              setSelectedItems(arr => {
                const a = [...arr];
                const [m] = a.splice(o, 1);
                a.splice(n, 0, m);
                return a;
              })
            }
          />
        );
      case 4:
        return (
          <SpellsStep
            selectedSpells={selectedSpells}
            onChange={setSelectedSpells}
            title={buildTitle}
            onTitleChange={setBuildTitle}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-auto p-6">
        {renderStep()}
      </div>

      <div className="border-t bg-base-200 p-4 flex items-center justify-between">
        <button className="btn" onClick={handleBack} disabled={step === 1}>
          Back
        </button>
        <ul className="steps steps-horizontal">
          {labels.map((lbl, i) => (
            <li key={i} className={`step ${step > i ? 'step-primary' : ''}`}>
              {lbl}
            </li>
          ))}
        </ul>
        {step < 4 ? (
          <button className="btn btn-primary" onClick={handleNext} disabled={!canNext()}>
            Next
          </button>
        ) : (
          <button className="btn btn-success" onClick={handleSave} disabled={!canNext()}>
            Save Build
          </button>
        )}
      </div>
    </div>
  );
}
