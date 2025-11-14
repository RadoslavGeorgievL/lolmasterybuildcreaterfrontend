import React, { useState } from 'react';
import ChatBox from '../components/ChatBox';

const CHANNELS = [
  { name: 'Riot Games', id: 'riotgames' },
  { name: 'LCK', id: 'drututt' },
  { name: 'LEC', id: 'lec' },
  { name: 'LPL', id: 'lpl' },
  { name: 'Caedrel', id: 'caedrel' },
];

export default function Stream() {
  const [channel, setChannel] = useState('riotgames');

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body flex flex-col lg:flex-row gap-6">
          <div className="lg:w-48 w-full">
            <div className="text-center font-bold text-lg mb-4">Watch Channel</div>
            <div className="flex flex-col gap-2">
              {CHANNELS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => setChannel(ch.id)}
                  className={`btn btn-sm ${ch.id === channel ? 'btn-primary' : 'btn-outline'}`}
                >
                  {ch.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="aspect-video w-full">
              <iframe
                src={`https://player.twitch.tv/?channel=${channel}&parent=localhost`}
                height="100%"
                width="100%"
                allowFullScreen
                frameBorder="0"
                title={`Watching ${channel}`}
                className="rounded-box w-full h-full"
              ></iframe>
            </div>

            <ChatBox key={channel} channel={channel} />
          </div>
        </div>
      </div>
    </div>
  );
}
