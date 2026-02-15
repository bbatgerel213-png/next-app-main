'use client';

import { Bot } from '@/app/types/bots';

interface BotSelectorProps {
  selectedBot: Bot;
  onBotChange: (bot: Bot) => void;
  bots: Bot[];
}

export default function BotSelector({ selectedBot, onBotChange, bots }: BotSelectorProps) {
  return (
    <div className="border-b border-[#21262D] bg-[#0D1117]">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center gap-2 overflow-x-auto">
          {bots.slice(0, 6).map((bot) => (
            <button
              key={bot.id}
              onClick={() => onBotChange(bot)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                selectedBot.id === bot.id
                  ? 'bg-[#1F6FEB] text-white'
                  : 'bg-[#161B22] text-gray-300 hover:bg-[#21262D] border border-[#30363D]'
              }`}
            >
              <span className="text-sm">{bot.icon}</span>
              <span className="text-sm">{bot.name}</span>
            </button>
          ))}
          <button className="ml-auto p-2 text-gray-400 hover:text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

