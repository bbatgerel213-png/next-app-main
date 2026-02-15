'use client';

import { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import BotSelector from './BotSelector';
import OfficialBots from './OfficialBots';
import ScriptBots from './ScriptBots';
import { Bot } from '@/app/types/bots';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    model?: string;
}

export type { Bot };

interface ChatInterfaceProps {
    selectedBot: Bot;
    onBotChange: (bot: Bot) => void;
    bots: Bot[];
}

export default function ChatInterface({ selectedBot, onBotChange, bots }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Reset messages when bot changes
    useEffect(() => {
        setMessages([]);
    }, [selectedBot.id]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const generateResponse = async (userMessage: string): Promise<string> => {
        await new Promise(resolve => setTimeout(resolve, 800));

        const modelName = selectedBot.modelName.toLowerCase();
        const botName = selectedBot.name;

        // Generate response based on model type
        if (modelName.includes('chatgpt') || modelName.includes('gpt')) {
            return `As ${botName}, I'd be happy to help with "${userMessage}". This is a demo response. In a real implementation, this would connect to the OpenAI API.`;
        } else if (modelName.includes('claude')) {
            return `Hello! I'm ${botName}. Regarding "${userMessage}", I understand you're asking about this topic. This is a demonstration response.`;
        } else if (modelName.includes('gemini')) {
            return `I'm ${botName}! I understand you're asking about "${userMessage}". This is a demo implementation.`;
        } else if (modelName.includes('perplexity')) {
            return `As ${botName}, I can help you search and find information about "${userMessage}". This is a demonstration response.`;
        } else {
            return `I'm ${botName}, and I'd be happy to help with "${userMessage}". This is a demo response.`;
        }
    };

    const handleSendMessage = async (content: string) => {
        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content,
        };

        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setIsLoading(true);

        const aiResponse = await generateResponse(content);

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: aiResponse,
            model: selectedBot.name,
        };

        setMessages([...newMessages, assistantMessage]);
        setIsLoading(false);
    };

    if (messages.length === 0) {
        return (
            <div className="flex-1 flex flex-col bg-[#0D1117] overflow-y-auto">
                {/* Logo */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <span className="text-5xl font-bold text-white">A</span>
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-2">Astro</h1>
                    </div>
                </div>

                {/* Bot Selector */}
                <BotSelector
                    selectedBot={selectedBot}
                    onBotChange={onBotChange}
                    bots={bots}
                />

                {/* Chat Input */}
                <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />

                {/* Action Buttons */}
                <div className="max-w-3xl mx-auto w-full px-4 pb-4 flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        New group chat
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-gray-300 hover:bg-[#161B22] rounded-lg transition-colors text-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Explore
                    </button>
                </div>

                {/* Automate AI Workflows Card */}
                <div className="max-w-3xl mx-auto w-full px-4 pb-6">
                    <div className="bg-[#161B22] border border-[#30363D] rounded-xl p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="bg-[#1F6FEB] text-white text-xs px-2 py-1 rounded">New</span>
                                    <h3 className="text-lg font-semibold text-white">Automate AI workflows by simply chatting</h3>
                                </div>
                                <p className="text-gray-400 text-sm">Script Bot Creator connects the right bots for you.</p>
                            </div>
                            <div className="w-32 h-20 bg-[#21262D] rounded-lg flex items-center justify-center">
                                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-[#1F6FEB] hover:bg-[#1a5dd8] text-white rounded-lg text-sm font-medium transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                                Create
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-[#21262D] hover:bg-[#30363D] text-gray-300 rounded-lg text-sm transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                </svg>
                                Browse examples
                            </button>
                        </div>
                    </div>
                </div>

                {/* Official Bots */}
                <OfficialBots bots={bots.filter(b => b.category === 'official')} onSelectBot={onBotChange} />

                {/* Script Bots */}
                <ScriptBots bots={bots.filter(b => b.category === 'script')} onSelectBot={onBotChange} />
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-[#0D1117]">
            {/* Bot Selector Bar */}
            <BotSelector
                selectedBot={selectedBot}
                onBotChange={onBotChange}
                bots={bots}
            />

            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto w-full py-4">
                    {messages.map((message) => (
                        <ChatMessage
                            key={message.id}
                            role={message.role}
                            content={message.content}
                            model={message.model}
                        />
                    ))}
                    {isLoading && (
                        <div className="flex gap-4 p-4">
                            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            </div>
                            <div className="text-gray-400">Thinking...</div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
        </div>
    );
}

