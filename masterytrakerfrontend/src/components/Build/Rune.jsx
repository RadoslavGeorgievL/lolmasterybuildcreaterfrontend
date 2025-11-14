export default function Rune({ title, runeIds, runeMeta }) {
  const getRuneData = (id) => {
    for (const tree of runeMeta) {
      for (const slot of tree.slots) {
        for (const rune of slot.runes) {
          if (rune.id === id) return rune;
        }
      }
    }
    return null;
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mt-6">{title}</h2>
      <div className="flex gap-4 mt-3 overflow-x-auto pb-2">
        {runeIds.map(id => {
          const rune = getRuneData(id);
          if (!rune) return null;
          return (
            <div key={id} className="group text-center relative min-w-[80px]">
              <img
                src={`https://ddragon.leagueoflegends.com/cdn/img/${rune.icon}`}
                alt={rune.name}
                className="w-12 h-12 mx-auto mb-1 rounded"
              />
              <p className="font-semibold text-sm">{rune.name}</p>
              <div className="mt-1 text-xs text-gray-300 bg-gray-800 border border-gray-700 rounded p-2 shadow opacity-0 group-hover:opacity-100 transition-opacity max-w-xs mx-auto">
                {rune.longDesc?.replace(/<[^>]+>/g, '') || ''}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
