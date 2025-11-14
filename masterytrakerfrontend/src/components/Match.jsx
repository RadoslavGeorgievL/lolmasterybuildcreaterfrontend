import React, { useEffect, useState } from 'react';
import { fetchSpellsFromDb, fetchRunesFromDb } from '../apis/loldataApi'; 

export default function MatchCard({ match, userPuuid }) {
  const {
    matchId,
    you,
    participants,
    duration = '30:56',
    version = '15.12.1',
    win = you.win,
    gameMode = 'Ranked Solo'
  } = match;

  const [spells, setSpells] = useState({});
  const [runes, setRunes] = useState({});

  const team1 = participants.slice(0, 5);
  const team2 = participants.slice(5, 10);

  const isWin = win === true;
  const bgColor = isWin ? 'bg-blue-900' : 'bg-red-900';
  const sideColor = isWin ? 'text-blue-300' : 'text-red-300';
  const label = isWin ? 'Win' : 'Lose';

  useEffect(() => {
    const loadStaticData = async () => {
      try {
        const [spellsData, runesData] = await Promise.all([
          fetchSpellsFromDb(),
          fetchRunesFromDb()
        ]);

        const spellMap = {};
        spellsData.forEach(s => { spellMap[s.id] = s.name; });

        const runeMap = {};
        runesData.forEach(r => { runeMap[r.id] = r.icon; });

        setSpells(spellMap);
        setRunes(runeMap);
      } catch (err) {
        console.error('Failed to load spell/rune data:', err);
      }
    };

    loadStaticData();
  }, []);

  const renderItems = (p) => {
    const itemIds = [p.item0, p.item1, p.item2, p.item3, p.item4, p.item5, p.item6];
    return (
      <div className="flex gap-[2px]">
        {itemIds.map((id, idx) =>
          id ? (
            <img
              key={idx}
              src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${id}.png`}
              alt={`item-${id}`}
              className="w-6 h-6 rounded"
            />
          ) : (
            <div key={idx} className="w-6 h-6 bg-gray-800 rounded" />
          )
        )}
      </div>
    );
  };

  const renderSpell = (id) => {
    const name = spells[id];
    if (!name) return null;
    return (
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${name}.png`}
        alt={name}
        className="w-5 h-5 object-contain"
      />
    );
  };

  const renderRune = (id) => {
    const icon = runes[id];
    if (!icon) return null;
    return (
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/img/${icon}`}
        alt={`rune-${id}`}
        className="w-5 h-5 object-contain"
      />
    );
  };

  const renderTeam = (team) => (
    <div className="flex flex-col gap-[1px] text-xs">
      {team.map((p) => (
        <div
          key={p.puuid}
          className={`flex items-center gap-1 ${p.puuid === userPuuid ? 'font-bold text-white' : 'text-gray-300'}`}
        >
          <img
            src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${p.championName}.png`}
            alt={p.championName}
            className="w-4 h-4 rounded"
          />
          <span className="truncate max-w-[100px]" title={p.summonerName}>
            {p.summonerName}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`rounded-md p-2 flex justify-between items-center gap-2 mb-2 ${bgColor} text-white`}>
      <div className="w-[110px] rounded-md p-2 text-xs flex flex-col items-start">
        <div className={`${sideColor} font-semibold text-sm`}>{gameMode}</div>
        <div className={`${sideColor} mt-1`}>{label} · {duration}</div>
      </div>

      <div className="flex items-center gap-3 flex-grow">
        <img
          src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${you.championName}.png`}
          alt={you.championName}
          className="w-12 h-12 rounded"
        />

        <div className="flex flex-col gap-[2px]">
          <div className="flex gap-[2px]">
            {renderSpell(you.spell1)}
            {renderSpell(you.spell2)}
          </div>
          <div className="flex gap-[2px]">
            {renderRune(you.rune1)}
            {renderRune(you.rune2)}
          </div>
        </div>

        <div className="text-center">
          <div className="text-sm font-semibold">
            {you.kills}/<span className="text-red-400">{you.deaths}</span>/{you.assists}
          </div>
          <div className="text-xs text-gray-400">
            {((you.kills + you.assists) / Math.max(1, you.deaths)).toFixed(2)} KDA
          </div>
        </div>

        <div>{renderItems(you)}</div>
      </div>

      <div className="flex gap-6 pr-2">
        {renderTeam(team1)}
        {renderTeam(team2)}
      </div>
    </div>
  );
}
