"use client";

import { useState, useEffect } from "react";
import { Mic, MicOff } from "lucide-react";

type VoiceInputButtonProps = {
  onTranscript: (text: string) => void;
  className?: string;
  compact?: boolean;
};

export function VoiceInputButton({ onTranscript, className = "", compact = false }: VoiceInputButtonProps) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSupported(true);
    }
  }, []);

  if (!supported) return null;

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const resultText = event.results[0][0].transcript;
      if (resultText) {
        onTranscript(resultText);
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      if (event.error === "not-allowed") {
        alert("Microphone access was denied or is blocked by iframe constraints. Please click 'Open in new tab' to use voice features or grant microphone permissions in your browser settings.");
      } else {
        alert(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      className={`p-2 rounded-lg transition-all ${
        isListening
          ? "bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse"
          : "bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-white border border-zinc-700/50"
      } ${className}`}
      title={isListening ? "Listening... Speak now" : "Dictate text via voice"}
    >
      {isListening ? (
        <span className="flex items-center gap-1 text-xs">
          <Mic className="w-4 h-4 text-red-500 animate-bounce" />
          {!compact && <span className="hidden sm:inline font-medium">Listening...</span>}
        </span>
      ) : (
        <Mic className="w-4 h-4" />
      )}
    </button>
  );
}
