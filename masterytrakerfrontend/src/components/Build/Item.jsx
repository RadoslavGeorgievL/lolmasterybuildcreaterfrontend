export default function Item({ itemIds, itemMeta, items, version }) {
  return (
    <section>
      <h2 className="text-2xl font-bold mt-6">Items</h2>
      <div className="flex gap-4 mt-3 pb-2">
        {itemIds.map(id => {
          const name = itemMeta[id]?.name || items[id] || `Item ${id}`;
          const desc = itemMeta[id]?.description?.replace(/<[^>]+>/g, '') || 'No description';
          const img = `https://ddragon.leagueoflegends.com/cdn/${version}/img/item/${id}.png`;

          return (
            <div key={id} className="group relative min-w-[90px] flex flex-col items-center text-center">
              <img src={img} alt={name} className="w-12 h-12 mb-1 rounded" />
              <p className="text-sm font-semibold text-gray-200 w-full truncate">{name}</p>
              <div className="absolute bottom-[-150%] left-1/2 transform -translate-x-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gray-800 text-gray-200 text-xs p-2 rounded shadow max-w-xs text-left border border-gray-700">
                {desc}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

