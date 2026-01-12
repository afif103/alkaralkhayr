interface ChatMessageProps {
  message: {
    role: 'user' | 'assistant';
    content: string;
  };
  dir: 'ltr' | 'rtl';
}

export function ChatMessage({ message, dir }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex ${isUser ? (dir === 'rtl' ? 'justify-start' : 'justify-end') : (dir === 'rtl' ? 'justify-end' : 'justify-start')} mb-4`}
      dir={dir}
    >
      <div
        className={`max-w-[80%] rounded-lg px-4 py-2 ${
          isUser
            ? 'bg-primary-green text-white'
            : 'bg-gray-100 text-text-dark'
        }`}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
