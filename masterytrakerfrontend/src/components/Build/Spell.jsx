export default function Spell({ spellIds, spells, version }) {
  return (
    <section>
      <h2 className="text-2xl font-bold mt-6">Spells</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-3">
        {spellIds.map(id => {
          const keyName = spells[id];
          const img = keyName
            ? `https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${keyName}.png`
            : null;
          return img ? (
            <div key={id} className="text-center">
              <img src={img} alt={keyName} className="w-12 h-12 mx-auto mb-1 rounded" />
              <p className="font-semibold text-sm">{keyName}</p>
            </div>
          ) : null;
        })}
      </div>
    </section>
  );
}
