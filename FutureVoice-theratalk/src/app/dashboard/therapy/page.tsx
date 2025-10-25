
"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { aiTherapySession } from '@/ai/flows/ai-therapy-session';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import ChatMessage, { type Message as ChatMessageType } from '@/components/therapy/ChatMessage';
import { Mic, Send, Volume2, Loader2, MessageCircle, AlertTriangle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from '@/lib/utils';

export default function TherapyPage() {
  const [conversation, setConversation] = useState<ChatMessageType[]>([]);
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [manualInputText, setManualInputText] = useState('');
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messageIdCounter = useRef(0);
  const greetingSentRef = useRef(false);

  const { 
    transcript, 
    isListening, 
    error: recognitionError, 
    startListening, 
    stopListening,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  const { 
    speak, 
    isSpeaking, 
    cancel: cancelSpeech,
    browserSupportsSpeechSynthesis
  } = useSpeechSynthesis();

  const addMessage = (speaker: 'user' | 'ai', text: string) => {
    const newId = `msg-${messageIdCounter.current++}`;
    setConversation(prev => [...prev, { id: newId, speaker, text, timestamp: new Date() }]);
  };
  
  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollViewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollViewport) {
        scrollViewport.scrollTop = scrollViewport.scrollHeight;
      }
    }
  }, [conversation]);


  const handleUserSubmit = useCallback(async (userInput: string) => {
    if (!userInput.trim()) return;

    addMessage('user', userInput);
    setManualInputText(''); // Clear manual input if used
    setIsAiResponding(true);

    try {
      const aiResponse = await aiTherapySession({ voiceTranscript: userInput });
      addMessage('ai', aiResponse.therapyResponse);
      if (browserSupportsSpeechSynthesis) {
        speak(aiResponse.therapyResponse, () => setIsAiResponding(false));
      } else {
        setIsAiResponding(false);
      }
    } catch (error) {
      console.error('AI therapy session error:', error);
      toast({ title: 'AI Error', description: 'Could not get a response from AI. Please try again.', variant: 'destructive' });
      addMessage('ai', 'I am having trouble responding right now. Please try again in a moment.');
      setIsAiResponding(false);
    }
  }, [speak, toast, browserSupportsSpeechSynthesis]);


  // Effect to handle recognized speech transcript
  useEffect(() => {
    if (transcript && !isListening && transcript.trim() !== "") { // Submit when listening stops and transcript is not empty
        handleUserSubmit(transcript);
    }
  }, [transcript, isListening, handleUserSubmit]);
  

  const toggleListening = () => {
    if (!browserSupportsSpeechRecognition) {
      toast({ title: "Unsupported Browser", description: "Voice input is not supported by your browser.", variant: "destructive" });
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleManualInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setManualInputText(event.target.value);
  };

  const handleManualSubmit = () => {
    if (manualInputText.trim()) {
      handleUserSubmit(manualInputText.trim());
    }
  };
  
  // Greeting message from AI
  useEffect(() => {
    if (greetingSentRef.current) return; // Prevent duplicate greeting in Strict Mode

    const greeting = "Hello! I'm TheraTalk, your AI companion for stress relief and guidance. How are you feeling today?";
    addMessage('ai', greeting);
    if (browserSupportsSpeechSynthesis) {
        speak(greeting);
    }
    greetingSentRef.current = true; 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount


  return (
    <div className="container mx-auto py-8 px-4 md:px-0 flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-12rem)] max-h-[800px]">
      <Card className="flex-grow flex flex-col shadow-lg overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl font-bold">
            <MessageCircle className="mr-3 h-7 w-7 text-primary" />
            AI Conversational Therapy
          </CardTitle>
          <CardDescription>
            Talk with our AI for stress relief and mental well-being. Use voice or text.
          </CardDescription>
        </CardHeader>
        
        {!browserSupportsSpeechRecognition && (
          <Alert variant="default" className="mx-6 mb-0 mt-0 rounded-md border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700">
            <Info className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <AlertTitle className="font-semibold">Voice Input Note</AlertTitle>
            <AlertDescription>
              Your browser does not support voice input. You can still use text input to chat.
            </AlertDescription>
          </Alert>
        )}
        {!browserSupportsSpeechSynthesis && (
           <Alert variant="default" className="mx-6 mb-4 mt-2 rounded-md border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700">
            <Info className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <AlertTitle className="font-semibold">Voice Output Note</AlertTitle>
            <AlertDescription>
              Your browser does not support voice output. AI responses will be text-only.
            </AlertDescription>
          </Alert>
        )}

        <CardContent className="flex-grow overflow-y-auto p-0">
          <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
            <div className="space-y-4">
              {conversation.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isAiResponding && conversation[conversation.length -1]?.speaker === 'user' && (
                 <div className="flex items-start gap-3 w-full max-w-[85%] md:max-w-[75%] mr-auto">
                    <Loader2 className="h-6 w-6 animate-spin text-primary"/>
                    <p className="text-sm text-muted-foreground italic">AI is thinking...</p>
                 </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="p-4 border-t">
          {recognitionError && (
            <Alert variant="destructive" className="mb-2">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Voice Recognition Error</AlertTitle>
              <AlertDescription>{recognitionError}</AlertDescription>
            </Alert>
          )}
          <div className="flex w-full items-center gap-2">
            <Textarea
              placeholder={isListening ? "Listening..." : "Type your message or use the mic..."}
              value={isListening ? transcript : manualInputText}
              onChange={handleManualInputChange}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleManualSubmit(); }}}
              className="flex-grow resize-none"
              rows={1}
              disabled={isListening || isAiResponding}
            />
            <Button 
              onClick={toggleListening} 
              variant={isListening ? "destructive" : "default"} 
              size="icon" 
              disabled={isAiResponding || !browserSupportsSpeechRecognition}
              aria-label={isListening ? "Stop recording" : "Start recording"}
            >
              <Mic className={cn("h-5 w-5", isListening && "animate-pulse")} />
            </Button>
            <Button 
              onClick={handleManualSubmit} 
              size="icon" 
              disabled={isAiResponding || isListening || !manualInputText.trim()}
              aria-label="Send message"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
