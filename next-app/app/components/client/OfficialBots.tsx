'use client';

import { Bot } from '@/app/types/bots';

interface OfficialBotsProps {
  bots: Bot[];
  onSelectBot: (bot: Bot) => void;
}

export default function OfficialBots({ bots, onSelectBot }: OfficialBotsProps) {
  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Official bots</h3>
        <button className="text-[#58A6FF] hover:underline text-sm">
          See all
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {bots.map((bot) => (
          <button
            key={bot.id}
            onClick={() => onSelectBot(bot)}
            className="flex flex-col items-center gap-2 p-4 bg-[#161B22] hover:bg-[#21262D] border border-[#30363D] rounded-xl min-w-[100px] transition-colors"
          >
            <div className={`${bot.icon.length <= 2 ? 'text-3xl' : 'text-lg font-mono text-[#58A6FF]'}`}>
              {bot.icon}
            </div>
            <span className="text-xs text-gray-300 text-center leading-tight">{bot.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

