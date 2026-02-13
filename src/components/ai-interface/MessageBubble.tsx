'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { User, Shield, Copy, Check, ThumbsUp, ThumbsDown, Share2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { AIMessage } from '@/context/AppContext';

interface MessageBubbleProps {
  message: AIMessage;
}

// Simple markdown-like renderer
function renderContent(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let tableHeader: string[] = [];
  let listItems: React.ReactNode[] = [];
  let inList = false;
  let blockquote: string[] = [];
  let inBlockquote = false;

  const flushTable = (key: string) => {
    if (tableRows.length === 0 && tableHeader.length === 0) return;
    elements.push(
      <div key={key} className="overflow-x-auto my-3 rounded-xl border border-border/40 bg-bg-tertiary">
        <table className="w-full text-xs">
          {tableHeader.length > 0 && (
            <thead>
              <tr className="bg-bg-tertiary border-b border-border/30">
                {tableHeader.map((h, i) => (
                  <th key={i} className="px-3 py-2.5 text-left font-semibold text-text-secondary whitespace-nowrap text-[11px] uppercase tracking-wider">
                    {renderInline(h.trim())}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {tableRows.map((row, ri) => (
              <tr key={ri} className="border-t border-border/20 hover:bg-bg-tertiary transition-colors">
                {row.map((cell, ci) => {
                  // Highlight percentage and positive values
                  const isHighlight = /^\d+\.?\d*%$/.test(cell.trim()) || /^\+/.test(cell.trim()) || /↑/.test(cell.trim());
                  return (
                    <td key={ci} className={`px-3 py-2.5 whitespace-nowrap ${isHighlight ? 'text-accent-primary font-semibold' : 'text-text-primary'}`}>
                      {renderInline(cell.trim())}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
    tableHeader = [];
    inTable = false;
  };

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={key} className="space-y-1.5 my-2">
        {listItems}
      </ul>
    );
    listItems = [];
    inList = false;
  };

  const flushBlockquote = (key: string) => {
    if (blockquote.length === 0) return;
    elements.push(
      <div key={key} className="border-l-2 border-accent-primary/30 pl-3.5 my-3 py-1.5 bg-accent-primary/5 rounded-r-lg pr-3">
        <p className="text-xs text-text-secondary leading-relaxed">
          {renderInline(blockquote.join(' '))}
        </p>
      </div>
    );
    blockquote = [];
    inBlockquote = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Blockquote
    if (line.startsWith('> ')) {
      if (!inBlockquote) {
        if (inTable) flushTable(`table-${i}`);
        if (inList) flushList(`list-${i}`);
        inBlockquote = true;
      }
      blockquote.push(line.slice(2));
      continue;
    } else if (inBlockquote) {
      flushBlockquote(`bq-${i}`);
    }

    // Table row
    if (line.startsWith('|') && line.endsWith('|')) {
      if (inList) flushList(`list-${i}`);
      const cells = line.split('|').filter(c => c.trim()).map(c => c.trim());
      // Check if separator row
      if (cells.every(c => /^[-:]+$/.test(c))) {
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHeader = cells;
      } else {
        tableRows.push(cells);
      }
      continue;
    } else if (inTable) {
      flushTable(`table-${i}`);
    }

    // Heading
    if (line.startsWith('## ')) {
      if (inList) flushList(`list-${i}`);
      elements.push(
        <h3 key={`h-${i}`} className="text-sm font-bold text-text-primary mt-4 mb-1.5 font-display flex items-center gap-2">
          {renderInline(line.slice(3))}
        </h3>
      );
      continue;
    }

    // Horizontal rule
    if (line === '---') {
      if (inList) flushList(`list-${i}`);
      elements.push(
        <div key={`hr-${i}`} className="my-4 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
      );
      continue;
    }

    // Numbered/bulleted list items
    const listMatch = line.match(/^(\d+\.\s|-\s)/);
    if (listMatch) {
      if (inTable) flushTable(`table-${i}`);
      if (!inList) inList = true;
      const content = line.slice(listMatch[0].length);
      listItems.push(
        <li key={`li-${i}`} className="flex gap-2.5 text-text-primary">
          <span className="text-accent-primary/60 font-semibold shrink-0 text-xs mt-0.5">
            {listMatch[0].includes('.') ? listMatch[0].trim() : '•'}
          </span>
          <span className="leading-relaxed">{renderInline(content)}</span>
        </li>
      );
      continue;
    } else if (inList) {
      flushList(`list-${i}`);
    }

    // Empty line
    if (line.trim() === '') {
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={`p-${i}`} className="text-text-primary leading-relaxed">
        {renderInline(line)}
      </p>
    );
  }

  // Flush remaining
  if (inTable) flushTable('table-end');
  if (inList) flushList('list-end');
  if (inBlockquote) flushBlockquote('bq-end');

  return elements;
}

// Inline formatting: bold, code, italic
function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    if (boldMatch && boldMatch.index !== undefined) {
      if (boldMatch.index > 0) {
        parts.push(<span key={key++}>{remaining.slice(0, boldMatch.index)}</span>);
      }
      parts.push(
        <strong key={key++} className="font-semibold text-text-primary">
          {boldMatch[1]}
        </strong>
      );
      remaining = remaining.slice(boldMatch.index + boldMatch[0].length);
      continue;
    }

    // Italic
    const italicMatch = remaining.match(/\*(.+?)\*/);
    if (italicMatch && italicMatch.index !== undefined) {
      if (italicMatch.index > 0) {
        parts.push(<span key={key++}>{remaining.slice(0, italicMatch.index)}</span>);
      }
      parts.push(
        <em key={key++} className="italic text-text-secondary">
          {italicMatch[1]}
        </em>
      );
      remaining = remaining.slice(italicMatch.index + italicMatch[0].length);
      continue;
    }

    // Inline code
    const codeMatch = remaining.match(/`(.+?)`/);
    if (codeMatch && codeMatch.index !== undefined) {
      if (codeMatch.index > 0) {
        parts.push(<span key={key++}>{remaining.slice(0, codeMatch.index)}</span>);
      }
      parts.push(
        <code key={key++} className="px-1.5 py-0.5 bg-bg-tertiary rounded-md text-accent-primary text-[0.8em] font-mono border border-border/20">
          {codeMatch[1]}
        </code>
      );
      remaining = remaining.slice(codeMatch.index + codeMatch[0].length);
      continue;
    }

    // No more matches
    parts.push(<span key={key++}>{remaining}</span>);
    break;
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  const renderedContent = useMemo(
    () => (isUser ? null : renderContent(message.content)),
    [isUser, message.content]
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const timeStr = message.timestamp instanceof Date
    ? message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  // Detect if message has table data for showing action buttons
  const hasTable = message.content.includes('|') && message.content.includes('---');
  const hasCreatorData = message.content.toLowerCase().includes('match') || message.content.toLowerCase().includes('creator');

  return (
    <div
      className={`flex gap-3 items-start animate-fade-up ${isUser ? 'flex-row-reverse' : ''}`}
      style={{ animationDuration: '0.3s' }}
    >
      {/* Avatar */}
      <div
        className={`
          w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center
          ${isUser
            ? 'bg-gradient-to-br from-accent-primary to-accent-secondary shadow-sm shadow-accent-primary/20'
            : 'bg-bg-tertiary border border-border/50 overflow-hidden'}
        `}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-primary/20 to-purple-500/20 flex items-center justify-center">
            <span className="text-xs font-bold text-accent-primary">E</span>
          </div>
        )}
      </div>

      {/* Bubble */}
      <div className={`max-w-[85%] sm:max-w-[80%] space-y-1.5 group`}>
        {/* Role label + confidence */}
        <div className={`flex items-center gap-2 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
          <span className="text-[10px] font-medium text-text-muted/60 uppercase tracking-wider">
            {isUser ? 'You' : 'Equator'}
          </span>
          {!isUser && message.confidence !== undefined && (
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10">
              <Sparkles className="w-2.5 h-2.5 text-emerald-400" />
              <span className="text-[10px] font-medium text-emerald-400">
                {message.confidence}% Match
              </span>
            </div>
          )}
        </div>

        <div
          className={`
            px-4 py-3 text-sm leading-relaxed
            ${isUser
              ? 'message-bubble-user'
              : 'message-bubble-ai'}
          `}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap">{message.content}</div>
          ) : (
            <div className="space-y-2 ai-message-content">{renderedContent}</div>
          )}

          {/* Inline Action Buttons - inspired by images 1 & 2 */}
          {!isUser && hasTable && (
            <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-border/20">
              {hasCreatorData ? (
                <>
                  <button className="px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border/30 text-xs text-text-secondary hover:text-text-primary hover:border-border/50 transition-all duration-200">
                    View Full Profiles
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border/30 text-xs text-text-secondary hover:text-text-primary hover:border-border/50 transition-all duration-200">
                    Compare Costs
                  </button>
                </>
              ) : (
                <>
                  <button className="px-3 py-1.5 rounded-lg bg-accent-primary/10 border border-accent-primary/20 text-xs text-accent-primary hover:bg-accent-primary/20 transition-all duration-200 font-medium">
                    Show Top 5
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border/30 text-xs text-text-secondary hover:text-text-primary hover:border-border/50 transition-all duration-200">
                    Export CSV
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Meta row */}
        <div className={`flex items-center gap-2 px-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
          {/* Timestamp + source label */}
          <span className="text-[10px] text-text-muted/50">
            {!isUser && 'AI generated response • '}{timeStr}
          </span>

          {/* Action buttons for AI messages */}
          {!isUser && (
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {/* Copy */}
              <button
                onClick={handleCopy}
                className="p-1 rounded-md hover:bg-bg-tertiary transition-colors"
                title="Copy response"
              >
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3 text-text-muted/60 hover:text-text-muted" />
                )}
              </button>

              {/* Thumbs up */}
              <button
                onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
                className={`p-1 rounded-md hover:bg-bg-tertiary transition-colors ${feedback === 'up' ? 'text-emerald-400' : 'text-text-muted/60 hover:text-text-muted'}`}
                title="Helpful"
              >
                <ThumbsUp className="w-3 h-3" />
              </button>

              {/* Thumbs down */}
              <button
                onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
                className={`p-1 rounded-md hover:bg-bg-tertiary transition-colors ${feedback === 'down' ? 'text-red-400' : 'text-text-muted/60 hover:text-text-muted'}`}
                title="Not helpful"
              >
                <ThumbsDown className="w-3 h-3" />
              </button>

              {/* Share */}
              <button
                className="p-1 rounded-md hover:bg-bg-tertiary transition-colors text-text-muted/60 hover:text-text-muted"
                title="Share"
              >
                <Share2 className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
