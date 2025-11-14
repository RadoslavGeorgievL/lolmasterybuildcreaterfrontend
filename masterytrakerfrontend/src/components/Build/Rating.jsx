import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { rateBuild, getUserRating, getAverageRating } from '../../apis/buildRatingApi';

export default function Rating({ buildId }) {
  const [selected, setSelected] = useState(null); 
  const [average, setAverage] = useState(0);
  const userId = Cookies.get('userId');

  useEffect(() => {
    if (!userId) return;

    getAverageRating(buildId)
      .then(setAverage)
      .catch(err => console.error('Avg rating fetch failed', err));

    getUserRating(buildId, userId)
      .then(data => {
        if (data?.rating && data.rating >= 1 && data.rating <= 5) {
          setSelected(data.rating);
        }
      })
      .catch(() => {
      });
  }, [buildId, userId]);

 const handleRate = async value => {
  setSelected(value); 

  try {
    const data = await rateBuild({
      buildId: parseInt(buildId),
      userId: parseInt(userId),
      rating: value,
    });

    if (data?.rating) {
      setSelected(data.rating);
      const avg = await getAverageRating(buildId); 
      setAverage(avg);
    }
  } catch (err) {
    console.error('Rating failed:', err.message);

    if (err.response?.status === 403) {
      alert('Please log in to rate this build.');
      setSelected(null);
    }
  }
};

  return (
    <div className="rating gap-1 flex items-center">
      {[1, 2, 3, 4, 5].map(n => (
        <input
          key={n}
          type="radio"
          name={`rating-${buildId}`}
          className={`mask mask-heart ${
            n === 1
              ? 'bg-red-400'
              : n === 2
              ? 'bg-orange-400'
              : n === 3
              ? 'bg-yellow-400'
              : n === 4
              ? 'bg-lime-400'
              : 'bg-green-400'
          }`}
          aria-label={`${n} star`}
          checked={selected === n}
          onChange={() => handleRate(n)}
        />
      ))}

        Average: {average.toFixed(1)} ★
    </div>
    
  );
}
