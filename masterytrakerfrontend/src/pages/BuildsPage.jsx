import { useEffect, useState } from 'react';
import {
  filterBuilds,
  getRecommendedBuilds,
} from '../apis/buildApi';
import { fetchChampsFromDb } from '../apis/loldataApi';
import { getUserById } from '../apis/userApi';
import { Link } from 'react-router-dom';

function BuildsPage() {
  const [builds, setBuilds] = useState([]);
  const [topBuilds, setTopBuilds] = useState([]);
  const [champMap, setChampMap] = useState({});
  const [userMap, setUserMap] = useState({});
  const [ddVersion, setDdVersion] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    title: '',
    championId: '',
    sortBy: '',
  });

  const fetchCreatorName = async (id) => {
    if (userMap[id]) return;
    try {
      const user = await getUserById(id);
      setUserMap((prev) => ({ ...prev, [id]: user.username }));
    } catch {
      setUserMap((prev) => ({ ...prev, [id]: `User #${id}` }));
    }
  };

  useEffect(() => {
    async function load() {
      try {
        const { champs, version } = await fetchChampsFromDb();
        const champEntries = Object.entries(champs).map(([id, name]) => [parseInt(id), name]);
        setChampMap(Object.fromEntries(champEntries));
        setDdVersion(version);
        await Promise.all([applyFilters(), loadRecommendedBuilds()]);
      } catch (err) {
        setError('Failed to load builds');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const loadRecommendedBuilds = async () => {
    try {
      const builds = await getRecommendedBuilds();
      setTopBuilds(builds);
      const userIds = [...new Set(builds.map((b) => b.creatorId))];
      await Promise.all(userIds.map(fetchCreatorName));
    } catch (err) {
      console.error('Failed to load top builds', err);
    }
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      const request = {
        title: filters.title,
        championId: filters.championId ? Number(filters.championId) : null,
        sortBy: filters.sortBy || null,
        order: 'desc',
      };
      const filtered = await filterBuilds(request);
      setBuilds(filtered);
      const userIds = [...new Set(filtered.map((b) => b.creatorId))];
      await Promise.all(userIds.map(fetchCreatorName));
    } catch (err) {
      setError('Failed to apply filters');
    } finally {
      setLoading(false);
    }
  };

  const getChampImage = (name) =>
    `https://ddragon.leagueoflegends.com/cdn/${ddVersion}/img/champion/${name.replace(/\s+/g, '')}.png`;

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center text-error mt-10">{error}</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-center">All Builds</h1>

      {topBuilds.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-center">🔥 Top Builds</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topBuilds.map((build, index) => {
              const champName = champMap[build.championId];
              const champImage = champName ? getChampImage(champName) : null;
              const creatorName = userMap[build.creatorId] || `User #${build.creatorId}`;

              return (
                <div
                  key={build.id}
                  className="card bg-base-100 shadow-lg border border-yellow-400"
                >
                  <div className="card-body p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      {champImage && (
                        <img
                          src={champImage}
                          alt={champName}
                          className="w-10 h-10 rounded-full border"
                        />
                      )}
                      <div>
                        <h3 className="font-bold">{build.title}</h3>
                        <p className="text-sm text-gray-500">
                          {champName || 'Unknown'} by <span className="font-semibold">{creatorName}</span>
                        </p>
                      </div>
                    </div>
                    <div className="card-actions justify-end">
                      <Link to={`/build/${build.id}`} className="btn btn-sm btn-warning">
                        View Build
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mb-6 bg-base-200 p-4 rounded shadow space-y-4">
        <h2 className="text-xl font-semibold">Filter Builds</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            id="titleFilter"
            name="title"
            type="text"
            placeholder="Filter by title"
            className="input input-bordered w-full"
            value={filters.title}
            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
          />

          <select
            id="championFilter"
            name="championId"
            className="select select-bordered w-full"
            value={filters.championId}
            onChange={(e) => setFilters({ ...filters, championId: e.target.value })}
          >
            <option value="">All Champions</option>
            {Object.entries(champMap).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>

          <select
            id="sortFilter"
            name="sortBy"
            className="select select-bordered w-full"
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
          >
            <option value="">Sort by</option>
            <option value="DATE">Date</option>
            <option value="RATING">Rating</option>
            <option value="TITLE">Title</option>
          </select>

          <button className="btn btn-primary w-full" onClick={applyFilters}>
            Apply Filters
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {builds.map((build) => {
          const champName = champMap[build.championId];
          const champImage = champName ? getChampImage(champName) : null;
          const creatorName = userMap[build.creatorId] || `User #${build.creatorId}`;

          return (
            <div
              key={build.id}
              className="flex items-center justify-between bg-base-200 shadow-md rounded-lg p-4"
            >
              <div className="flex items-center space-x-4">
                {champImage && (
                  <img
                    src={champImage}
                    alt={champName}
                    className="w-12 h-12 rounded-full"
                  />
                )}
                <div>
                  <h2 className="text-xl font-semibold">{build.title}</h2>
                  <p className="text-sm text-gray-400">
                    Champion: <span className="font-medium">{champName || 'Unknown'}</span> | Creator:{' '}
                    <span className="font-medium">{creatorName}</span>
                  </p>
                </div>
              </div>
              <Link to={`/build/${build.id}`} className="btn btn-outline btn-sm">
                View
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BuildsPage;
