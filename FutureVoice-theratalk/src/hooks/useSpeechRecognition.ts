"use client";

import { useState, useEffect, useRef } from 'react';

interface SpeechRecognitionHook {
  transcript: string;
  isListening: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  browserSupportsSpeechRecognition: boolean;
}

export function useSpeechRecognition(): SpeechRecognitionHook {
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [browserSupportsSpeechRecognition, setBrowserSupportsSpeechRecognition] = useState(false);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Speech recognition not supported in this browser.');
      setBrowserSupportsSpeechRecognition(false);
      return;
    }
    setBrowserSupportsSpeechRecognition(true);

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.continuous = true; // Keep listening even after a pause
    recognitionInstance.interimResults = true; // Get results as they come
    recognitionInstance.lang = 'en-US'; // Set language

    recognitionInstance.onresult = (event: SpeechRecognitionEvent) => {
      let sessionTranscript = "";
      // Concatenate all results (final and interim) for the current session
      for (let i = 0; i < event.results.length; ++i) {
        sessionTranscript += event.results[i][0].transcript;
      }
      setTranscript(sessionTranscript.trim());
    };

    recognitionInstance.onerror = (event: SpeechRecognitionErrorEvent) => {
      let errorMessage = `Speech recognition error: ${event.error}`;
      if (event.error === 'no-speech') {
        errorMessage = "No speech was detected. Please try again.";
      } else if (event.error === 'audio-capture') {
        errorMessage = "Audio capture failed. Please ensure your microphone is working and permissions are granted.";
      } else if (event.error === 'not-allowed') {
        errorMessage = "Speech recognition permission denied. Please enable microphone access in your browser settings.";
      }
      setError(errorMessage);
      setIsListening(false);
    };

    recognitionInstance.onend = () => {
      setIsListening(false); // Explicitly set listening to false when recognition ends.
    };
    
    recognitionRef.current = recognitionInstance;

    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        setTranscript(''); // Reset transcript for new session/utterance
        setError(null);
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e: any) {
        // Catch specific errors if possible, e.g., if already started.
        if (e.name === 'InvalidStateError') {
            setError('Speech recognition is already active or in an invalid state.');
            // Potentially try to stop and restart, or just inform user.
            // For now, we'll assume `isListening` state correctly prevents this.
        } else {
            setError(`Could not start speech recognition: ${e.message}`);
        }
        setIsListening(false);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false); // This will also be set by onend, but good for immediate feedback
    }
  };

  return { transcript, isListening, error, startListening, stopListening, browserSupportsSpeechRecognition };
}

