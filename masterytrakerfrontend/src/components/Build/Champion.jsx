import React from 'react';

export default function Champion({ name, imgUrl, username }) {
  return (
    <div className="flex items-center space-x-6">
      {imgUrl ? (
        <img
          src={imgUrl}
          alt={name || 'Champion'}
          className="w-32 h-32 rounded-xl shadow-lg"
          onError={(e) => {
            e.target.style.display = 'none'; // hide broken image
          }}
        />
      ) : (
        <div className="w-32 h-32 bg-base-300 rounded-xl flex items-center justify-center text-sm text-gray-400">
          No Image
        </div>
      )}

      <div>
        <p className="text-2xl font-semibold">
          Champion: {name || <span className="text-gray-400 italic">Unknown</span>}
        </p>
        <p className="text-md text-gray-500">
          Created by: {username || <span className="italic text-gray-400">Unknown</span>}
        </p>
      </div>
    </div>
  );
}
