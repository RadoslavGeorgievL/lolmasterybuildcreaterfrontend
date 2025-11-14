// src/pages/Home.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DropdownRegion from '../components/dropdownregion';
import Surchtextbox from '../components/surchbar';
import SurchButton from '../components/ButtonSurch';

export default function Home() {
  const navigate = useNavigate();
  const [region, setRegion]       = useState('EUN1');
  const [playerName, setPlayerName] = useState('');
  const [playerTag, setPlayerTag]   = useState('');

  const handleSearch = () => {
    if (!playerName || !playerTag) return;
    navigate(
      `/profile?serverCode=${encodeURIComponent(region)}` +
      `&gameName=${encodeURIComponent(playerName)}` +
      `&tagLine=${encodeURIComponent(playerTag)}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-base-200 p-4">
      <h1 className="text-4xl font-bold mb-8">LoL Mastery Build Hub</h1>
      <div className="flex flex-wrap items-center gap-4">
        <DropdownRegion
          selectedRegion={region}
          onRegionChange={setRegion}
          className="select select-bordered"
        />
        <Surchtextbox
          nameValue={playerName}
          onNameChange={setPlayerName}
          tagValue={playerTag}
          onTagChange={setPlayerTag}
        />
        <SurchButton
          isDisabled={!playerName || !playerTag}
          onClick={handleSearch}
          className="btn btn-primary"
        >
          Search
        </SurchButton>
      </div>
    </div>
  );
}
