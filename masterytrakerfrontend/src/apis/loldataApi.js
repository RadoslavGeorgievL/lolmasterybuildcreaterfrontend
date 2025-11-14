import axios from 'axios';
import { authHeader } from './authHeader';

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/lol-data';

const apiGet = async (path) => {
  const { data } = await axios.get(`${BASE}${path}`, {
    headers: authHeader(),
  });
  return data;
};

// API functions
export async function fetchChamps() {
  return apiGet('/champs');
}

export async function fetchChampsFromDb() {
  return apiGet('/champs/db');
}

export async function fetchItemsLive() {
  return apiGet('/items');
}

export async function fetchItems() {
  return apiGet('/items/db');
}

export async function fetchRunes() {
  return apiGet('/runes');
}

export async function fetchRunesFromDb() {
  return apiGet('/runes/db');
}

export async function fetchSpells() {
  return apiGet('/spells');
}

export async function fetchSpellsFromDb() {
  return apiGet('/spells/db');
}
