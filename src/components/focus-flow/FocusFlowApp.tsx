
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon, ZapIcon, SproutIcon, VenetianMaskIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateFocusChatResponse, type FocusChatInput } from '@/ai/flows/focus-chat-flow';
import { cn } from '@/lib/utils';
import Image from 'next/image';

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
import { ThemeEnvironmentView } from './ThemeEnvironmentView';

const DEFAULT_SESSION_DURATION_MINUTES = 25;
const QUOTE_UPDATE_INTERVAL_MINUTES = 5;
const MAX_TAB_SWITCHES = 3;
const MAX_AWAY_DURATION_MS = 2 * 60 * 1000; // 2 minutes

const MOTIVATIONAL_QUOTES: string[] = [
  "Neural pathways optimizing... Your focus is crystallizing into pure productivity!",
  "Quantum consciousness engaged! You're entering the flow state of champions!",
  "Synaptic firing at maximum efficiency! Your mind is a precision instrument!",
  "Cognitive enhancement protocol active! You're transcending ordinary limitations!",
  "Mental bandwidth expanding... You're operating at genius-level capacity!",
  "Focus matrix initialized! Your attention is laser-focused and unstoppable!",
  "Productivity algorithms engaged! You're in the zone of infinite possibility!",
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
  "Believe you can and you're halfway there. - Theodore Roosevelt"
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

export type Theme = 'solar' | 'zen' | 'cyber' | null;

interface ThemeOption {
  id: NonNullable<Theme>;
  name: string;
  description: string;
  icon: React.ElementType;
  imageSrc: string;
  imageHint: string;
  backgroundClass: string;
}

const themeOptions: ThemeOption[] = [
  { id: 'solar', name: 'Solar System Voyage', description: 'Explore the cosmos. Your journey to productivity begins now.', icon: ZapIcon, imageSrc: 'https://placehold.co/300x200.png', imageHint: 'solar system planets', backgroundClass: 'theme-solar-bg' },
  { id: 'zen', name: 'Zen Garden Focus', description: 'Find tranquility. Let the gentle currents of focus guide you.', icon: SproutIcon, imageSrc: 'https://placehold.co/300x200.png', imageHint: 'zen garden nature', backgroundClass: 'theme-zen-bg' },
  { id: 'cyber', name: 'Data Stream Nexus', description: 'Interface with the data stream. Optimize your cognitive flow.', icon: VenetianMaskIcon, imageSrc: 'https://placehold.co/300x200.png', imageHint: 'cyberpunk city data', backgroundClass: 'theme-cyber-bg' },
];


export default function FocusFlowApp(): React.JSX.Element {
  const { toast } = useToast();
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(DEFAULT_SESSION_DURATION_MINUTES);

  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(MOTIVATIONAL_QUOTES[0]);
  const [distractionModeEnabled, setDistractionModeEnabled] = useState(false);
  const isTabActive = useScreenVisibility();
  const [showSettings, setShowSettings] = useState(false);
  const [lastQuoteSetTime, setLastQuoteSetTime] = useState(0);

  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [awayStartTime, setAwayStartTime] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatResponding, setIsChatResponding] = useState(false);

  const [isInFullscreen, setIsInFullscreen] = useState(false);
  const [isSessionPrimed, setIsSessionPrimed] = useState(false);
  const [timerStatusMessage, setTimerStatusMessage] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const [selectedTheme, setSelectedTheme] = useState<Theme>(null);
  const [isThemeViewActive, setIsThemeViewActive] = useState(false);

  const handleTimerEnd = useCallback(() => {
    toast({
      title: "Session Complete!",
      description: `You've completed a ${sessionDurationMinutes}-minute focus session. Neural recalibration successful!`,
      duration: 7000,
    });
    setMotivationalMessage("🎉 Neural enhancement cycle complete! Your mind is now operating at peak efficiency!");
    setTabSwitchCount(0);
    setIsSessionPrimed(false);
    setSelectedTheme(null);
    setIsThemeViewActive(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on session end:", err));
    }
    setIsInFullscreen(false);
  }, [sessionDurationMinutes, toast]);

  const {
    timeRemainingSeconds,
    isActive,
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
    setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setResetSignal(prev => prev + 1);
    setChatMessages([]);
    setIsSessionPrimed(false);
    setSelectedTheme(null);
    setIsThemeViewActive(false);
    setTimerStatusMessage(null);

    toast({
      title: isViolation ? "Session Integrity Compromised!" : "Session Reset",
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

  const handleAppFullscreenChange = useCallback(() => {
    const appIsCurrentlyFullscreen = !!document.fullscreenElement;
    setIsInFullscreen(appIsCurrentlyFullscreen);
    console.log("Fullscreen changed. Is fullscreen:", appIsCurrentlyFullscreen);

    if (!appIsCurrentlyFullscreen && isSessionPrimed) {
        pauseTimer();
        setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen mode to operate.");
        // If user exits fullscreen while in theme view, also exit theme view
        // No, let user explicitly exit theme view with its button.
        // if (isThemeViewActive) {
        //     setIsThemeViewActive(false);
        // }
    }
  }, [isSessionPrimed, pauseTimer]);


  useEffect(() => {
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, [handleAppFullscreenChange]);


 useEffect(() => {
    if (!isSessionPrimed) {
      pauseTimer();
      if (timerStatusMessage) setTimerStatusMessage(null);
      // if (isThemeViewActive) setIsThemeViewActive(false); // Don't auto-exit here if session is not primed.
      return;
    }

    // Session is primed, manage timer based on fullscreen, tab, and theme view
    if (isThemeViewActive) { // IMMERSIVE THEME VIEW IS ACTIVE
        console.log("Effect: In Immersive Theme. Fullscreen:", isInFullscreen, "Tab Active:", isTabActive);
        if (isInFullscreen && isTabActive) {
            startTimer();
            setTimerStatusMessage(null);
        } else {
            pauseTimer();
            if (!isInFullscreen) {
                setTimerStatusMessage("Timer paused. Immersive theme requires fullscreen.");
            } else if (!isTabActive) {
                setTimerStatusMessage("Timer paused. Return to this tab for immersive theme.");
            }
        }
    } else { // MAIN APP VIEW (NOT IMMERSIVE THEME)
      console.log("Effect: In Main App View. Fullscreen:", isInFullscreen, "Tab Active:", isTabActive);
      if (isInFullscreen && isTabActive && selectedTheme) { // Also require a theme to be selected if we were in theme selector
        startTimer();
        setTimerStatusMessage(null);
        if (elapsedInSessionSeconds === 0 && (!motivationalMessage || motivationalMessage === MOTIVATIONAL_QUOTES[0])) {
          setRandomQuote();
        }
      } else if (isInFullscreen && isTabActive && !selectedTheme && !isThemeViewActive) { // Theme selection phase
        pauseTimer(); // Timer should be paused while selecting a theme
        setTimerStatusMessage("Select a theme to begin your focus session.");
      } else {
        pauseTimer();
        if (!isInFullscreen) {
          setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen mode to continue.");
        } else if (!isTabActive) {
           setTimerStatusMessage("Timer paused. Return to this tab to continue focus session.");
        }
      }
    }
  }, [
    isSessionPrimed,
    isInFullscreen,
    isTabActive,
    isThemeViewActive,
    selectedTheme, // Added selectedTheme as a dependency
    startTimer,
    pauseTimer,
    elapsedInSessionSeconds,
    motivationalMessage,
    setRandomQuote,
    timerStatusMessage,
  ]);


  useEffect(() => {
    if (!isTabActive && isSessionPrimed && isActive) {
      if (awayStartTime === null) {
        const newSwitchCount = tabSwitchCount + 1;
        setTabSwitchCount(newSwitchCount);
        setAwayStartTime(Date.now());
        toast({
          title: "Tab Inactive - Focus Protocol Integrity Warning!",
          description: `Timer continues. Tab Changes: ${newSwitchCount}/${MAX_TAB_SWITCHES}. Return within ${MAX_AWAY_DURATION_MS / 60000} min.`,
          variant: "destructive",
          duration: 7000,
        });

        if (newSwitchCount > MAX_TAB_SWITCHES) {
          if (document.fullscreenElement) {
            document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on violation:", err));
          }
          handleFullReset(`Maximum Tab Change limit (${MAX_TAB_SWITCHES}) exceeded. Session integrity compromised. Neural recalibration required.`, true);
        }
      }
    } else if (isTabActive && isSessionPrimed && awayStartTime) {
      setAwayStartTime(null);
      toast({
        title: "Tab Active",
        description: "Focus stream re-established. Welcome back.",
        duration: 3000,
      });
    }
  }, [isTabActive, isSessionPrimed, isActive, tabSwitchCount, awayStartTime, handleFullReset, toast]);


  useEffect(() => {
    let awayCheckInterval: NodeJS.Timeout | null = null;
    if (!isTabActive && awayStartTime && isSessionPrimed && isActive) {
      awayCheckInterval = setInterval(() => {
        if (awayStartTime && isSessionPrimed && isActive && (Date.now() - awayStartTime > MAX_AWAY_DURATION_MS)) {
          if (document.fullscreenElement) {
            document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on violation:", err));
          }
          handleFullReset(`Extended off-grid activity detected (>${MAX_AWAY_DURATION_MS / 60000} minutes). Session integrity compromised. Neural recalibration required.`, true);
          if (awayCheckInterval) clearInterval(awayCheckInterval);
        }
      }, 1000);
    }
    return () => {
      if (awayCheckInterval) clearInterval(awayCheckInterval);
    };
  }, [isTabActive, awayStartTime, isSessionPrimed, isActive, handleFullReset]);


  useEffect(() => {
    setDuration(sessionDurationMinutes * 60);
    if (!isSessionPrimed) {
      setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
      setChatMessages([]);
      setLastQuoteSetTime(0);
      setSelectedTheme(null);
      setIsThemeViewActive(false);
    }
  }, [sessionDurationMinutes, setDuration, isSessionPrimed]);


  useEffect(() => {
    if (isSessionPrimed && isInFullscreen && isTabActive && isActive && !isThemeViewActive) {
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastQuoteElapsedMinutes = Math.floor(lastQuoteSetTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % QUOTE_UPDATE_INTERVAL_MINUTES === 0 && elapsedMinutes > lastQuoteElapsedMinutes) {
        setRandomQuote();
      }
    }
  }, [isSessionPrimed, isInFullscreen, isTabActive, isActive, elapsedInSessionSeconds, setRandomQuote, lastQuoteSetTime, isThemeViewActive]);


  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (distractionModeEnabled) {
        document.title = "DND MODE // FocusFlow";
      } else {
        document.title = "FocusFlow - Neural Enhancement Suite";
      }
    }
  }, [distractionModeEnabled]);

  const handleStartSessionClick = useCallback(() => {
    if (!isSessionPrimed) {
        resetTimer(sessionDurationMinutes * 60);
        setChatMessages([]);
        setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
        setLastQuoteSetTime(0);
        setTabSwitchCount(0);
        setAwayStartTime(null);
        setSelectedTheme(null);
        setIsThemeViewActive(false);
        setIsSessionPrimed(true); // Prime the session

        if (cardRef.current && !document.fullscreenElement) {
            cardRef.current.requestFullscreen().catch(_err => {
                 toast({ title: "Fullscreen Required", description: "FocusFlow operates in fullscreen. Please enable it manually if not automatic.", variant: "default", duration: 7000 });
                 setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen mode to start.");
            });
        } else if (document.fullscreenElement) {
           setIsInFullscreen(true); // Ensure state is correct if already fullscreen
        }
        // Timer will start via useEffect once conditions (fullscreen, tab active, theme selected) are met
    }
  }, [isSessionPrimed, sessionDurationMinutes, resetTimer, toast]);

  const handleEnterImmersiveTheme = (themeId: Theme) => {
    console.log("Entering immersive theme:", themeId, "Is fullscreen:", isInFullscreen);
    if (!isInFullscreen) {
        toast({ title: "Fullscreen Required", description: "Please ensure the app is in fullscreen to enter immersive themes.", variant: "default" });
        return;
    }
    setSelectedTheme(themeId);
    setIsThemeViewActive(true);
    console.log("States after setting immersive theme: selectedTheme=", themeId, "isThemeViewActive=true");
  };

  const handleExitImmersiveTheme = useCallback(() => {
    console.log("Exiting immersive theme view.");
    setIsThemeViewActive(false);
    setSelectedTheme(null); // Optional: Reset selected theme or keep it for ambient background
    // Timer logic will adjust in useEffect
  }, []);


  const handleSessionResetButton = () => {
    const reason = isSessionPrimed && isActive
      ? "Session manually reset during active focus."
      : (isSessionPrimed ? "Session reset." : "Settings reset before start.");

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
    }
    handleFullReset(reason, false);
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
    if (!isSessionPrimed) {
        resetTimer(newDuration * 60);
        setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
        setLastQuoteSetTime(0);
        setChatMessages([]);
        setSelectedTheme(null);
        setIsThemeViewActive(false);
    }
  };

 const toggleSettings = () => {
    setShowSettings(prevShowSettings => {
        const nextShowSettings = !prevShowSettings;
        if (nextShowSettings && document.fullscreenElement) {
             document.exitFullscreen().catch(err => console.error("Error exiting fullscreen for settings:", err));
        } else if (!nextShowSettings && isSessionPrimed && cardRef.current && !document.fullscreenElement && !isThemeViewActive) {
            cardRef.current.requestFullscreen().catch(_ => {
                 toast({ title: "Fullscreen Required", description: "FocusFlow operates in fullscreen. Please enable it manually if not automatic.", variant: "default", duration: 7000 });
            });
        }
        if (isThemeViewActive && nextShowSettings) { // If opening settings, exit theme view
            setIsThemeViewActive(false);
            setSelectedTheme(null);
        }
        return nextShowSettings;
    });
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
    if (!isSessionPrimed || !isInFullscreen || !isTabActive || isThemeViewActive ) {
      toast({ title: "Chat Unavailable", description: "Chat is available in the main focus view when session is active, in fullscreen, and tab is active.", variant: "destructive" });
      return;
    }

    const newUserMessage: ChatMessage = { id: `user-${Date.now()}`, sender: 'user', text: messageText };
    setChatMessages(prev => [...prev, newUserMessage]);
    setIsChatResponding(true);

    try {
      const historyForGenkit: GenkitChatMessage[] = chatMessages.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
        isUser: msg.sender === 'user',
        isModel: msg.sender === 'bot',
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
      const errorBotMessage: ChatMessage = { id: `bot-error-${Date.now()}`, sender: 'bot', text: "Apologies, cognitive link to Gemini disrupted. Please retry." };
      setChatMessages(prev => [...prev, errorBotMessage]);
      toast({
        title: "Chat Transmission Error",
        description: "Failed to get a response from the Focus Assistant.",
        variant: "destructive",
      });
    } finally {
      setIsChatResponding(false);
    }
  };

  const ThemeSelectorCard = ({ theme, onSelect }: { theme: ThemeOption; onSelect: (themeId: Theme) => void; }) => (
    <Card
        className="cursor-pointer hover:shadow-primary/50 transition-shadow duration-300 ease-in-out overflow-hidden bg-card/70 backdrop-blur-sm border-primary/30"
        onClick={() => onSelect(theme.id)}
    >
        <div className="relative w-full h-32 sm:h-40">
            <Image src={theme.imageSrc} alt={theme.name} layout="fill" objectFit="cover" data-ai-hint={theme.imageHint} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        </div>
        <CardHeader className="p-3">
            <CardTitle className="flex items-center text-base sm:text-lg text-gradient-cyberpunk">
                <theme.icon className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                {theme.name}
            </CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-0">
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{theme.description}</p>
        </CardContent>
    </Card>
  );

  const currentThemeDetails = themeOptions.find(t => t.id === selectedTheme);
  const currentThemeName = currentThemeDetails?.name || 'None';

  const showMainContent = isSessionPrimed && !showSettings && !isThemeViewActive;
  const showThemeSelector = isSessionPrimed && isInFullscreen && !showSettings && !isThemeViewActive;
  const showImmersiveView = isSessionPrimed && isThemeViewActive && selectedTheme && currentThemeDetails;

  console.log("Render states: isSessionPrimed:", isSessionPrimed, "isThemeViewActive:", isThemeViewActive, "selectedTheme:", selectedTheme, "isInFullscreen:", isInFullscreen, "showSettings:", showSettings);
  if (showImmersiveView) {
    console.log("RENDERING IMMERSIVE VIEW with theme:", currentThemeDetails?.name);
  }


  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-2 sm:p-4 selection:bg-primary/30 selection:text-primary">
      <Card
        ref={cardRef}
        className={cn(
          "w-full max-w-xl xl:max-w-2xl rounded-xl overflow-hidden transition-all duration-300 ease-in-out holographic-panel-shadow",
          "bg-card/80 backdrop-blur-xl",
           // Main card is always styled for fullscreen if isInFullscreen is true
          isInFullscreen && "fixed inset-0 z-50 flex h-screen min-h-0 w-screen max-w-none flex-col rounded-none border-none",
          // Hide main card content if immersive view is active
          isThemeViewActive && "opacity-0 pointer-events-none"
        )}
      >
        <CardHeader className={cn("bg-transparent flex flex-row justify-between items-center p-4 border-b border-primary/20",
          isInFullscreen && "sticky top-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50" // Ensure header is above content, but below immersive view
        )}>
          <CardTitle className="text-3xl font-black tracking-wider text-gradient-cyberpunk">
            FocusFlow
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={toggleAppFullscreen} aria-label={isInFullscreen ? "Exit fullscreen" : "Enter fullscreen"} className="text-primary hover:bg-primary/10">
              {isInFullscreen ? <MinimizeIcon className="h-6 w-6" /> : <MaximizeIcon className="h-6 w-6" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleSettings} aria-label={showSettings ? "Close settings" : "Open settings"} className="text-primary hover:bg-primary/10">
              {showSettings ? <XIcon className="h-6 w-6" /> : <SettingsIcon className="h-6 w-6" />}
            </Button>
          </div>
        </CardHeader>

        <CardContent className={cn("space-y-4 md:space-y-6 p-4 pt-2 md:p-6 md:pt-2",
           // CardContent takes remaining space and scrolls if main app is fullscreen and theme is NOT active
          isInFullscreen && !isThemeViewActive && "flex-grow overflow-y-auto min-h-0"
        )}>
          {showSettings ? (
            <SessionConfiguration
              sessionDurationMinutes={sessionDurationMinutes}
              onDurationChange={handleDurationChange}
              disabled={isSessionPrimed}
            />
          ) : (
            <>
              <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
              {timerStatusMessage && (
                <div className="flex items-center justify-center text-sm text-yellow-400 p-2 bg-yellow-500/10 rounded-md border border-yellow-500/30">
                  <AlertTriangleIcon className="h-5 w-5 mr-2" />
                  {timerStatusMessage}
                </div>
              )}
              <ProgressDisplay
                timeRemainingSeconds={timeRemainingSeconds}
                sessionDurationSeconds={sessionDurationMinutes * 60}
              />
              <MotivationalMessage message={motivationalMessage} />

              <SessionControls
                isSessionPrimed={isSessionPrimed}
                isActive={isActive}
                isPaused={isPaused}
                onStartSession={handleStartSessionClick}
                onReset={handleSessionResetButton}
              />
               <div className="text-sm text-center text-muted-foreground -mt-2 space-y-1">
                <div>
                  Tab Changes: {tabSwitchCount} / {MAX_TAB_SWITCHES}
                  {awayStartTime && !isTabActive && isSessionPrimed && isActive && (
                  <span className="ml-2 text-destructive font-semibold">(Warning: Off-grid. Timer active!)</span>
                  )}
                </div>
              </div>

              {/* Main content tools - Show if session primed AND not in theme view AND not in settings */}
              {showMainContent && (
                <>
                  <Separator className="my-4 border-primary/20" />
                  <FocusChatBox
                    messages={chatMessages}
                    onSendMessage={handleSendMessage}
                    isResponding={isChatResponding}
                    disabled={!isSessionPrimed || !isInFullscreen || !isTabActive || isThemeViewActive}
                  />
                  <Separator className="my-4 border-primary/20" />
                  <div className="space-y-4">
                    <YouTubePlayer key={`youtube-${resetSignal}`} />
                    <PdfViewer key={`pdf-${resetSignal}`} />
                  </div>
                </>
              )}

               {/* Theme Selector - Show if session primed, app is fullscreen, AND not currently in theme view, AND not in settings */}
              {showThemeSelector && (
                 <div className="mt-6 p-4 border-t border-primary/20">
                    <h3 className="text-lg font-semibold text-center text-primary mb-3">
                     ✨ Enter Immersive Environment
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {themeOptions.map(theme => (
                            <ThemeSelectorCard
                                key={theme.id}
                                theme={theme}
                                onSelect={handleEnterImmersiveTheme}
                            />
                        ))}
                    </div>
                </div>
              )}
            </>
          )}
          {/* Settings-independent content - Show if NOT settings view AND NOT in theme view */}
          {!showSettings && !isThemeViewActive && (
            <>
              <Separator className="my-4 border-primary/20" />
              <div className="space-y-4 pt-2">
                <DistractionModeToggle
                  isEnabled={distractionModeEnabled}
                  onToggle={setDistractionModeEnabled}
                />
                <ScreenProctorDisplay isTabActive={isTabActive} />
              </div>
            </>
          )}
        </CardContent>
        <CardFooter className={cn("bg-transparent p-3 border-t border-primary/20",
          isInFullscreen && !isThemeViewActive && "sticky bottom-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50" // Ensure footer is above content, but below immersive view
        )}>
          <p className="text-xs text-muted-foreground text-center w-full">
            {timerStatusMessage ? timerStatusMessage :
             (isSessionPrimed && !isTabActive && isActive ? "Warning: Tab lost focus. Timer active!" :
             (isTabActive || !isSessionPrimed ? "Initialize neural enhancement protocol." : "System nominal. Awaiting input."))}
             {selectedTheme && !isThemeViewActive && ` Active Ambient Theme: ${currentThemeName}`}
          </p>
        </CardFooter>
      </Card>

      {/* Immersive Theme View - Rendered as an overlay on top if active */}
      {showImmersiveView && (
        <ThemeEnvironmentView
          theme={selectedTheme!} // selectedTheme will be non-null here due to showImmersiveView condition
          themeName={currentThemeDetails!.name} // currentThemeDetails will be non-null here
          themeBackgroundClass={currentThemeDetails!.backgroundClass} // currentThemeDetails will be non-null here
          timeRemainingSeconds={timeRemainingSeconds}
          onExit={handleExitImmersiveTheme}
        />
      )}
    </div>
  );
}
