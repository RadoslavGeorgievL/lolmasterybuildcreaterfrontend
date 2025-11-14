import { authHeader } from './authHeader';

const BASE = 'http://localhost:8080/api/accounts';

export async function fetchPuuid({ serverCode, gameName, tagLine }) {
  const url = `${BASE}/puuid?serverCode=${encodeURIComponent(serverCode)}&gameName=${encodeURIComponent(gameName)}&tagLine=${encodeURIComponent(tagLine)}`;
  const res = await fetch(url, { headers: authHeader() });
  if (!res.ok) throw new Error(`PUUID fetch failed: ${res.status}`);
  return res.text();
}

export async function fetchProfileByPuuid(puuid) {
  const url = `${BASE}/profile/by-puuid?puuid=${encodeURIComponent(puuid)}`;
  const res = await fetch(url, { headers: authHeader() });
  if (!res.ok) throw new Error(`Profile fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchMastery({ serverCode, puuid, count }) {
  const url = `${BASE}/mastery?serverCode=${encodeURIComponent(serverCode)}&puuid=${encodeURIComponent(puuid)}&count=${count}`;
  const res = await fetch(url, { headers: authHeader() });
  if (!res.ok) {
    console.warn(`Mastery fetch failed: ${res.status}`);
    return [];
  }
  return res.json();
}

export async function fetchMatchHistory({ serverCode, puuid, count = 2 }) {
  const url = `${BASE}/matchhistory?serverCode=${encodeURIComponent(serverCode)}&puuid=${encodeURIComponent(puuid)}&count=${count}`;
  const res = await fetch(url, { headers: authHeader() });
  if (!res.ok) {
    console.warn(`MatchHistory fetch failed: ${res.status}`);
    return [];
  }
  return res.json();
}

