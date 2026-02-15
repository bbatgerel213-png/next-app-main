'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import ChatInterface from './ChatInterface';
import BotsAndAppsModal from './BotsAndAppsModal';
import { Bot } from '@/app/types/bots';

interface Conversation {
    id: string;
    title: string;
    lastMessage: string;
    timestamp: Date;
    botIcon?: string;
    botName?: string;
    messages: any[];
}

interface HomeClientProps {
    initialBots: Bot[];
    defaultBot: Bot;
}

export default function HomeClient({ initialBots, defaultBot }: HomeClientProps) {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [selectedBot, setSelectedBot] = useState<Bot>(defaultBot);
    const [isBotsModalOpen, setIsBotsModalOpen] = useState(false);

    const handleNewConversation = () => {
        setSelectedConversationId(null);
    };

    const handleSelectConversation = (id: string) => {
        setSelectedConversationId(id);
    };

    const handleSelectBot = (bot: Bot) => {
        setSelectedBot(bot);
        setIsBotsModalOpen(false);
    };

    return (
        <div className="flex h-screen bg-[#0D1117]">
            <Sidebar
                conversations={conversations}
                selectedConversationId={selectedConversationId}
                onSelectConversation={handleSelectConversation}
                onNewConversation={handleNewConversation}
                onOpenBotsModal={() => setIsBotsModalOpen(true)}
            />

            <ChatInterface
                selectedBot={selectedBot}
                onBotChange={setSelectedBot}
                bots={initialBots}
            />

            <BotsAndAppsModal
                isOpen={isBotsModalOpen}
                onClose={() => setIsBotsModalOpen(false)}
                bots={initialBots}
                onSelectBot={handleSelectBot}
            />
        </div>
    );
}
