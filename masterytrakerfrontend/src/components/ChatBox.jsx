import React, { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { getUserIdentity } from '../utils/sessionIdentity';

export default function ChatBox({ channel }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const scrollRef = useRef(null);
  const clientRef = useRef(null);
  const identity = getUserIdentity();

  if (!identity) {
    return <div className="text-error text-sm">❌ Please log in to use chat.</div>;
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(`chat_${channel}`);
    setMessages(saved ? JSON.parse(saved) : []);
  }, [channel]);

  useEffect(() => {
    sessionStorage.setItem(`chat_${channel}`, JSON.stringify(messages));
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, channel]);

  useEffect(() => {
    const socket = new SockJS('http://localhost:8080/ws-chat');
    const client = new Client({
      webSocketFactory: () => socket,
      onConnect: () => {
        setConnected(true);
        client.subscribe(`/topic/chat/${channel}`, (msg) => {
          const body = JSON.parse(msg.body);
          setMessages((prev) => [...prev, body]);
        });
      },
      onDisconnect: () => setConnected(false),
      onStompError: () => setConnected(false),
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      setConnected(false);
    };
  }, [channel]);

  const send = () => {
    const content = input.trim();
    if (!content || !connected) return;

    clientRef.current.publish({
      destination: '/app/chat.send',
      body: JSON.stringify({
        channel,
        sender: identity.username,
        content,
        timestamp: new Date().toISOString(),
      }),
    });

    setInput('');
  };

  return (
    <div className="mt-4 card bg-base-200 p-4 shadow-md">
      <div className="text-lg font-bold mb-2 flex justify-between">
        <span>Live Chat</span>
        {!connected && <span className="text-xs text-warning">Connecting...</span>}
      </div>

      <div className="h-64 overflow-y-auto space-y-4 p-2 bg-base-100 rounded">
        {messages.map((msg, idx) => {
          const isSelf = msg.sender === identity.username;
          const time = msg.timestamp
            ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : '';

          return (
            <div key={idx} className={`chat ${isSelf ? 'chat-end' : 'chat-start'}`}>
                
              <div className="tooltip tooltip-bottom" data-tip={msg.sender}>
               

              <div className="chat-header">
                <time className="text-xs opacity-50 ml-2">{time}</time>
                  <div className=" avatar-placeholder">
                  <div className="bg-neutral text-neutral-content w-10 h-10 rounded-full flex items-center justify-center">
                    <span className="text-xl">
                      {msg.sender.charAt(0).toUpperCase()}
                    </span>
                </div>
              </div>
              </div>

              <div 
              
              
              className="chat-bubble">{msg.content}
                
              </div>
                    
              


                  </div>
              <div className="chat-footer opacity-50">
                {isSelf ? 'Delivered' : ''}
              </div>
            </div>
          );
        })}
        <div ref={scrollRef}></div>
      </div>

      <div className="mt-2 flex gap-2">
        <input
          className="input input-bordered flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={connected ? 'Type a message…' : 'Connecting...'}
          disabled={!connected}
        />
        <button className="btn btn-primary" onClick={send} disabled={!connected}>
          Send
        </button>
      </div>
    </div>
  );
}
