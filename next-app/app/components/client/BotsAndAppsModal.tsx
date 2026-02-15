'use client';

import { useState, useEffect, useRef } from 'react';
import { Bot } from '@/app/types/bots';

interface BotsAndAppsModalProps {
    isOpen: boolean;
    onClose: () => void;
    bots: Bot[];
    onSelectBot: (bot: Bot) => void;
}

export default function BotsAndAppsModal({ isOpen, onClose, bots, onSelectBot }: BotsAndAppsModalProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBotId, setSelectedBotId] = useState<string | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);

    const filteredBots = bots.filter(bot => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        return (
            bot.name.toLowerCase().includes(query) ||
            bot.modelName.toLowerCase().includes(query) ||
            bot.description.toLowerCase().includes(query)
        );
    });

    const handleSelectBot = (bot: Bot) => {
        setSelectedBotId(bot.id);
        onSelectBot(bot);
        onClose();
        setSearchQuery('');
        setSelectedBotId(null);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-[#161B22] border border-[#30363D] rounded-xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[#30363D]">
                    <div className="flex-1 relative">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search all bots and apps"
                            className="w-full pl-10 pr-4 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] focus:border-transparent"
                        />
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-4 p-2 text-gray-400 hover:text-white hover:bg-[#21262D] rounded-lg transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Bot List */}
                <div className="flex-1 overflow-y-auto">
                    {filteredBots.length === 0 ? (
                        <div className="p-8 text-center text-gray-400">
                            No bots found matching "{searchQuery}"
                        </div>
                    ) : (
                        <div className="divide-y divide-[#21262D]">
                            {filteredBots.map((bot) => (
                                <button
                                    key={bot.id}
                                    onClick={() => handleSelectBot(bot)}
                                    onMouseEnter={() => setSelectedBotId(bot.id)}
                                    onMouseLeave={() => setSelectedBotId(null)}
                                    className={`w-full flex items-center gap-4 p-4 transition-colors ${selectedBotId === bot.id
                                            ? 'bg-[#1F6FEB]/20 border-l-4 border-[#1F6FEB]'
                                            : 'hover:bg-[#21262D] border-l-4 border-transparent'
                                        }`}
                                >
                                    {/* Bot Icon */}
                                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[#0D1117] flex items-center justify-center text-2xl border border-[#30363D]">
                                        {bot.icon}
                                    </div>

                                    {/* Bot Info */}
                                    <div className="flex-1 text-left min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-white font-medium truncate">{bot.name}</h3>
                                            <span className="px-2 py-0.5 text-xs bg-[#21262D] text-gray-400 rounded border border-[#30363D]">
                                                OFFICIAL
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-400 truncate">{bot.description}</p>
                                        <p className="text-xs text-gray-500 mt-1">{bot.modelName}</p>
                                    </div>

                                    {/* Arrow Icon */}
                                    <div className="flex-shrink-0 text-gray-400">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

