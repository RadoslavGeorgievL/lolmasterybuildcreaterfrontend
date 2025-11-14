import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SurchButton from '../components/ButtonSurch';
import {
  fetchPuuid,
  fetchProfileByPuuid,
  fetchMastery,
  fetchMatchHistory
} from '../apis/accountsApi';
import Match from '../components/Match'; 
import '../style/ProfilePage.css';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const query = useQuery();
  const serverCode = query.get('serverCode');
  const gameName = query.get('gameName');
  const tagLine = query.get('tagLine');

  const [profile, setProfile] = useState(null);
  const [masteryList, setMasteryList] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loadingMastery, setLoadingMastery] = useState(true);
  const [loadingMatches, setLoadingMatches] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setError('');
        setLoadingMastery(true);
        setLoadingMatches(true);

        const puuid = await fetchPuuid({ serverCode, gameName, tagLine });
        const prof = await fetchProfileByPuuid(puuid);
        setProfile({ ...prof, puuid }); 

        const mastery = await fetchMastery({ serverCode, puuid, count: 3 });
        setMasteryList(mastery);

        const matchData = await fetchMatchHistory({ serverCode, puuid, count: 2 });
        setMatches(matchData);
      } catch (e) {
        console.error('Error loading data:', e);
        setError(e.message || 'An error occurred');
      } finally {
        setLoadingMastery(false);
        setLoadingMatches(false);
      }
    };

    loadData();
  }, [serverCode, gameName, tagLine]);

  if (error) return <div className="error">{error}</div>;
  if (!profile) return <div className="loading">Loading profile...</div>;

  const displayName = gameName;
  const displayTag = tagLine;
  const [tier] = profile.soloRank.split(' ');
  const tierKey = tier.toUpperCase();
  const rankIcon = `/assets/ranks/${tierKey}.png`;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={profile.iconUrl} alt="Profile Icon" />
        <div className="name-tag">
          {displayName}
          <span>#{displayTag}</span>
        </div>
      </div>

      <div className="rank-section">
        <h3>Ranked Solo/Duo</h3>
        <div className="rank-card">
          {rankIcon && <img src={rankIcon} alt={tierKey} />}
          <div className="details">
            <div className="tier">{profile.soloRank}</div>
            <div className="lp">{profile.leaguePoints ?? '–'} LP</div>
          </div>
        </div>
      </div>

      <div className="mastery-section">
        <h3>Top 3 Champion Mastery</h3>
        {loadingMastery ? (
          <div className="loading">Loading mastery...</div>
        ) : masteryList.length === 0 ? (
          <div className="no-data">No mastery data available.</div>
        ) : (
          <div className="mastery-grid">
            {masteryList.map(({ championName, championLevel, championPoints, imageUrl }) => (
              <div key={championName} className="champion-card">
                <img src={imageUrl} alt={championName} />
                <div className="count">Lvl {championLevel}</div>
                <div className="subcount">{championPoints.toLocaleString()} pts</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="match-history-section">
        <h3>Recent Matches</h3>
        {loadingMatches ? (
          <div className="loading">Loading matches...</div>
        ) : matches.length === 0 ? (
          <div className="no-data">No recent matches available.</div>
        ) : (
          <div className="match-list">
            {matches.map(match => (
              <Match key={match.matchId} match={match} userPuuid={profile.puuid} />
            ))}
          </div>
        )}
      </div>

      <SurchButton isDisabled={false} onClick={() => navigate(-1)}>
        Back
      </SurchButton>
    </div>
  );
}
