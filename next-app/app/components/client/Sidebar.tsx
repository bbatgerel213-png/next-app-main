'use client';

import { useState } from 'react';

interface Conversation {
    id: string;
    title: string;
    lastMessage: string;
    timestamp: Date;
    botIcon?: string;
    botName?: string;
}

interface SidebarProps {
    conversations: Conversation[];
    selectedConversationId: string | null;
    onSelectConversation: (id: string) => void;
    onNewConversation: () => void;
    onOpenBotsModal?: () => void;
}

export default function Sidebar({
    conversations,
    selectedConversationId,
    onSelectConversation,
    onNewConversation,
    onOpenBotsModal
}: SidebarProps) {
    const recentChats = conversations.slice(0, 5);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`relative h-screen bg-[#0D1117] border-r border-[#21262D] flex flex-col overflow-y-auto transition-all duration-300 ${isHovered ? 'w-64' : 'w-16'
                }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Logo and Menu */}
            <div className="p-4 flex items-center gap-2 border-b border-[#21262D]">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    A
                </div>
                <span className={`text-white font-semibold text-lg whitespace-nowrap transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                    }`}>Astro</span>
                {isHovered && (
                    <button className="ml-auto text-gray-400 hover:text-white">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Top Navigation */}
            <div className="p-2 border-b border-[#21262D]">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors mb-2 justify-center sm:justify-start">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className={`font-medium whitespace-nowrap transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                        }`}>Explore</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors justify-center sm:justify-start">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className={`font-medium whitespace-nowrap transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                        }`}>Create</span>
                    {isHovered && (
                        <>
                            <svg className="w-4 h-4 ml-auto flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </>
                    )}
                </button>
            </div>

            {/* Recent Chats */}
            {isHovered && (
                <div className="px-4 py-3">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase mb-2">Recent</h3>
                    <div className="space-y-1">
                        {recentChats.length === 0 ? (
                            <div className="text-sm text-gray-500 p-3 text-center">
                                No recent chats
                            </div>
                        ) : (
                            recentChats.map((conv) => (
                                <button
                                    key={conv.id}
                                    onClick={() => onSelectConversation(conv.id)}
                                    className={`w-full text-left p-2 rounded-lg transition-colors ${selectedConversationId === conv.id
                                        ? 'bg-[#1F6FEB] text-white'
                                        : 'text-gray-300 hover:bg-[#161B22]'
                                        }`}
                                >
                                    <div className="flex items-center gap-2 mb-1">
                                        {conv.botIcon && (
                                            <span className="text-sm">{conv.botIcon}</span>
                                        )}
                                        <span className="font-medium text-sm truncate flex-1">{conv.title}</span>
                                    </div>
                                    <div className="text-xs text-gray-400 truncate ml-5">
                                        {conv.botName}: {conv.lastMessage}
                                    </div>
                                    <div className="text-xs text-gray-500 ml-5 mt-1">
                                        {conv.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                    {conversations.length > 5 && (
                        <button className="text-sm text-[#58A6FF] hover:underline mt-2 w-full text-left px-2">
                            View all
                        </button>
                    )}
                </div>
            )}

            {/* Main Navigation */}
            <div className="px-2 py-3 border-t border-[#21262D]">
                <div className="space-y-1">
                    {[
                        { icon: 'grid', label: 'Bots and apps', onClick: onOpenBotsModal },
                        { icon: 'chart', label: 'Leaderboard' },
                        { icon: 'building', label: 'Creators' },
                        { icon: 'code', label: 'API' },
                        { icon: 'user', label: 'Profile' },
                        { icon: 'settings', label: 'Settings' },
                        { icon: 'send', label: 'Send feedback' },
                    ].map((item) => (
                        <button
                            key={item.label}
                            onClick={item.onClick}
                            className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-sm justify-center sm:justify-start group relative"
                            title={!isHovered ? item.label : undefined}
                        >
                            {item.icon === 'grid' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                            )}
                            {item.icon === 'chart' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            )}
                            {item.icon === 'building' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            )}
                            {item.icon === 'code' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                            )}
                            {item.icon === 'user' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            )}
                            {item.icon === 'settings' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            )}
                            {item.icon === 'send' && (
                                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                            )}
                            {/* Tooltip for collapsed state */}
                            {!isHovered && (
                                <span className="absolute left-full ml-2 px-2 py-1 bg-[#161B22] text-white text-sm rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 border border-[#30363D]">
                                    {item.label}
                                </span>
                            )}
                            {/* Label for expanded state */}
                            <span className={`whitespace-nowrap transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
                                }`}>{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* App Downloads */}
            {isHovered && (
                <div className="px-4 py-3 border-t border-[#21262D] mt-auto">
                    <div className="space-y-2">
                        <button className="w-full px-3 py-2 text-sm text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-left">
                            Download iOS app
                        </button>
                        <button className="w-full px-3 py-2 text-sm text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-left">
                            Download Android app
                        </button>
                        <button className="w-full px-3 py-2 text-sm text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-left">
                            Download Windows app
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

