import axios from 'axios';
import { authHeader } from './authHeader';

const BASE = 'http://localhost:8080/api/comments';

export async function addComment(req) {
  const { data } = await axios.post(BASE, req, { headers: authHeader() });
  return data;
}

export async function getCommentsByBuildId(buildId) {
  const { data } = await axios.get(`${BASE}/build/${buildId}`);
  return data;
}

export async function deleteComment(id) {
  await axios.delete(`${BASE}/${id}`, { headers: authHeader() });
}
