
"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { voiceAssistantProcess } from '@/ai/flows/voice-assistant-flow';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { Bot, Mic, Volume2, Loader2, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, AlertTriangle } from 'lucide-react';

type AssistantState = "idle" | "listening" | "processing" | "speaking";

export default function VoiceAssistantPage() {
  const [assistantState, setAssistantState] = useState<AssistantState>("idle");
  const { toast } = useToast();
  const interactionReadyRef = useRef(false); // To prevent auto-start on hot reloads during dev

  const {
    transcript,
    isListening,
    error: recognitionError,
    startListening,
    stopListening,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const {
    speak,
    isSpeaking,
    cancel: cancelSpeech,
    browserSupportsSpeechSynthesis,
  } = useSpeechSynthesis();

  const handleAiResponseEnd = useCallback(() => {
    setAssistantState("idle");
    // Automatically start listening again after AI finishes speaking
    if (browserSupportsSpeechRecognition) {
      startListening();
    }
  }, [startListening, browserSupportsSpeechRecognition]);

  const submitToAi = useCallback(async (text: string) => {
    if (!text.trim()) {
      setAssistantState("idle");
      if (browserSupportsSpeechRecognition) startListening(); // restart listening if empty
      return;
    }
    setAssistantState("processing");
    try {
      const aiResponse = await voiceAssistantProcess({ voiceTranscript: text });
      setAssistantState("speaking");
      speak(aiResponse.assistantResponse, handleAiResponseEnd);
    } catch (error) {
      console.error('AI voice assistant error:', error);
      toast({ title: 'AI Error', description: 'Could not get a response. Please try again.', variant: 'destructive' });
      setAssistantState("speaking"); // Speak an error message
      speak("I'm having a little trouble understanding right now. Could you try that again?", handleAiResponseEnd);
    }
  }, [speak, toast, handleAiResponseEnd, browserSupportsSpeechRecognition, startListening]);
  
  useEffect(() => {
    if (isListening) {
      setAssistantState("listening");
    } else if (assistantState === "listening" && transcript.trim() !== "") {
      // When listening stops and there's a transcript, submit it.
      // This handles cases where stopListening is called manually or recognition ends naturally.
      submitToAi(transcript);
    } else if (assistantState === "listening" && transcript.trim() === "" && !recognitionError) {
      // If listening stopped with no transcript and no error, go back to idle (or re-listen)
      setAssistantState("idle");
      if (browserSupportsSpeechRecognition) startListening();
    }
  }, [isListening, transcript, submitToAi, assistantState, browserSupportsSpeechRecognition, startListening, recognitionError]);


  // Auto-start listening when component mounts and browser supports it
  useEffect(() => {
    if (browserSupportsSpeechRecognition && !interactionReadyRef.current) {
      startListening();
      interactionReadyRef.current = true;
    }
    return () => {
      // Cleanup: stop listening and speaking if component unmounts
      if (isListening) stopListening();
      if (isSpeaking) cancelSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browserSupportsSpeechRecognition]); // Only run once on initial mount based on support

  useEffect(() => {
    if (recognitionError) {
      toast({ title: "Voice Recognition Error", description: recognitionError, variant: "destructive" });
      setAssistantState("idle"); // Go to idle on error
      // Optionally, try to restart listening after a short delay or let user re-initiate
    }
  }, [recognitionError, toast]);

  const handleSpeakerClick = () => {
    if (!browserSupportsSpeechRecognition) {
        toast({ title: "Unsupported Browser", description: "Voice input is not supported by your browser.", variant: "destructive" });
        return;
    }
    if (isSpeaking) {
      cancelSpeech(); // If AI is speaking, cancel it
      setAssistantState("idle");
      startListening(); // And start listening immediately
    } else if (isListening) {
      stopListening(); // If listening, stop (transcript will be processed by useEffect)
    } else {
      startListening(); // If idle or processing (but not listening), start listening
    }
  };
  
  let icon = <Bot className="h-24 w-24 text-primary" />;
  let statusText = "Tap the icon and speak";
  if (!browserSupportsSpeechRecognition || !browserSupportsSpeechSynthesis) {
    statusText = "Voice features not fully supported by your browser.";
  }


  switch (assistantState) {
    case "listening":
      icon = <Mic className="h-24 w-24 text-green-500 animate-pulse" />;
      statusText = "Listening...";
      break;
    case "processing":
      icon = <Loader2 className="h-24 w-24 text-yellow-500 animate-spin" />;
      statusText = "Thinking...";
      break;
    case "speaking":
      icon = <Volume2 className="h-24 w-24 text-blue-500 animate-ping once" style={{ animationIterationCount: 1 }} />;
      statusText = "Speaking...";
      break;
    case "idle":
    default:
      icon = <Bot className="h-24 w-24 text-primary" />;
      statusText = browserSupportsSpeechRecognition ? "Tap the icon and speak" : "Voice input not supported";
      break;
  }


  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)] md:h-[calc(100vh-12rem)] text-center bg-background p-4">
       {!browserSupportsSpeechRecognition && (
          <Alert variant="default" className="max-w-md mb-4 rounded-md border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700">
            <Info className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <AlertTitle className="font-semibold">Voice Input Not Supported</AlertTitle>
            <AlertDescription>
              Your browser does not support voice input. This feature may not work as expected.
            </AlertDescription>
          </Alert>
        )}
        {!browserSupportsSpeechSynthesis && (
           <Alert variant="default" className="max-w-md mb-4 rounded-md border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700">
            <Info className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <AlertTitle className="font-semibold">Voice Output Not Supported</AlertTitle>
            <AlertDescription>
              Your browser does not support voice output. AI responses will not be audible.
            </AlertDescription>
          </Alert>
        )}
         {recognitionError && assistantState !== 'listening' && (
             <Alert variant="destructive"  className="max-w-md mb-4">
              <AlertTriangle className="h-5 w-5" />
              <AlertTitle>Voice Recognition Error</AlertTitle>
              <AlertDescription>{recognitionError}</AlertDescription>
            </Alert>
        )}

      <div 
        className={cn(
            "rounded-full p-8 flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out",
            "hover:shadow-2xl hover:scale-105",
            assistantState === "listening" ? "bg-green-500/10 shadow-xl scale-105" : "bg-card shadow-lg",
            assistantState === "processing" ? "bg-yellow-500/10" : "",
            assistantState === "speaking" ? "bg-blue-500/10" : ""

        )}
        onClick={handleSpeakerClick}
        role="button"
        aria-label={
            assistantState === 'listening' ? 'Stop listening' :
            assistantState === 'speaking' ? 'Interrupt AI and speak' :
            'Start listening'
        }
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSpeakerClick(); }}
      >
        {icon}
      </div>
      <p className="mt-6 text-xl font-medium text-foreground">{statusText}</p>
      {assistantState === "listening" && transcript && (
        <p className="mt-2 text-sm text-muted-foreground italic">"{transcript}"</p>
      )}
    </div>
  );
}
