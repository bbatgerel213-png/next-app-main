'use client';

import { Bot } from '@/app/types/bots';

interface ScriptBotsProps {
  bots: Bot[];
  onSelectBot: (bot: Bot) => void;
}

export default function ScriptBots({ bots, onSelectBot }: ScriptBotsProps) {
  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Script bots</h3>
        <button className="text-[#58A6FF] hover:underline text-sm">
          See all
        </button>
      </div>
      {bots.length === 0 && (
        <div className="text-gray-400 text-sm text-center py-8">
          No script bots yet
        </div>
      )}
    </div>
  );
}

