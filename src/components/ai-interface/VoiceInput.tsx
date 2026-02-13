'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, MicOff, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
}

export function VoiceInput({ onTranscript }: VoiceInputProps) {
  const { language } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognition =
      typeof window !== 'undefined'
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : null;
    setIsSupported(!!SpeechRecognition);
  }, []);

  const getLangCode = useCallback(() => {
    switch (language) {
      case 'hi':
        return 'hi-IN';
      case 'hinglish':
        return 'hi-IN';
      default:
        return 'en-IN';
    }
  }, [language]);

  const startListening = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = getLangCode();
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join('');
      setTranscript(result);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      setTranscript('');
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
    setTranscript('');
  }, [getLangCode]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const confirmTranscript = useCallback(() => {
    if (transcript.trim()) {
      onTranscript(transcript.trim());
      setTranscript('');
    }
  }, [transcript, onTranscript]);

  const cancelTranscript = useCallback(() => {
    stopListening();
    setTranscript('');
  }, [stopListening]);

  if (!isSupported) return null;

  return (
    <div className="relative">
      {/* Transcript Preview */}
      {transcript && (
        <div className="absolute bottom-full mb-2 left-0 right-0 bg-bg-secondary border border-border rounded-xl p-3 shadow-lg">
          <p className="text-sm text-text-primary mb-2">{transcript}</p>
          <div className="flex gap-2">
            <button
              onClick={confirmTranscript}
              className="flex-1 text-xs py-1.5 rounded-lg bg-accent-primary text-white hover:bg-accent-secondary transition-colors"
            >
              Send
            </button>
            <button
              onClick={cancelTranscript}
              className="px-3 text-xs py-1.5 rounded-lg bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Mic Button */}
      <button
        onClick={isListening ? stopListening : startListening}
        className={`
          p-3 rounded-xl transition-all duration-200 touch-target
          ${isListening
            ? 'voice-recording text-white'
            : 'bg-bg-tertiary text-text-muted hover:text-text-primary hover:bg-bg-secondary'}
        `}
        aria-label={isListening ? 'Stop recording' : 'Start voice input'}
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </button>
    </div>
  );
}
