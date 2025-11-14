// src/pages/AdminPage.jsx
import React, { useState } from 'react';
import { authHeader } from '../apis/authHeader';
import {
  fetchChamps,
  fetchItemsLive,
  fetchRunes,
  fetchSpells
} from '../apis/loldataApi';

export default function AdminPage() {
  const [userId, setUserId] = useState('');
  const [delMsg, setDelMsg] = useState(null);
  const [delErr, setDelErr] = useState(null);

  const [champMsg, setChampMsg] = useState(null);
  const [champErr, setChampErr] = useState(null);

  const [itemMsg, setItemMsg] = useState(null);
  const [itemErr, setItemErr] = useState(null);

  const [runeMsg, setRuneMsg] = useState(null);
  const [runeErr, setRuneErr] = useState(null);

  const [spellMsg, setSpellMsg] = useState(null);
  const [spellErr, setSpellErr] = useState(null);

  // DELETE user
  const handleDelete = async () => {
    setDelMsg(null); setDelErr(null);
    try {
      const res = await fetch(`http://localhost:8080/api/users/${userId}`, {
        method: 'DELETE',
        headers: authHeader(),
      });
      if (res.status === 204) setDelMsg(`User ${userId} deleted.`);
      else if (res.status === 404) setDelErr(`User ${userId} not found.`);
      else if ([401, 403].includes(res.status)) setDelErr('Not authorized.');
      else {
        const txt = await res.text();
        setDelErr(`Error ${res.status}: ${txt}`);
      }
    } catch (e) {
      setDelErr(e.message);
    }
  };

  const handleLoadChamps = async () => {
    setChampMsg(null); setChampErr(null);
    try {
      const { version, loaded } = await fetchChamps();
      setChampMsg(`Champs v${version}: ${loaded} loaded`);
    } catch (e) {
      setChampErr(e.message || 'Failed to load champions.');
    }
  };

  const handleLoadItems = async () => {
  setItemMsg(null); setItemErr(null);
  try {
    const { version, loaded } = await fetchItemsLive(); 
    setItemMsg(`Items v${version}: ${loaded} loaded`);
  } catch (e) {
    setItemErr(e.message || 'Failed to load items.');
  }
};

  const handleLoadRunes = async () => {
    setRuneMsg(null); setRuneErr(null);
    try {
      const runes = await fetchRunes();
      setRuneMsg(`Runes: ${runes.length} loaded`);
    } catch (e) {
      setRuneErr(e.message || 'Failed to load runes.');
    }
  };

  const handleLoadSpells = async () => {
    setSpellMsg(null); setSpellErr(null);
    try {
      const spells = await fetchSpells();
      setSpellMsg(`Spells v${spells.length} loaded`);
    } catch (e) {
      setSpellErr(e.message || 'Failed to load spells.');
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto space-y-6">
      <h1 className="text-3xl font-bold">🔒 Admin Dashboard</h1>

      <div className="space-y-2">
        <label className="block">User ID to delete:</label>
        <input
          type="number"
          value={userId}
          onChange={e => setUserId(e.target.value)}
          className="w-full border rounded p-2"
        />
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete User
        </button>
        {delMsg && <p className="text-green-600">{delMsg}</p>}
        {delErr && <p className="text-red-600">{delErr}</p>}
      </div>

      <hr />

      <div className="space-y-2">
        <button
          onClick={handleLoadChamps}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Load Champions
        </button>
        {champMsg && <p className="text-green-600">{champMsg}</p>}
        {champErr && <p className="text-red-600">{champErr}</p>}
      </div>

      <div className="space-y-2">
        <button
          onClick={handleLoadItems}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Load Items
        </button>
        {itemMsg && <p className="text-green-600">{itemMsg}</p>}
        {itemErr && <p className="text-red-600">{itemErr}</p>}
      </div>

      <div className="space-y-2">
        <button
          onClick={handleLoadRunes}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Load Runes
        </button>
        {runeMsg && <p className="text-green-600">{runeMsg}</p>}
        {runeErr && <p className="text-red-600">{runeErr}</p>}
      </div>

      <div className="space-y-2">
        <button
          onClick={handleLoadSpells}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Load Spells
        </button>
        {spellMsg && <p className="text-green-600">{spellMsg}</p>}
        {spellErr && <p className="text-red-600">{spellErr}</p>}
      </div>
    </div>
  );
}
