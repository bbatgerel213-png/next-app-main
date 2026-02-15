export interface Bot {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'official' | 'script';
    modelName: string; // For search filtering (e.g., "ChatGPT", "GPT", "Claude", "Gemini")
    logo?: string; // Emoji or icon for display
}

export const OFFICIAL_BOTS: Bot[] = [
    { id: 'assistant', name: 'Assistant', description: 'Helpful AI assistant', icon: '💬', modelName: 'Assistant', category: 'official' },
    { id: 'script-bot-creator', name: 'Script-Bot-Creator', description: 'Create script bots', icon: '</>', modelName: 'Script Bot', category: 'official' },
    { id: 'app-creator', name: 'App-Creator', description: 'Create apps', icon: '📱', modelName: 'App Creator', category: 'official' },
    { id: 'gpt-4', name: 'GPT-4', description: 'Advanced GPT model', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'Faster GPT-4', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast GPT model', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'gpt-5.2-instant', name: 'GPT-5.2-Instant', description: 'Fast GPT model', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'gpt-5.2-pro', name: 'GPT-5.2-Pro', description: 'Pro GPT model', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'gpt-5.2', name: 'GPT-5.2', description: 'GPT 5.2', icon: '🤖', modelName: 'ChatGPT GPT', category: 'official' },
    { id: 'claude-opus-4.5', name: 'Claude-Opus-4.5', description: 'Advanced Claude', icon: '🧠', modelName: 'Claude', category: 'official' },
    { id: 'claude-sonnet', name: 'Claude-Sonnet', description: 'Claude Sonnet model', icon: '🧠', modelName: 'Claude', category: 'official' },
    { id: 'claude-haiku', name: 'Claude-Haiku', description: 'Fast Claude model', icon: '🧠', modelName: 'Claude', category: 'official' },
    { id: 'gemini-3-flash', name: 'Gemini-3-Flash', description: 'Fast Gemini', icon: '💎', modelName: 'Gemini', category: 'official' },
    { id: 'gemini-3-pro', name: 'Gemini-3-Pro', description: 'Pro Gemini', icon: '💎', modelName: 'Gemini', category: 'official' },
    { id: 'gemini-pro', name: 'Gemini-Pro', description: 'Gemini Pro model', icon: '💎', modelName: 'Gemini', category: 'official' },
    { id: 'perplexity-sonar', name: 'Perplexity-Sonar', description: 'Perplexity search AI', icon: '❄️', modelName: 'Perplexity', category: 'official' },
    { id: 'perplexity-sonar-pro', name: 'Perplexity-Sonar-Pro', description: 'Pro Perplexity', icon: '❄️', modelName: 'Perplexity', category: 'official' },
    { id: 'perplexity-deep-research', name: 'Perplexity-Deep-Research', description: 'Deep research mode', icon: '❄️', modelName: 'Perplexity', category: 'official' },
    { id: 'linkup-deep-search', name: 'Linkup-Deep-Search', description: 'Deep search AI', icon: '🔗', modelName: 'Linkup', category: 'official' },
    { id: 'linkup-standard', name: 'Linkup-Standard', description: 'Standard Linkup', icon: '🔗', modelName: 'Linkup', category: 'official' },
    { id: 'flux-pro', name: 'FLUX-pro-1.1-ultra', description: 'FLUX image generation', icon: '🎨', modelName: 'FLUX', category: 'official' },
    { id: 'mistral-small', name: 'Mistral-Small-3.1', description: 'Mistral AI model', icon: '🌊', modelName: 'Mistral', category: 'official' },
];

export const SCRIPT_BOTS: Bot[] = [
    { id: 'script-1', name: 'Script Bot 1', description: 'Example script bot', icon: '⚙️', modelName: 'Script', category: 'script' },
];

