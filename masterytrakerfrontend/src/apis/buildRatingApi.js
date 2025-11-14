import axios from 'axios';
import { authHeader } from './authHeader';

const BASE = 'http://localhost:8080/api/ratings';

export async function rateBuild(req) {
  const { data } = await axios.post(BASE, req, { headers: authHeader() });
  return data;
}

export async function getUserRating(buildId, userId) {
  const { data } = await axios.get(`${BASE}/build/${buildId}/user/${userId}`, {
    headers: authHeader(),
  });
  return data;
}

export async function getAverageRating(buildId) {
  const { data } = await axios.get(`${BASE}/build/${buildId}/average`);
  return data;
}
