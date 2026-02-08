'use client';

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-indigo-500/10 rounded-2xl rounded-bl-md w-fit">
      <div
        className="w-2 h-2 bg-indigo-400 rounded-full animate-typing-dot"
        style={{ animationDelay: '0ms' }}
      />
      <div
        className="w-2 h-2 bg-indigo-400 rounded-full animate-typing-dot"
        style={{ animationDelay: '200ms' }}
      />
      <div
        className="w-2 h-2 bg-indigo-400 rounded-full animate-typing-dot"
        style={{ animationDelay: '400ms' }}
      />
    </div>
  );
}
