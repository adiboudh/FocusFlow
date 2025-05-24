
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon, ZapIcon, SproutIcon, VenetianMaskIcon, ImageIcon, UploadCloudIcon, RocketIcon, TreePineIcon, NetworkIcon } from 'lucide-react';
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
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Act as if what you do makes a difference. It does. - William James",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
  "Hardships often prepare ordinary people for an extraordinary destiny. - C.S. Lewis",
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
  "Don’t wait for opportunity. Create it."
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

export interface ThemeOption {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  imageUrl: string | null; // Can be null if no specific preview image
  htmlSrc?: string; // For iframe-based themes if we re-introduce
}

const initialThemeOptions: ThemeOption[] = [
  { id: 't0', name: 'T:0 Solar Voyage', description: 'Explore the cosmos. A journey through planets and stars.', icon: RocketIcon, imageUrl: 'https://placehold.co/300x200/000033/00ffff.png&text=Solar+Voyage' },
  { id: 't1', name: 'T:1 Zen Garden', description: 'Find tranquility. A peaceful garden with gentle sounds.', icon: TreePineIcon, imageUrl: 'https://placehold.co/300x200/228B22/F0F8FF.png&text=Zen+Garden' },
  { id: 't2', name: 'T:2 Data Nexus', description: 'Dive into the matrix. A world of flowing data streams.', icon: NetworkIcon, imageUrl: 'https://placehold.co/300x200/001122/00ff88.png&text=Data+Nexus' },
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
  const customThemeInputRef = useRef<HTMLInputElement>(null);


  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [selectedThemeImageUrl, setSelectedThemeImageUrl] = useState<string | null>(null); // This will hold URL for ThemeEnvironmentView
  const [customUploadedTheme, setCustomUploadedTheme] = useState<ThemeOption | null>(null);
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
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null);
    setCustomUploadedTheme(null);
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
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null);
    setCustomUploadedTheme(null);
    if (customThemeInputRef.current) {
      customThemeInputRef.current.value = "";
    }
    setIsThemeViewActive(false);
    setTimerStatusMessage(null);

    toast({
      title: isViolation ? "Session Integrity Compromised!" : "Session Reset",
      description: reason,
      variant: isViolation ? "destructive" : "default",
      duration: 7000,
    });
     if (document.fullscreenElement) { // Ensure exiting fullscreen on any reset
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
      setIsInFullscreen(false); // Explicitly set state
    }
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
    // console.log("Fullscreen changed. App is fullscreen:", appIsCurrentlyFullscreen, "Theme view active:", isThemeViewActive);
    if (!appIsCurrentlyFullscreen && isSessionPrimed) {
      // If fullscreen is exited and a session was primed, pause the timer and update status.
      // User has to re-enter fullscreen for session to continue.
      if (isActive && !isPaused) pauseTimer();
      // If user was in immersive theme view and exited fullscreen, also exit immersive theme.
      // This simplifies state management as immersive view is tied to fullscreen.
      if (isThemeViewActive) {
        setIsThemeViewActive(false);
      }
      setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen.");
    }
  }, [isSessionPrimed, isActive, isPaused, pauseTimer, isThemeViewActive]);


  useEffect(() => {
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, [handleAppFullscreenChange]);

 useEffect(() => {
    // console.log('[EFFECT] States:', {isSessionPrimed, isInFullscreen, isTabActive, isThemeViewActive, isActive, isPaused, timerStatusMessage});
    if (!isSessionPrimed) {
      if (isActive || isPaused) pauseTimer();
      if (timerStatusMessage !== "Initialize neural enhancement protocol.") {
          // setTimerStatusMessage("Initialize neural enhancement protocol."); // Or null if preferred initially
      }
      return;
    }

    // Session is primed, manage timer based on fullscreen, tab active, and theme view
    if (isThemeViewActive) { // USER IS IN IMMERSIVE THEME VIEW
      if (isInFullscreen && isTabActive) { // Conditions to run timer IN THEME VIEW
        if (isPaused && isActive) startTimer(); // Resume if was paused by other conditions
        else if (!isActive) startTimer(); // Start if not already active
        setTimerStatusMessage(null);
      } else { // Conditions to pause timer IN THEME VIEW
        if (isActive && !isPaused) pauseTimer();
        if (!isInFullscreen) {
          setTimerStatusMessage("Timer paused. Immersive theme requires fullscreen.");
        } else if (!isTabActive) {
          setTimerStatusMessage("Timer paused. Return to this tab for immersive theme.");
        }
      }
    } else { // USER IS IN MAIN APP VIEW (NOT IMMERSIVE THEME)
      if (isInFullscreen && isTabActive) { // Conditions to run timer IN MAIN VIEW
        if (isPaused && isActive) startTimer();
        else if (!isActive) startTimer();
        setTimerStatusMessage(null);

        if (elapsedInSessionSeconds === 0 && (!motivationalMessage || motivationalMessage === MOTIVATIONAL_QUOTES[0])) {
          setRandomQuote();
        }
      } else { // Conditions to pause timer IN MAIN VIEW
        if (isActive && !isPaused) pauseTimer();
        if (!isInFullscreen) {
          setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen to continue.");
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
    isActive,
    isPaused,
    startTimer,
    pauseTimer,
    elapsedInSessionSeconds,
    motivationalMessage,
    setRandomQuote,
    timerStatusMessage, // Added to re-evaluate messages
  ]);

  useEffect(() => {
    if (!isTabActive && isSessionPrimed && isActive && !isPaused) { // Only count if timer was running actively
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
  }, [isTabActive, isSessionPrimed, isActive, isPaused, tabSwitchCount, awayStartTime, handleFullReset, toast]);


  useEffect(() => {
    let awayCheckInterval: NodeJS.Timeout | null = null;
    if (!isTabActive && awayStartTime && isSessionPrimed && isActive && !isPaused) {
      awayCheckInterval = setInterval(() => {
        if (awayStartTime && (Date.now() - awayStartTime > MAX_AWAY_DURATION_MS)) {
          handleFullReset(`Extended off-grid activity detected (>${MAX_AWAY_DURATION_MS / 60000} minutes). Session integrity compromised. Neural recalibration required.`, true);
          if (awayCheckInterval) clearInterval(awayCheckInterval);
        }
      }, 1000);
    }
    return () => {
      if (awayCheckInterval) clearInterval(awayCheckInterval);
    };
  }, [isTabActive, awayStartTime, isSessionPrimed, isActive, isPaused, handleFullReset]);

  useEffect(() => {
    setDuration(sessionDurationMinutes * 60);
    if (!isSessionPrimed) {
      setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
      setChatMessages([]);
      setLastQuoteSetTime(0);
      setSelectedThemeId(null);
      setSelectedThemeImageUrl(null);
      setCustomUploadedTheme(null);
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
        setSelectedThemeId(null);
        setSelectedThemeImageUrl(null);
        setCustomUploadedTheme(null);
        setIsThemeViewActive(false); // Ensure theme view is not active on new session
        setIsSessionPrimed(true);

        if (cardRef.current && !document.fullscreenElement) {
            cardRef.current.requestFullscreen().catch(_err => {
                 toast({ title: "Fullscreen Recommended", description: "FocusFlow operates best in fullscreen. Please enable it manually if not automatic.", variant: "default", duration: 7000 });
                 setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen to start.");
            });
        } else if (document.fullscreenElement) {
           setIsInFullscreen(true); // Ensure state is synced if already fullscreen
        }
    }
  }, [isSessionPrimed, sessionDurationMinutes, resetTimer, toast]);

  const handleEnterImmersiveTheme = (theme: ThemeOption) => {
    // console.log("Entering immersive theme:", theme.name, "Image URL:", theme.imageUrl);
    if (!isInFullscreen) {
        toast({ title: "Fullscreen Required", description: "Please ensure the app is in fullscreen to enter immersive themes.", variant: "default" });
        return;
    }
    setSelectedThemeId(theme.id);
    setSelectedThemeImageUrl(theme.imageUrl); // Use theme.imageUrl
    setIsThemeViewActive(true);
  };

  const handleExitImmersiveTheme = useCallback(() => {
    // console.log("Exiting immersive theme.");
    setIsThemeViewActive(false);
    // Timer logic will be handled by the main useEffect when isThemeViewActive changes
  }, []);

  const handleSessionResetButton = () => {
    const reason = isSessionPrimed
      ? "Session manually reset during active focus."
      : "Settings reset before start.";
    handleFullReset(reason, false); // handleFullReset already exits fullscreen
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
    if (!isSessionPrimed) { // Only apply immediately if session not primed
        resetTimer(newDuration * 60);
        setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
        setLastQuoteSetTime(0);
        setChatMessages([]);
        setSelectedThemeId(null);
        setSelectedThemeImageUrl(null);
        setCustomUploadedTheme(null);
        setIsThemeViewActive(false);
    }
  };

  const toggleSettings = () => {
    setShowSettings(prevShowSettings => {
        const nextShowSettings = !prevShowSettings;
        if (nextShowSettings && document.fullscreenElement) {
             document.exitFullscreen().catch(err => console.error("Error exiting fullscreen for settings:", err));
             // Fullscreen change handler will set isInFullscreen to false
        } else if (!nextShowSettings && isSessionPrimed && cardRef.current && !document.fullscreenElement ) {
            // If closing settings and session is primed, re-enter fullscreen
            cardRef.current.requestFullscreen().catch(_ => {
                 toast({ title: "Fullscreen Required", description: "FocusFlow operates in fullscreen. Please enable it manually if not automatic.", variant: "default", duration: 7000 });
            });
        }
        // If opening settings while in immersive view, exit immersive view
        if (nextShowSettings && isThemeViewActive) {
            setIsThemeViewActive(false);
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
      toast({ title: "Chat Unavailable", description: "Chat is available in the main focus view when session is active, in fullscreen, tab is active, and not in immersive theme.", variant: "destructive" });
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

  const handleCustomThemeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newCustomTheme: ThemeOption = {
          id: 'custom',
          name: 'My Theme',
          description: file.name,
          icon: ImageIcon,
          imageUrl: reader.result as string,
        };
        setCustomUploadedTheme(newCustomTheme);
        toast({ title: 'Custom theme uploaded!', description: 'Select "My Theme" to use it.' });
      };
      reader.readAsDataURL(file);
    } else {
      toast({ title: 'Invalid file', description: 'Please upload an image file.', variant: 'destructive' });
    }
    if (event.target) {
      event.target.value = ""; // Allow uploading the same file again
    }
  };


  const ThemeSelectorCard = ({ theme, onSelect }: { theme: ThemeOption; onSelect: (theme: ThemeOption) => void; }) => (
    <Card
        className="cursor-pointer hover:shadow-primary/50 transition-shadow duration-300 ease-in-out overflow-hidden bg-card/70 backdrop-blur-sm border-primary/30 group"
        onClick={() => onSelect(theme)}
    >
        <div className="relative w-full h-32 sm:h-40">
             {theme.imageUrl && (theme.imageUrl.startsWith('data:') || theme.imageUrl.startsWith('http')) ? (
                theme.imageUrl.startsWith('data:') ? (
                    <img src={theme.imageUrl} alt={theme.name} className="w-full h-full object-cover" />
                ) : (
                    <Image src={theme.imageUrl} alt={theme.name} layout="fill" objectFit="cover" />
                )
            ) : (
                 <div className="w-full h-full object-cover bg-muted flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-muted-foreground" />
                 </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/50 transition-colors"></div>
        </div>
        <CardHeader className="p-3">
            <CardTitle className="flex items-center text-base sm:text-lg text-gradient-cyberpunk group-hover:text-primary transition-colors">
                <theme.icon className="mr-2 h-4 w-4 sm:h-5 sm:w-5 text-primary group-hover:text-accent transition-colors" />
                {theme.name}
            </CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-0">
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{theme.description}</p>
        </CardContent>
    </Card>
  );

  const allDisplayableThemes = customUploadedTheme ? [...initialThemeOptions, customUploadedTheme] : initialThemeOptions;

  const currentThemeDetails = allDisplayableThemes.find(t => t.id === selectedThemeId);

  const showImmersiveThemeSelector = isSessionPrimed && isInFullscreen && !showSettings && !isThemeViewActive;

  // This condition determines if ThemeEnvironmentView should be rendered INSIDE the Card
  const showImmersiveViewInsideCard = isSessionPrimed && isThemeViewActive && selectedThemeId && selectedThemeImageUrl && currentThemeDetails;

  // console.log("Render FocusFlowApp. showImmersiveViewInsideCard:", showImmersiveViewInsideCard, "selectedThemeImageUrl:", selectedThemeImageUrl);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-2 sm:p-4 selection:bg-primary/30 selection:text-primary">
      <Card
        ref={cardRef}
        className={cn(
          "w-full max-w-xl xl:max-w-2xl rounded-xl overflow-hidden transition-all duration-300 ease-in-out holographic-panel-shadow",
          "bg-card/80 backdrop-blur-xl",
           // This makes the Card itself take fullscreen
          isInFullscreen && "fixed inset-0 z-50 flex h-screen min-h-0 w-screen max-w-none flex-col rounded-none border-none"
           // Hiding main card content when immersive view is active IS NOT NEEDED if ThemeEnvironmentView is the sole child
        )}
      >
        {showImmersiveViewInsideCard ? (
            <ThemeEnvironmentView
                themeName={currentThemeDetails!.name}
                backgroundImageUrl={selectedThemeImageUrl} // This is now correctly the image URL for the background
                timeRemainingSeconds={timeRemainingSeconds}
                onExit={handleExitImmersiveTheme}
            />
        ) : (
            <> {/* Main app content rendered when not in immersive theme view */}
            <CardHeader className={cn("bg-transparent flex flex-row justify-between items-center p-4 border-b border-primary/20",
              isInFullscreen && "sticky top-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50"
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
              isInFullscreen && "flex-grow overflow-y-auto min-h-0" // Ensure CardContent scrolls when Card is fullscreen
            )}>
              {showSettings ? (
                <SessionConfiguration
                  sessionDurationMinutes={sessionDurationMinutes}
                  onDurationChange={handleDurationChange}
                  disabled={isSessionPrimed && isActive}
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
                      {awayStartTime && !isTabActive && isSessionPrimed && isActive && !isPaused && (
                      <span className="ml-2 text-destructive font-semibold">(Warning: Off-grid. Timer active!)</span>
                      )}
                    </div>
                  </div>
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

                      {showImmersiveThemeSelector && (
                        <div className="mt-6 p-4 border-t border-primary/20">
                            <h3 className="text-lg font-semibold text-center text-primary mb-3">
                            ✨ Enter Immersive Environment
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                {initialThemeOptions.map(theme => (
                                    <ThemeSelectorCard
                                        key={theme.id}
                                        theme={theme}
                                        onSelect={handleEnterImmersiveTheme}
                                    />
                                ))}
                                {customUploadedTheme && (
                                  <ThemeSelectorCard
                                    key={customUploadedTheme.id}
                                    theme={customUploadedTheme}
                                    onSelect={handleEnterImmersiveTheme}
                                  />
                                )}
                            </div>
                             <div className="mt-4 pt-4 border-t border-primary/30">
                                <h4 className="text-md font-semibold text-center text-primary mb-2">Upload Your Own Theme</h4>
                                <div className="flex flex-col items-center space-y-2">
                                  <div className="relative w-full max-w-xs">
                                    <Input
                                        ref={customThemeInputRef}
                                        id="custom-theme-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleCustomThemeUpload}
                                        className="hidden" // Hidden, triggered by label
                                    />
                                    <Button asChild variant="outline" className="w-full btn-light-sweep border-primary/40 hover:bg-primary/10 hover:text-primary">
                                      <label htmlFor="custom-theme-upload" className="cursor-pointer flex items-center justify-center">
                                        <UploadCloudIcon className="mr-2 h-4 w-4" /> Select Image
                                      </label>
                                    </Button>
                                  </div>
                                   <p className="text-xs text-muted-foreground">Select an image for a custom immersive background.</p>
                                   {customUploadedTheme && <p className="text-xs text-green-400">Custom theme ready: {customUploadedTheme.description}</p>}
                                </div>
                            </div>
                        </div>
                      )}
                    </>
                </>
              )}
              {!showSettings && (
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
              isInFullscreen && "sticky bottom-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50"
            )}>
              <p className="text-xs text-muted-foreground text-center w-full">
                {timerStatusMessage ? timerStatusMessage :
                (isSessionPrimed && !isTabActive && isActive && !isPaused ? "Warning: Tab lost focus. Timer active!" :
                (isSessionPrimed && !isActive && !isPaused ? "Primed. Awaiting conditions..." : // New state
                (isTabActive || !isSessionPrimed ? "Initialize neural enhancement protocol." : "System nominal. Awaiting input.")))}
                 {selectedThemeId && !isThemeViewActive && currentThemeDetails && ` Ambient Hint: ${currentThemeDetails.name}`}
              </p>
            </CardFooter>
          </>
        )}
      </Card>
    </div>
  );
}
