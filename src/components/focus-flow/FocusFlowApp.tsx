
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateMotivationalPrompt, type MotivationalPromptInput } from '@/ai/flows/motivational-prompt';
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
import { MusicPlayer } from './MusicPlayer';

const DEFAULT_SESSION_DURATION_MINUTES = 25;
const PROMPT_FETCH_INTERVAL_MINUTES = 5;
const MAX_TAB_SWITCHES = 3;
const MAX_AWAY_DURATION_MS = 2 * 60 * 1000;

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
  const [isFetchingPrompt, setIsFetchingPrompt] = useState(false);
  const [promptError, setPromptError] = useState<string | null>(null);
  const [distractionModeEnabled, setDistractionModeEnabled] = useState(false);
  const isTabActive = useScreenVisibility();
  const [showSettings, setShowSettings] = useState(false);
  const [lastPromptFetchTime, setLastPromptFetchTime] = useState(0);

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
    setIsSessionPrimed(false); // Session is no longer primed
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on session end:", err));
    }
  }, [sessionDurationMinutes, toast]);

  const {
    timeRemainingSeconds,
    isActive, // Timer is actually ticking
    isPaused,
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
    setPromptError(null);
    setLastPromptFetchTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setResetSignal(prev => prev + 1);
    setChatMessages([]);
    setIsSessionPrimed(false); // Crucial: unprime the session on any full reset
    setTimerStatusMessage(null);


    toast({
      title: isViolation ? "Session Forfeited!" : "Session Reset",
      description: reason,
      variant: isViolation ? "destructive" : "default",
      duration: 7000,
    });
  }, [resetTimer, sessionDurationMinutes, toast]);


  // Handle fullscreen changes
  useEffect(() => {
    const handleAppFullscreenChange = () => {
      setIsInFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, []);

  // Core Timer Control Logic
  useEffect(() => {
    if (isSessionPrimed) {
      if (isInFullscreen && isTabActive) {
        startTimer();
        setTimerStatusMessage(null);
        // Fetch initial prompt only if session just started and conditions met
        if (elapsedInSessionSeconds === 0 && (!motivationalMessage || promptError) && timeRemainingSeconds === sessionDurationMinutes * 60) {
          fetchPrompt();
        }
      } else {
        pauseTimer();
        if (!isInFullscreen) {
          setTimerStatusMessage("Timer paused. Please enter fullscreen mode to continue.");
        } else if (!isTabActive) {
           // Footer message might be sufficient, or:
           setTimerStatusMessage("Timer paused. Please return to this tab to continue focus session.");
        }
      }
    } else {
      pauseTimer(); // Ensure timer is paused if session is not primed
      setTimerStatusMessage(null);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSessionPrimed, isInFullscreen, isTabActive, startTimer, pauseTimer, elapsedInSessionSeconds, sessionDurationMinutes, timeRemainingSeconds /* motivationalMessage, promptError, fetchPrompt - these are called from within, avoid circular deps */]);


  // Tab switching penalty logic
  useEffect(() => {
    if (!isTabActive && isSessionPrimed) { // Only penalize if session is primed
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
      setAwayStartTime(null); // User returned
      toast({
        title: "Tab Active",
        description: "Welcome back! Focus session conditions will now be re-evaluated.",
        duration: 3000,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTabActive, isSessionPrimed, tabSwitchCount, awayStartTime, handleFullReset]);


  // Check for prolonged away time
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
    if (!isSessionPrimed) { // If session isn't primed, reset motivational message etc.
      setMotivationalMessage(null);
      setChatMessages([]);
    }
  }, [sessionDurationMinutes, setDuration, isSessionPrimed]);

  const fetchPrompt = useCallback(async () => {
    if (isFetchingPrompt || !isSessionPrimed || !isInFullscreen || !isTabActive) return; // Only fetch if conditions met
    setIsFetchingPrompt(true);
    setPromptError(null);
    try {
      const input: MotivationalPromptInput = {
        sessionDuration: sessionDurationMinutes,
        timeElapsed: Math.floor(elapsedInSessionSeconds / 60),
      };
      const result = await generateMotivationalPrompt(input);
      setMotivationalMessage(result.prompt);
      setLastPromptFetchTime(elapsedInSessionSeconds);
    } catch (error) {
      console.error("Failed to fetch motivational prompt:", error);
      setPromptError("Could not load a prompt. Please try again.");
      toast({ title: "Error", description: "Failed to fetch motivational prompt.", variant: "destructive" });
    } finally {
      setIsFetchingPrompt(false);
    }
  }, [sessionDurationMinutes, elapsedInSessionSeconds, isFetchingPrompt, toast, isSessionPrimed, isInFullscreen, isTabActive]);

  // Fetch recurring prompts
  useEffect(() => {
    if (isSessionPrimed && isInFullscreen && isTabActive && isActive) { // Check isActive from timer too
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastFetchElapsedMinutes = Math.floor(lastPromptFetchTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % PROMPT_FETCH_INTERVAL_MINUTES === 0 && elapsedMinutes > lastFetchElapsedMinutes) {
        fetchPrompt();
      }
    }
  }, [isSessionPrimed, isInFullscreen, isTabActive, isActive, elapsedInSessionSeconds, fetchPrompt, lastPromptFetchTime]);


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
        // Reset all session-specific states for a fresh start
        resetTimer(sessionDurationMinutes * 60);
        setChatMessages([]);
        setMotivationalMessage(null);
        setPromptError(null);
        setLastPromptFetchTime(0);
        setTabSwitchCount(0);
        setAwayStartTime(null);
        setTimerStatusMessage(null);
        // setResetSignal(prev => prev + 1); // Already handled by handleFullReset if called

        setIsSessionPrimed(true);

        if (!isInFullscreen && cardRef.current) {
            cardRef.current.requestFullscreen().catch(_err => {
                 toast({ title: "Fullscreen Recommended", description: "Could not enter fullscreen automatically. Please enable it manually for the timer to start.", variant: "default", duration: 7000 });
            });
        }
        // The main useEffect for timer control will take over once fullscreen and tab are active
    }
    // If session is primed but not active (e.g. waiting for fullscreen), this button might say "Resume"
    // but the actual resume is handled by the main effect.
  };


  const handleSessionResetButton = () => {
    const reason = isSessionPrimed
      ? "Session manually reset."
      : "Settings reset before start.";

    if (isInFullscreen && document.fullscreenElement === cardRef.current) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
    }
    // handleFullReset already sets isSessionPrimed to false.
    handleFullReset(reason, false);
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
    if (!isSessionPrimed) { // Only change duration if not primed, otherwise wait for reset
        resetTimer(newDuration * 60);
        setMotivationalMessage(null);
        setPromptError(null);
        setLastPromptFetchTime(0);
        setChatMessages([]);
    }
  };

  const toggleSettings = () => {
    if (showSettings && isInFullscreen && isSessionPrimed) {
        // If closing settings, and session was primed & fullscreen, re-enter fullscreen
        cardRef.current?.requestFullscreen().catch(_ => {});
    } else if (!showSettings && isInFullscreen) {
        // If opening settings, exit fullscreen
        document.exitFullscreen().catch(_ => {});
    }
    setShowSettings(!showSettings);
  };

  const toggleAppFullscreen = () => {
    if (!cardRef.current) return;
    if (!document.fullscreenElement) {
      cardRef.current.requestFullscreen().catch(err => {
        toast({ title: "Fullscreen Error", description: "Could not enter fullscreen mode.", variant: "destructive" });
      });
    } else {
      document.exitFullscreen().catch(err => {
        toast({ title: "Fullscreen Error", description: "Could not exit fullscreen mode.", variant: "destructive" });
      });
    }
  };

  const handleSendMessage = async (messageText: string) => {
    if (!isSessionPrimed || !isInFullscreen || !isTabActive) { // Stricter check for chat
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
              disabled={isSessionPrimed} // Disable duration change if session is primed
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
              <MotivationalMessage message={motivationalMessage} isLoading={isFetchingPrompt} error={promptError} />

              {(isSessionPrimed || isActive) && ( // Show chat if session is primed or active
                <FocusChatBox
                  messages={chatMessages}
                  onSendMessage={handleSendMessage}
                  isResponding={isChatResponding}
                  disabled={!isSessionPrimed || !isInFullscreen || !isTabActive} // Stricter disable for chat
                />
              )}

              <SessionControls
                isSessionPrimed={isSessionPrimed}
                isActive={isActive} // Timer actually running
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
                <MusicPlayer key={`music-${resetSignal}`} />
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
