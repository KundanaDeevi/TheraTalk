
"use client";

import { useState, useEffect, useCallback } from 'react';

interface SpeechSynthesisHook {
  speak: (text: string, onEnd?: () => void) => void;
  cancel: () => void;
  isSpeaking: boolean;
  browserSupportsSpeechSynthesis: boolean;
}

export function useSpeechSynthesis(): SpeechSynthesisHook {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [browserSupportsSpeechSynthesis, setBrowserSupportsSpeechSynthesis] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setBrowserSupportsSpeechSynthesis(true);
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      };
      loadVoices();
      // Voices might load asynchronously
      window.speechSynthesis.onvoiceschanged = loadVoices;
    } else {
      setBrowserSupportsSpeechSynthesis(false);
    }
  }, []);

  const speak = useCallback((text: string, onEnd?: () => void) => {
    if (!browserSupportsSpeechSynthesis || !text) {
      if (onEnd) onEnd(); // Ensure onEnd is called even if speech is not supported/text is empty
      return;
    }

    window.speechSynthesis.cancel(); // Cancel any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Attempt to select a calm, female, English voice
    let selectedVoice = voices.find(v => 
      v.lang.startsWith('en') && 
      v.name.toLowerCase().includes('female') &&
      !v.name.toLowerCase().includes('google') // Often Google voices are more robotic unless specific ones are targeted
    );

    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female'));
    }
    
    if (!selectedVoice) { // Fallback to any English voice if no female voice found
      selectedVoice = voices.find(v => v.lang.startsWith('en'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.lang = selectedVoice?.lang || 'en-US';
    utterance.pitch = 1; // Neutral pitch
    utterance.rate = 1;  // Normal rate

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEnd) {
        onEnd();
      }
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      setIsSpeaking(false);
      if (onEnd) {
        onEnd();
      }
    };
    
    window.speechSynthesis.speak(utterance);
  }, [browserSupportsSpeechSynthesis, voices]);

  const cancel = useCallback(() => {
    if (!browserSupportsSpeechSynthesis) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [browserSupportsSpeechSynthesis]);
  
  useEffect(() => {
    return () => {
      if (isSpeaking) {
        cancel();
      }
    };
  }, [isSpeaking, cancel]);

  return { speak, cancel, isSpeaking, browserSupportsSpeechSynthesis };
}
