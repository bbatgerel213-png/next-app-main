'use client';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  model?: string;
}

export default function ChatMessage({ role, content, model }: ChatMessageProps) {
  return (
    <div className={`flex gap-4 p-4 ${role === 'user' ? 'bg-transparent' : 'bg-transparent'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        role === 'user' 
          ? 'bg-blue-500 text-white' 
          : 'bg-purple-500 text-white'
      }`}>
        {role === 'user' ? 'U' : 'AI'}
      </div>
      <div className="flex-1 min-w-0">
        {role === 'assistant' && model && (
          <div className="text-xs text-gray-400 mb-1">{model}</div>
        )}
        <div className="text-gray-100 whitespace-pre-wrap break-words">
          {content}
        </div>
      </div>
    </div>
  );
}

