import { useCallback, useEffect, useRef, useState } from 'react';
import { pickBestVoice, splitIntoSpeechChunks, type SpeechChunk } from '../utils/ttsHelpers';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export interface UseSpeechNarratorResult {
  status: NarratorStatus;
  activeId: string | null;
  activeLabel: string;
  currentLang: 'id-ID' | 'en-US';
  progressText: string;
  speak: (id: string, label: string, text: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

export function useSpeechNarrator(): UseSpeechNarratorResult {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [status, setStatus] = useState<NarratorStatus>(supported ? 'idle' : 'unsupported');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [currentLang, setCurrentLang] = useState<'id-ID' | 'en-US'>('id-ID');
  const [progressText, setProgressText] = useState<string>('');

  const chunksRef = useRef<SpeechChunk[]>([]);
  const indexRef = useRef<number>(0);
  const sessionRef = useRef<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      sessionRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    chunksRef.current = [];
    indexRef.current = 0;
    if (supported) {
      window.speechSynthesis.cancel();
      setStatus('idle');
    }
    setActiveId(null);
    setActiveLabel('');
    setProgressText('');
  }, [supported]);

  const speakNextChunk = useCallback(
    (sessionId: number) => {
      if (!supported || sessionRef.current !== sessionId) return;
      const chunks = chunksRef.current;
      const idx = indexRef.current;

      if (idx >= chunks.length) {
        setStatus('idle');
        setActiveId(null);
        setActiveLabel('');
        setProgressText('');
        return;
      }

      const chunk = chunks[idx];
      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.lang = chunk.lang;
      utterance.rate = chunk.lang === 'en-US' ? 0.96 : 0.98;
      utterance.pitch = 1.0;

      const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const voice = pickBestVoice(voices, chunk.lang);
      if (voice) utterance.voice = voice;

      setCurrentLang(chunk.lang);
      setProgressText(`${idx + 1}/${chunks.length}`);
      setStatus('playing');

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        indexRef.current = idx + 1;
        speakNextChunk(sessionId);
      };

      utterance.onerror = (event) => {
        if (sessionRef.current !== sessionId) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        indexRef.current = idx + 1;
        speakNextChunk(sessionId);
      };

      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  const speak = useCallback(
    (id: string, label: string, text: string) => {
      if (!supported) {
        setStatus('unsupported');
        return;
      }
      const chunks = splitIntoSpeechChunks(text);
      if (chunks.length === 0) return;

      sessionRef.current += 1;
      const sessionId = sessionRef.current;
      window.speechSynthesis.cancel();

      chunksRef.current = chunks;
      indexRef.current = 0;
      setActiveId(id);
      setActiveLabel(label);
      setStatus('playing');

      // Short delay prevents Chromium from swallowing the utterance right after cancel()
      window.setTimeout(() => {
        speakNextChunk(sessionId);
      }, 60);
    },
    [supported, speakNextChunk]
  );

  const pause = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  }, [supported]);

  return {
    status,
    activeId,
    activeLabel,
    currentLang,
    progressText,
    speak,
    pause,
    resume,
    stop,
  };
}
