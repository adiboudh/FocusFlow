
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateFocusChatResponse, type FocusChatInput } from '@/ai/flows/focus-chat-flow';
import { cn } from '@/lib/utils';

import { TimerDisplay } from './TimerDisplay';
import { ProgressDisplay } from './ProgressDisplay';
import { SessionControls } from './SessionControls';
import { SessionConfiguration } from './SessionConfiguration';
import { MotivationalMessage } from './MotivationalMessage';
import { DistractionModeToggle } from './DistractionModeToggle';
import { ScreenProctorDisplay } from './ScreenProctorDisplay';
import { YouTubePlayer } from './YouTubePlayer';
import { PdfViewer } from './PdfViewer';
import { FocusChatBox } from './FocusChatBox';

const DEFAULT_SESSION_DURATION_MINUTES = 25;
const QUOTE_UPDATE_INTERVAL_MINUTES = 5;
const MAX_TAB_SWITCHES = 3;
const MAX_AWAY_DURATION_MS = 2 * 60 * 1000;

const MOTIVATIONAL_QUOTES: string[] = [
  "The secret of getting ahead is getting started. - Mark Twain",
  "Focus on being productive instead of busy. - Tim Ferriss",
  "The key is not to prioritize what's on your schedule, but to schedule your priorities. - Stephen Covey",
  "You don't have to be great to start, but you have to start to be great. - Zig Ziglar",
  "The successful warrior is the average man, with laser-like focus. - Bruce Lee",
  "Concentrate all your thoughts upon the work at hand. The sun's rays do not burn until brought to a focus. - Alexander Graham Bell",
  "The future depends on what you do today. - Mahatma Gandhi",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Your limitation—it's only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Success doesn’t just find you. You have to go out and get it.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Little things make big days.",
  "It’s going to be hard, but hard does not mean impossible.",
  "Don’t wait for an opportunity. Create it.",
  "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.",
  "The key to success is to focus on goals, not obstacles.",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "Stay focused and extra sparkly.",
  "One focused hour is worth a day of distractions.",
  "Clear your mind of can't.",
  "Progress, not perfection.",
  "Every minute is a fresh beginning.",
];


interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}
interface GenkitChatMessage {
  role: 'user' | 'model';
  parts: {text: string}[];
  isUser?: boolean;
  isModel?: boolean;
}

export default function FocusFlowApp(): React.JSX.Element {
  const { toast } = useToast();
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(DEFAULT_SESSION_DURATION_MINUTES);

  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(null);
  const [distractionModeEnabled, setDistractionModeEnabled] = useState(false);
  const isTabActive = useScreenVisibility();
  const [showSettings, setShowSettings] = useState(false);
  const [lastQuoteSetTime, setLastQuoteSetTime] = useState(0); // Tracks elapsed seconds when last quote was set

  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [awayStartTime, setAwayStartTime] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatResponding, setIsChatResponding] = useState(false);

  const [isInFullscreen, setIsInFullscreen] = useState(false);
  const [isSessionPrimed, setIsSessionPrimed] = useState(false); // User has clicked "Start"
  const [timerStatusMessage, setTimerStatusMessage] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);


  const handleTimerEnd = useCallback(() => {
    toast({
      title: "Session Complete!",
      description: `You've completed a ${sessionDurationMinutes}-minute focus session. Great job!`,
    });
    setMotivationalMessage("Session Complete! Well done.");
    setTabSwitchCount(0);
    setIsSessionPrimed(false); 
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on session end:", err));
    }
  }, [sessionDurationMinutes, toast]);

  const {
    timeRemainingSeconds,
    isActive, 
    isPaused, // Timer hook's internal paused state, we primarily rely on isActive for our logic
    elapsedInSessionSeconds,
    startTimer,
    pauseTimer,
    resetTimer,
    setDuration,
  } = useTimer({
    initialDurationSeconds: sessionDurationMinutes * 60,
    onEnd: handleTimerEnd,
  });

  const handleFullReset = useCallback((reason: string, isViolation: boolean = false) => {
    resetTimer(sessionDurationMinutes * 60);
    setMotivationalMessage(null);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setResetSignal(prev => prev + 1);
    setChatMessages([]);
    setIsSessionPrimed(false); 
    setTimerStatusMessage(null);

    toast({
      title: isViolation ? "Session Forfeited!" : "Session Reset",
      description: reason,
      variant: isViolation ? "destructive" : "default",
      duration: 7000,
    });
  }, [resetTimer, sessionDurationMinutes, toast]);


  const setRandomQuote = useCallback(() => {
    if (MOTIVATIONAL_QUOTES.length > 0) {
      const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
      setMotivationalMessage(MOTIVATIONAL_QUOTES[randomIndex]);
      setLastQuoteSetTime(elapsedInSessionSeconds);
    }
  }, [elapsedInSessionSeconds]);

  useEffect(() => {
    const handleAppFullscreenChange = () => {
      const currentlyFullscreen = !!document.fullscreenElement && document.fullscreenElement === cardRef.current;
      setIsInFullscreen(currentlyFullscreen);
    };
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, []);

  useEffect(() => {
    if (isSessionPrimed) {
      if (isInFullscreen && isTabActive) {
        startTimer();
        setTimerStatusMessage(null);
        if (elapsedInSessionSeconds === 0 && !motivationalMessage) { // Set initial quote
          setRandomQuote();
        }
      } else {
        pauseTimer();
        if (!isInFullscreen) {
          setTimerStatusMessage("Timer paused. Please enter fullscreen mode to continue.");
        } else if (!isTabActive) {
           setTimerStatusMessage("Timer paused. Please return to this tab to continue focus session.");
        }
      }
    } else {
      pauseTimer(); 
      setTimerStatusMessage(null); 
    }
  }, [isSessionPrimed, isInFullscreen, isTabActive, startTimer, pauseTimer, elapsedInSessionSeconds, motivationalMessage, setRandomQuote]);


  useEffect(() => {
    if (!isTabActive && isSessionPrimed) { 
      if (awayStartTime === null) {
        const newSwitchCount = tabSwitchCount + 1;
        setTabSwitchCount(newSwitchCount);
        setAwayStartTime(Date.now());
        toast({
          title: "Tab Inactive - Focus Rules Apply!",
          description: `Timer may pause if not fullscreen. Tab switches used: ${newSwitchCount}/${MAX_TAB_SWITCHES}. Return within ${MAX_AWAY_DURATION_MS / 60000} min.`,
          variant: "destructive",
          duration: 5000,
        });

        if (newSwitchCount > MAX_TAB_SWITCHES) {
          handleFullReset(`Exceeded maximum tab switches (${MAX_TAB_SWITCHES}). Session reset.`, true);
        }
      }
    } else if (isTabActive && isSessionPrimed && awayStartTime) {
      setAwayStartTime(null); 
      toast({
        title: "Tab Active",
        description: "Welcome back! Focus session conditions will now be re-evaluated.",
        duration: 3000,
      });
    }
  }, [isTabActive, isSessionPrimed, tabSwitchCount, awayStartTime, handleFullReset, toast]);


  useEffect(() => {
    let awayCheckInterval: NodeJS.Timeout | null = null;
    if (!isTabActive && awayStartTime && isSessionPrimed) {
      awayCheckInterval = setInterval(() => {
        if (awayStartTime && isSessionPrimed && (Date.now() - awayStartTime > MAX_AWAY_DURATION_MS)) {
          handleFullReset(`You were away for more than ${MAX_AWAY_DURATION_MS / 60000} minutes. Session reset.`, true);
          if (awayCheckInterval) clearInterval(awayCheckInterval);
        }
      }, 1000);
    }
    return () => {
      if (awayCheckInterval) clearInterval(awayCheckInterval);
    };
  }, [isTabActive, awayStartTime, isSessionPrimed, handleFullReset]);


  useEffect(() => {
    setDuration(sessionDurationMinutes * 60);
    if (!isSessionPrimed) { 
      setMotivationalMessage(null);
      setChatMessages([]);
      setLastQuoteSetTime(0);
    }
  }, [sessionDurationMinutes, setDuration, isSessionPrimed]);


  useEffect(() => {
    if (isSessionPrimed && isInFullscreen && isTabActive && isActive) { 
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastQuoteElapsedMinutes = Math.floor(lastQuoteSetTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % QUOTE_UPDATE_INTERVAL_MINUTES === 0 && elapsedMinutes > lastQuoteElapsedMinutes) {
        setRandomQuote();
      }
    }
  }, [isSessionPrimed, isInFullscreen, isTabActive, isActive, elapsedInSessionSeconds, setRandomQuote, lastQuoteSetTime]);


  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (distractionModeEnabled) {
        document.title = "DO NOT DISTURB - FocusFlow";
      } else {
        document.title = "FocusFlow";
      }
    }
  }, [distractionModeEnabled]);

  const handleStartSessionClick = () => {
    if (!isSessionPrimed) {
        resetTimer(sessionDurationMinutes * 60);
        setChatMessages([]);
        setMotivationalMessage(null);
        setLastQuoteSetTime(0);
        setTabSwitchCount(0);
        setAwayStartTime(null);
        setTimerStatusMessage(null);
        
        setIsSessionPrimed(true);

        if (!isInFullscreen && cardRef.current) {
            cardRef.current.requestFullscreen().catch(_err => {
                 toast({ title: "Fullscreen Recommended", description: "Could not enter fullscreen automatically. Please enable it manually for the timer to start.", variant: "default", duration: 7000 });
            });
        }
    }
  };


  const handleSessionResetButton = () => {
    const reason = isActive
      ? "Session manually reset during active focus."
      : (isSessionPrimed ? "Session reset before all conditions met." : "Settings reset before start.");

    if (isInFullscreen && document.fullscreenElement === cardRef.current) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
    }
    handleFullReset(reason, false);
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
    if (!isSessionPrimed) { 
        resetTimer(newDuration * 60);
        setMotivationalMessage(null);
        setLastQuoteSetTime(0);
        setChatMessages([]);
    }
  };

  const toggleSettings = () => {
    if (showSettings && isInFullscreen && isSessionPrimed) {
        cardRef.current?.requestFullscreen().catch(_ => {});
    } else if (!showSettings && isInFullscreen) {
        document.exitFullscreen().catch(_ => {});
    }
    setShowSettings(!showSettings);
  };

  const toggleAppFullscreen = () => {
    if (!cardRef.current) return;
    if (!document.fullscreenElement) {
      cardRef.current.requestFullscreen().catch(_err => {
        toast({ title: "Fullscreen Error", description: "Could not enter fullscreen mode.", variant: "destructive" });
      });
    } else {
      document.exitFullscreen().catch(_err => {
        toast({ title: "Fullscreen Error", description: "Could not exit fullscreen mode.", variant: "destructive" });
      });
    }
  };

  const handleSendMessage = async (messageText: string) => {
    if (!isSessionPrimed || !isInFullscreen || !isTabActive) { 
      toast({ title: "Session Not Fully Active", description: "Please ensure session is started, in fullscreen, and tab is active to use chat.", variant: "destructive" });
      return;
    }

    const newUserMessage: ChatMessage = { id: `user-${Date.now()}`, sender: 'user', text: messageText };
    setChatMessages(prev => [...prev, newUserMessage]);
    setIsChatResponding(true);

    try {
      const historyForGenkit: GenkitChatMessage[] = chatMessages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));

      const input: FocusChatInput = {
        userMessage: messageText,
        history: historyForGenkit,
      };
      const result = await generateFocusChatResponse(input);
      const newBotMessage: ChatMessage = { id: `bot-${Date.now()}`, sender: 'bot', text: result.botResponse };
      setChatMessages(prev => [...prev, newBotMessage]);
    } catch (error) {
      console.error("Failed to send chat message:", error);
      const errorBotMessage: ChatMessage = { id: `bot-error-${Date.now()}`, sender: 'bot', text: "Sorry, I couldn't get a response. Please try again." };
      setChatMessages(prev => [...prev, errorBotMessage]);
      toast({
        title: "Chat Error",
        description: "Failed to get a response from the assistant.",
        variant: "destructive",
      });
    } finally {
      setIsChatResponding(false);
    }
  };


  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 selection:bg-primary/20 selection:text-primary">
      <Card
        ref={cardRef}
        className={cn(
          "w-full max-w-lg rounded-xl overflow-hidden shadow-xl shadow-primary/30 transition-all duration-300 ease-in-out",
          isInFullscreen && "fixed inset-0 z-50 flex h-screen min-h-0 w-screen max-w-none flex-col rounded-none border-none"
        )}
      >
        <CardHeader className={cn("bg-card flex flex-row justify-between items-center", isInFullscreen && "sticky top-0 z-10 flex-shrink-0 bg-opacity-80 backdrop-blur-md")}>
          <CardTitle className="text-3xl font-semibold text-primary">
            FocusFlow
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={toggleAppFullscreen} aria-label={isInFullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
              {isInFullscreen ? <MinimizeIcon className="h-6 w-6" /> : <MaximizeIcon className="h-6 w-6" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleSettings} aria-label={showSettings ? "Close settings" : "Open settings"}>
              {showSettings ? <XIcon className="h-6 w-6" /> : <SettingsIcon className="h-6 w-6" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent className={cn("space-y-6 p-6 pt-4", isInFullscreen && "flex-grow overflow-y-auto")}>
          {showSettings ? (
            <SessionConfiguration
              sessionDurationMinutes={sessionDurationMinutes}
              onDurationChange={handleDurationChange}
              disabled={isSessionPrimed} 
            />
          ) : (
            <div className="space-y-6">
              <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
              {timerStatusMessage && (
                <div className="flex items-center justify-center text-sm text-yellow-500 p-2 bg-yellow-500/10 rounded-md border border-yellow-500/30">
                  <AlertTriangleIcon className="h-5 w-5 mr-2" />
                  {timerStatusMessage}
                </div>
              )}
              <ProgressDisplay
                timeRemainingSeconds={timeRemainingSeconds}
                sessionDurationSeconds={sessionDurationMinutes * 60}
              />
              <MotivationalMessage message={motivationalMessage} />

              {(isSessionPrimed || isActive) && ( 
                <FocusChatBox
                  messages={chatMessages}
                  onSendMessage={handleSendMessage}
                  isResponding={isChatResponding}
                  disabled={!isSessionPrimed || !isInFullscreen || !isTabActive} 
                />
              )}

              <SessionControls
                isSessionPrimed={isSessionPrimed}
                isActive={isActive} 
                onStartSession={handleStartSessionClick}
                onReset={handleSessionResetButton}
              />
               <div className="text-sm text-center text-muted-foreground -mt-2 space-y-1">
                <div>
                  Tab Switches Used: {tabSwitchCount} / {MAX_TAB_SWITCHES}
                  {awayStartTime && !isTabActive && isSessionPrimed && (
                  <span className="ml-2 text-destructive font-semibold">(Currently away, rules apply)</span>
                  )}
                </div>
              </div>

              <Separator className="my-4" />

              <div className="space-y-4">
                <YouTubePlayer key={`youtube-${resetSignal}`} />
                <PdfViewer key={`pdf-${resetSignal}`} />
              </div>

            </div>
          )}
          <Separator />
          <div className="space-y-4 pt-4">
            <DistractionModeToggle
              isEnabled={distractionModeEnabled}
              onToggle={setDistractionModeEnabled}
            />
            <ScreenProctorDisplay isTabActive={isTabActive} />
          </div>
        </CardContent>
        <CardFooter className={cn("bg-card/80 p-4", isInFullscreen && "sticky bottom-0 z-10 flex-shrink-0 bg-opacity-80 backdrop-blur-md")}>
          <p className="text-xs text-muted-foreground text-center w-full">
            {isSessionPrimed && !isInFullscreen ? "Timer paused. Enter fullscreen to resume." : 
             (isSessionPrimed && !isTabActive ? "Timer paused. Return to this tab and ensure fullscreen." :
             (isTabActive || !isSessionPrimed ? "Stay focused, achieve more." : "Warning: Tab lost focus. Return to stay on track!"))}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
