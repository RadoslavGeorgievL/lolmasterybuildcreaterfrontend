import axios from 'axios';
import { authHeader } from './authHeader';

const BUILD_BASE = 'http://localhost:8080/api/builds';

export async function getAllBuilds() {
  const { data } = await axios.get(BUILD_BASE);
  return data;
}

export async function getBuildById(id) {
  const { data } = await axios.get(`${BUILD_BASE}/${id}`);
  return data;
}

export async function createBuild(req) {
  const { data } = await axios.post(BUILD_BASE, req, { headers: authHeader() });
  return data;
}

export async function updateBuild(id, req) {
  const { data } = await axios.put(`${BUILD_BASE}/${id}`, req, { headers: authHeader() });
  return data;
}

export async function deleteBuild(id) {
  await axios.delete(`${BUILD_BASE}/${id}`, { headers: authHeader() });
}
export async function filterBuilds(req) {
  const { data } = await axios.post('http://localhost:8080/api/builds/filter', req);
  return data;
}
export async function getRecommendedBuilds() {
  const { data } = await axios.get(`${BUILD_BASE}/recommended`);
  return data;
}


