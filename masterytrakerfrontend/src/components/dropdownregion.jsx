// src/components/DropdownRegion.jsx
import React, { useState } from 'react';
import '../style/DropdownRegion.css';

const regions = [
  'BR1',
  'EUN1',
  'EUW1',
  'JP1',
  'KR',
  'LA1',
  'LA2',
  'ME1',
  'NA1',
  'OC1',
  'RU',
  'SG2',
  'TR1',
  'TW2',
  'VN2',
];

const getBroadRegionForPuuid = (serverCode) => {
  switch (serverCode.toUpperCase()) {
    case 'BR1':
    case 'NA1':
    case 'LA1':
    case 'LA2':
      return 'americas';
    case 'EUW1':
    case 'EUN1':
    case 'RU':
    case 'TR1':
      return 'europe';
    case 'KR':
    case 'JP1':
    case 'SG2':
    case 'VN2':
    case 'TW2':
      return 'asia';
    case 'ME1':
      return 'middleeast';
    case 'OC1':
      return 'oceania';
    default:
      return 'Unknown';
  }
};

function DropdownRegion({ selectedRegion, onRegionChange }) {
  const [open, setOpen] = useState(false);

  const handleSelect = (region) => {
    onRegionChange(region);
    setOpen(false);
  };

  const broadRegion = getBroadRegionForPuuid(selectedRegion);

  return (
    <div className="dropdown-region">
      <div className="selected-option" onClick={() => setOpen(!open)}>
        {selectedRegion} ({broadRegion})
      </div>
      {open && (
        <ul className="dropdown-menu">
          {regions.map((region, index) => (
            <li key={index} onClick={() => handleSelect(region)}>
              {region} ({getBroadRegionForPuuid(region)})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DropdownRegion;
