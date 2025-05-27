
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon, ImageIcon, UploadCloudIcon, SproutIcon, InfoIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateFocusChatResponse, type FocusChatInput } from '@/ai/flows/focus-chat-flow';
import { type QuizOutput, generateQuiz as generateTopicQuiz } from '@/ai/flows/quiz-flow';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";


import { TimerDisplay } from './TimerDisplay';
import { ProgressDisplay } from './ProgressDisplay';
import { SessionControls } from './SessionControls';
import { SessionConfiguration } from './SessionConfiguration';
import { MotivationalMessage } from './MotivationalMessage';
import { YouTubePlayer } from './YouTubePlayer';
import { PdfViewer } from './PdfViewer';
import { FocusChatBox } from './FocusChatBox';
import { ThemeEnvironmentView } from './ThemeEnvironmentView';
import { QuizPromptDialog } from './QuizPromptDialog';
import { QuizDisplay, type UserAnswer } from './QuizDisplay';
import { NotesQuizGenerator } from './NotesQuizGenerator';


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
  imageUrl?: string;
}

const initialThemeOptions: ThemeOption[] = [
   { id: 't0', name: 'T:0 Majestic Crane', description: 'Find focus with the serene crane in a misty morning.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't1', name: 'T:1 Autumn Calm', description: 'Embrace the tranquility of fall foliage by a peaceful lake.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't2', name: 'T:2 Forest Light', description: 'Sunlight filtering through a lush, ancient forest canopy.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/459203/pexels-photo-459203.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' }
];


export default function FocusFlowApp(): React.JSX.Element {
  const { toast } = useToast();
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(DEFAULT_SESSION_DURATION_MINUTES);
  const [newDurationInput, setNewDurationInput] = useState(sessionDurationMinutes.toString());
  const [showDurationEditor, setShowDurationEditor] = useState(false);


  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(MOTIVATIONAL_QUOTES[0]);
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

  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [selectedThemeImageUrl, setSelectedThemeImageUrl] = useState<string | null>(null);
  const [customUploadedTheme, setCustomUploadedTheme] = useState<ThemeOption | null>(null);
  const [isThemeViewActive, setIsThemeViewActive] = useState(false);
  const customThemeInputRef = useRef<HTMLInputElement>(null);

  const [showQuizPromptDialog, setShowQuizPromptDialog] = useState(false);
  const [activeQuizData, setActiveQuizData] = useState<QuizOutput | null>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [userQuizAnswers, setUserQuizAnswers] = useState<UserAnswer[]>([]);

  const handleTimerEnd = useCallback(() => {
    setTimeout(() => {
      toast({
        title: "Session Complete!",
        description: `You've completed a ${sessionDurationMinutes}-minute focus session. Neural recalibration successful!`,
        duration: 7000,
      });
    },0);
    setMotivationalMessage("🎉 Neural enhancement cycle complete! Your mind is now operating at peak efficiency!");
    setTabSwitchCount(0);
    if (!activeQuizData && !showQuizPromptDialog) {
        setShowQuizPromptDialog(true);
    }
  }, [sessionDurationMinutes, toast, activeQuizData, showQuizPromptDialog]);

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

  useEffect(() => {
    setNewDurationInput(sessionDurationMinutes.toString());
  }, [sessionDurationMinutes]);

  const handleFullReset = useCallback((reason: string, isViolation: boolean = false) => {
    const wasInImmersiveTheme = isThemeViewActive;
    const wasFullscreen = !!document.fullscreenElement;

    resetTimer(sessionDurationMinutes * 60);
    setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setResetSignal(prev => prev + 1);
    setChatMessages([]);
    setIsSessionPrimed(false);
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null); // Clear selected image for immersive view
    if (customThemeInputRef.current) {
      customThemeInputRef.current.value = ""; // Reset file input
    }
    setCustomUploadedTheme(null); // Clear the uploaded custom theme data
    setIsThemeViewActive(false);
    setTimerStatusMessage(null);
    setShowQuizPromptDialog(false);
    setActiveQuizData(null);
    setIsGeneratingQuiz(false);
    setUserQuizAnswers([]);
    setShowDurationEditor(false);

    setTimeout(() => {
        toast({
        title: isViolation ? "Session Integrity Compromised!" : "Session Reset",
        description: reason,
        variant: isViolation ? "destructive" : "default",
        duration: 7000,
        });
    }, 0);

    if (wasFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
    }
     setIsInFullscreen(false);
  }, [resetTimer, sessionDurationMinutes, toast, isThemeViewActive]);


  const setRandomQuote = useCallback(() => {
    if (MOTIVATIONAL_QUOTES.length > 0) {
      const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
      setMotivationalMessage(MOTIVATIONAL_QUOTES[randomIndex]);
      setLastQuoteSetTime(elapsedInSessionSeconds);
    }
  }, [elapsedInSessionSeconds]);

  const handleAppFullscreenChange = useCallback(() => {
    const appIsCurrentlyFullscreen = !!document.fullscreenElement && !!cardRef.current && document.fullscreenElement === cardRef.current;
    setIsInFullscreen(appIsCurrentlyFullscreen);

    if (!appIsCurrentlyFullscreen && isSessionPrimed && !isThemeViewActive) {
         // If exiting main app fullscreen (not from theme view exit)
         // pauseTimer(); // Timer logic is handled by the main useEffect
         // setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen.");
    } else if (appIsCurrentlyFullscreen && isThemeViewActive) {
        // This case is fine, user is in theme view, app is fullscreen
    } else if (appIsCurrentlyFullscreen && isSessionPrimed && !isThemeViewActive) {
        // Re-entered fullscreen for main app view
        // startTimer(); // Timer logic is handled by main useEffect
        // setTimerStatusMessage(null);
    }
  }, [isSessionPrimed, isThemeViewActive]);


  useEffect(() => {
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, [handleAppFullscreenChange]);


  useEffect(() => {
    if (!isSessionPrimed) {
      if (isActive || isPaused) pauseTimer();
      if (!isThemeViewActive && !activeQuizData && !showSettings && !showDurationEditor) setTimerStatusMessage("Activate session to begin.");
      return;
    }

    if (isThemeViewActive) {
        if (isTabActive) { // Fullscreen is implied by entering theme view, which requires main app fullscreen
            if (!isActive && !isPaused) startTimer();
            else if (isPaused) startTimer();
            setTimerStatusMessage(null);
        } else {
            if (isActive && !isPaused) pauseTimer();
            setTimerStatusMessage("Timer paused. Return to tab to continue immersive theme.");
        }
        return;
    }
    
    // Regular view (not immersive theme)
    if (isInFullscreen && isTabActive) {
        if (!isActive && !isPaused) startTimer();
        else if (isPaused) startTimer();
        setTimerStatusMessage(null);
    } else {
        if (isActive && !isPaused) pauseTimer();
        if (!isThemeViewActive && !activeQuizData && !showSettings && !showDurationEditor) {
            if (!isInFullscreen) setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen.");
            else if (!isTabActive) setTimerStatusMessage("Timer paused. Return to tab.");
        }
    }
  }, [isSessionPrimed, isInFullscreen, isTabActive, isActive, isPaused, startTimer, pauseTimer, isThemeViewActive, activeQuizData, showSettings, showDurationEditor]);


  useEffect(() => {
    if (!isSessionPrimed || !isActive || isPaused || (!isInFullscreen && !isThemeViewActive)) return;

    if (!isTabActive) {
      if (awayStartTime === null) {
        const newSwitchCount = tabSwitchCount + 1;
        setTabSwitchCount(newSwitchCount);
        setAwayStartTime(Date.now());
        setTimeout(() => {
            toast({
                title: "Tab Inactive - Focus Protocol Integrity Warning!",
                description: `Timer continues. Tab Changes: ${newSwitchCount}/${MAX_TAB_SWITCHES}. Return within ${MAX_AWAY_DURATION_MS / 60000} min.`,
                variant: "destructive",
                duration: 7000,
            });
        }, 0);

        if (newSwitchCount > MAX_TAB_SWITCHES) {
          handleFullReset(`Maximum Tab Change limit (${MAX_TAB_SWITCHES}) exceeded. Session integrity compromised. Neural recalibration required.`, true);
        }
      }
    } else if (isTabActive && awayStartTime) {
      setAwayStartTime(null);
      setTimeout(() => {
        toast({
          title: "Tab Active",
          description: "Focus stream re-established. Welcome back.",
          duration: 3000,
        });
      },0);
    }
  }, [isTabActive, isSessionPrimed, isActive, isPaused, tabSwitchCount, awayStartTime, handleFullReset, toast, isInFullscreen, isThemeViewActive]);


  useEffect(() => {
    let awayCheckInterval: NodeJS.Timeout | null = null;
    if (!isTabActive && awayStartTime && isSessionPrimed && isActive && !isPaused && (isInFullscreen || isThemeViewActive)) {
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
  }, [isTabActive, awayStartTime, isSessionPrimed, isActive, isPaused, handleFullReset, isInFullscreen, isThemeViewActive]);

  useEffect(() => {
    setDuration(sessionDurationMinutes * 60);
    if (!isSessionPrimed) {
        setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
        setChatMessages([]);
        setLastQuoteSetTime(0);
    }
  }, [sessionDurationMinutes, setDuration, isSessionPrimed]);

  useEffect(() => {
    if (isSessionPrimed && (isInFullscreen || isThemeViewActive) && isTabActive && isActive) {
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastQuoteElapsedMinutes = Math.floor(lastQuoteSetTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % QUOTE_UPDATE_INTERVAL_MINUTES === 0 && elapsedMinutes > lastQuoteElapsedMinutes) {
        setRandomQuote();
      }
    }
  }, [isSessionPrimed, isInFullscreen, isThemeViewActive, isTabActive, isActive, elapsedInSessionSeconds, setRandomQuote, lastQuoteSetTime]);

  const handleStartSessionClick = useCallback(async () => {
    if (isSessionPrimed || isActive) return;

    resetTimer(sessionDurationMinutes * 60);
    setChatMessages([]);
    setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setTimerStatusMessage(null);
    setActiveQuizData(null);
    setUserQuizAnswers([]);
    setIsThemeViewActive(false);
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null);

    if (cardRef.current && !document.fullscreenElement) {
      try {
        await cardRef.current.requestFullscreen();
        // setIsInFullscreen(true); // Will be set by event listener
        setIsSessionPrimed(true);
      } catch (err) {
        setIsSessionPrimed(true);
        setTimeout(() => {
            toast({ title: "Fullscreen Recommended", description: "FocusFlow operates best in fullscreen. Please enable it manually if auto-request failed.", variant: "default", duration: 7000 });
        },0);
      }
    } else if (cardRef.current && document.fullscreenElement === cardRef.current) {
      // setIsInFullscreen(true); // Already fullscreen, listener confirms
      setIsSessionPrimed(true);
    } else {
      setIsSessionPrimed(true);
    }
  }, [isSessionPrimed, isActive, sessionDurationMinutes, resetTimer, toast]);

  const handleEnterImmersiveTheme = useCallback((theme: ThemeOption) => {
    if (!isInFullscreen) {
        setTimeout(() => {
            toast({ title: "Fullscreen Required", description: "Please ensure the app is in fullscreen to enter immersive themes.", variant: "default" });
        }, 0);
        return;
    }
    setSelectedThemeId(theme.id);
    setSelectedThemeImageUrl(theme.imageUrl || null); // Ensure imageUrl is set
    setIsThemeViewActive(true);
    setTimerStatusMessage(null);
  }, [isInFullscreen, toast]);

  const handleExitImmersiveTheme = useCallback(() => {
    setIsThemeViewActive(false);
    // Timer will be handled by main useEffect.
    // Ensure main app is still fullscreen. If not, user exited FS while in theme.
    if (cardRef.current && !document.fullscreenElement) {
        setIsInFullscreen(false); // Update state if FS was exited manually
        // setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen.");
    } else if (cardRef.current && document.fullscreenElement === cardRef.current) {
        setIsInFullscreen(true); // Confirm still in FS.
    }
  }, []);

  const handleSessionResetButton = () => {
    const reason = "Session manually reset by user.";
    handleFullReset(reason, false);
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
  };

  const handleSetNewDurationFromPopover = () => {
    const newDur = parseInt(newDurationInput, 10);
    if (!isNaN(newDur) && newDur > 0) {
      handleDurationChange(newDur);
    }
    setShowDurationEditor(false);
  };

  const toggleSettings = () => {
    const nextShowSettings = !showSettings;
    if (nextShowSettings && isInFullscreen && !isThemeViewActive) {
        if (document.fullscreenElement === cardRef.current) {
          document.exitFullscreen().catch(err => console.error("Error exiting fullscreen for settings:", err));
        }
    } else if (!nextShowSettings && isSessionPrimed && cardRef.current && !document.fullscreenElement && !isThemeViewActive ) {
        // This part is tricky: only re-enter if session was already primed and they are just closing settings
        // If they started a session from settings, `handleStartSessionClick` would handle fullscreen
        // For simplicity, let's not auto-re-enter. User can click fullscreen button.
    }
    setShowSettings(nextShowSettings);
  };

  const toggleAppFullscreen = useCallback(() => {
    if (!cardRef.current) return;
    if (!document.fullscreenElement || document.fullscreenElement !== cardRef.current) {
      cardRef.current.requestFullscreen().catch(_err => {
        setTimeout(() => {
            toast({ title: "Fullscreen Error", description: "Could not enter fullscreen mode.", variant: "destructive" });
        },0);
      });
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(_err => {
          setTimeout(() => {
              toast({ title: "Fullscreen Error", description: "Could not exit fullscreen mode.", variant: "destructive" });
          },0);
        });
      }
    }
  }, [toast]);

  const handleSendMessage = async (messageText: string) => {
    if (!isSessionPrimed || (!isInFullscreen && !isThemeViewActive) || !isTabActive || (isThemeViewActive && !isTabActive) ) {
      setTimeout(() => {
        toast({ title: "Chat Unavailable", description: "Chat is active when session is running, in fullscreen/theme view, and tab is active.", variant: "destructive" });
      }, 0);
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
      const errorBotMessage: ChatMessage = { id: `bot-error-${Date.now()}`, sender: 'bot', text: "Apologies, cognitive link to Gemini disrupted. Please retry." };
      setChatMessages(prev => [...prev, errorBotMessage]);
       setTimeout(() => {
        toast({
            title: "Chat Transmission Error",
            description: "Failed to get a response from the Focus Assistant.",
            variant: "destructive",
        });
       }, 0);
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
          description: `Custom: ${file.name.substring(0, 20)}${file.name.length > 20 ? '...' : ''}`,
          icon: ImageIcon,
          imageUrl: reader.result as string,
        };
        setCustomUploadedTheme(newCustomTheme);
        setTimeout(() => {
          toast({ title: 'Custom theme uploaded!', description: 'Select "My Theme" and ensure app is in fullscreen to enter this immersive environment.' });
        },0);
      };
      reader.readAsDataURL(file);
    } else {
       setTimeout(() => {
        toast({ title: 'Invalid file', description: 'Please upload an image file (PNG, JPG, GIF, etc.).', variant: 'destructive' });
       }, 0);
    }
    if (event.target) {
      event.target.value = "";
    }
  };

  const handleStartQuizFromDialog = async (topic: string) => {
    setShowQuizPromptDialog(false);
    setIsGeneratingQuiz(true);
    setActiveQuizData(null);
    try {
      const quiz = await generateTopicQuiz({ inputType: 'topic', content: topic, numQuestions: 5, difficulty: 'medium' });
      setActiveQuizData(quiz);
    } catch (error: any) {
      console.error("Failed to generate topic quiz:", error);
       setTimeout(() => {
        toast({ title: "Quiz Error", description: error.message || "Could not generate the quiz. Please try again.", variant: "destructive" });
       }, 0);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleGeneratePdfQuiz = (quizData: QuizOutput) => {
    setActiveQuizData(quizData);
    setShowQuizPromptDialog(false); // Close prompt if open
  };


  const handleQuizComplete = (answers: UserAnswer[]) => {
    setUserQuizAnswers(answers);
    setTimeout(() => {
        toast({ title: "Quiz Submitted!", description: "Check your results." });
    },0);
  };

  const handleCloseQuizDisplay = () => {
    setActiveQuizData(null);
    setUserQuizAnswers([]);
    if(!isActive && !isPaused && timeRemainingSeconds <=0) { 
      setIsSessionPrimed(false); 
    }
  };


  const allDisplayableThemes = customUploadedTheme ? [...initialThemeOptions, customUploadedTheme] : initialThemeOptions;
  const currentThemeDetails = selectedThemeId ? allDisplayableThemes.find(t => t.id === selectedThemeId) : null;
  
  const isSessionConfigurable = !isSessionPrimed && !isActive && !isPaused && !showSettings && !isThemeViewActive && !activeQuizData && !isGeneratingQuiz;

  // Conditions for showing different UI sections
  const showImmersiveThemeSelectorUI = isSessionPrimed && isInFullscreen && !showSettings && !isThemeViewActive && !activeQuizData && !isGeneratingQuiz;
  const showImmersiveViewInsideCard = isSessionPrimed && isThemeViewActive && selectedThemeId && selectedThemeImageUrl && currentThemeDetails;
  const showMainFocusUI = isSessionPrimed && !showSettings && !isThemeViewActive && !activeQuizData && !isGeneratingQuiz;
  const showQuizDisplay = !!activeQuizData || isGeneratingQuiz;


return (
    <div className="flex flex-col items-center justify-center min-h-screen p-2 sm:p-4 selection:bg-primary/30 selection:text-primary">
      <Card
        ref={cardRef}
        className={cn(
          "w-full max-w-xl xl:max-w-2xl rounded-xl overflow-hidden transition-all duration-300 ease-in-out holographic-panel-shadow",
          "bg-card/80 backdrop-blur-xl",
           isInFullscreen && "fixed inset-0 z-50 flex h-screen min-h-0 w-screen max-w-none flex-col rounded-none border-none"
        )}
      >
        {showImmersiveViewInsideCard && currentThemeDetails && selectedThemeImageUrl ? (
            <ThemeEnvironmentView
                themeName={currentThemeDetails.name}
                backgroundImageUrl={selectedThemeImageUrl}
                timeRemainingSeconds={timeRemainingSeconds}
                onExit={handleExitImmersiveTheme}
            />
        ) : (
          <>
            {/* Header is always rendered unless in immersive theme or quiz */}
            {!showImmersiveViewInsideCard && !showQuizDisplay && (
              <CardHeader
                className={cn(
                  "bg-transparent flex flex-row justify-between items-center p-4 border-b border-primary/20",
                  (isInFullscreen && !showSettings) && "sticky top-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50"
                )}
              >
                <CardTitle className="text-3xl font-black tracking-wider text-gradient-cyberpunk">
                  FocusFlow{showSettings && " Settings"}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleAppFullscreen}
                    aria-label={isInFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                    className="text-primary hover:bg-primary/10"
                  >
                    {isInFullscreen ? <MinimizeIcon className="h-6 w-6" /> : <MaximizeIcon className="h-6 w-6" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSettings}
                    aria-label={showSettings ? "Close settings" : "Open settings"}
                    className="text-primary hover:bg-primary/10"
                  >
                    {showSettings ? <XIcon className="h-6 w-6" /> : <SettingsIcon className="h-6 w-6" />}
                  </Button>
                  <Link href="/features" aria-label="View Features" className="p-2 text-primary hover:bg-primary/10 rounded-md inline-flex items-center justify-center">
                    <InfoIcon className="h-6 w-6" />
                  </Link>
                </div>
              </CardHeader>
            )}
            
            {showSettings ? (
               <CardContent className={cn("flex-grow overflow-y-auto min-h-0 p-4 md:p-6", isInFullscreen && "pt-2")}>
                 <SessionConfiguration
                    sessionDurationMinutes={sessionDurationMinutes}
                    onDurationChange={handleDurationChange}
                    disabled={isSessionPrimed || isActive || isPaused}
                  />
               </CardContent>
            ) : !showImmersiveViewInsideCard && !showQuizDisplay ? (
              <>
                <CardContent
                  className={cn(
                    "flex-grow overflow-y-auto min-h-0 p-4 pt-2 md:p-6 md:pt-2",
                    (!isSessionPrimed && !isInFullscreen) && "flex flex-col items-center justify-center",
                    (isInFullscreen) && "pb-0"
                  )}
                >
                    <Popover open={showDurationEditor} onOpenChange={setShowDurationEditor}>
                      <PopoverTrigger asChild disabled={!isSessionConfigurable}>
                        <div
                          className={cn(
                            "cursor-default",
                            isSessionConfigurable && "cursor-pointer hover:opacity-80 transition-opacity"
                          )}
                          title={isSessionConfigurable ? "Click to change duration" : "Duration cannot be changed during active session or settings"}
                          onClick={() => isSessionConfigurable && setShowDurationEditor(true)}
                        >
                          <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-4 bg-card border-primary/30 shadow-xl">
                        <div className="space-y-2">
                          <Label htmlFor="duration-popover" className="text-sm font-medium text-primary">
                            Set Session Duration (minutes)
                          </Label>
                          <Input
                            id="duration-popover"
                            type="number"
                            value={newDurationInput}
                            onChange={(e) => setNewDurationInput(e.target.value)}
                            className="w-full text-base"
                            min="1"
                          />
                          <div className="flex justify-end space-x-2 pt-2">
                            <Button variant="ghost" size="sm" onClick={() => setShowDurationEditor(false)}>Cancel</Button>
                            <Button size="sm" onClick={handleSetNewDurationFromPopover} className="btn-light-sweep">Set</Button>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>

                    {timerStatusMessage && !showDurationEditor && (
                      <div className="flex items-center justify-center text-sm text-yellow-400 p-2 my-2 bg-yellow-500/10 rounded-md border border-yellow-500/30">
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
                    <div className="text-sm text-center text-muted-foreground my-2 space-y-1">
                        <div>
                            Tab Changes: {tabSwitchCount} / {MAX_TAB_SWITCHES}
                            {awayStartTime &&
                            !isTabActive &&
                            isSessionPrimed &&
                            isActive &&
                            !isPaused && (
                                <span className="ml-2 text-destructive font-semibold">
                                (Warning: Off-grid. Timer active!)
                                </span>
                            )}
                        </div>
                    </div>
                    <Separator className="my-4 border-primary/20" />
                    <FocusChatBox
                        messages={chatMessages}
                        onSendMessage={handleSendMessage}
                        isResponding={isChatResponding}
                        disabled={!isSessionPrimed || (!isInFullscreen && !isThemeViewActive) || !isTabActive || (isThemeViewActive && !isTabActive)}
                    />
                    <Separator className="my-4 border-primary/20" />
                    <NotesQuizGenerator onQuizGenerated={handleGeneratePdfQuiz} />
                    <Separator className="my-4 border-primary/20" />
                    <div className="space-y-4">
                        <YouTubePlayer key={`youtube-${resetSignal}`} />
                        <PdfViewer key={`pdf-${resetSignal}`} />
                    </div>
                    
                    {showImmersiveThemeSelectorUI && (
                      <div className="mt-6 p-4 border-t border-primary/20">
                        <h3 className="text-lg font-semibold text-center text-primary mb-3">
                         ✨ Enter Immersive Environment
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {initialThemeOptions.map((theme) => (
                            <ThemeSelectorCard key={theme.id} theme={theme} onSelect={() => handleEnterImmersiveTheme(theme)} />
                          ))}
                          {customUploadedTheme && (
                             <ThemeSelectorCard key={customUploadedTheme.id} theme={customUploadedTheme} onSelect={() => handleEnterImmersiveTheme(customUploadedTheme)} />
                          )}
                        </div>
                        <div className="mt-4 pt-4 border-t border-primary/30">
                          <h4 className="text-md font-semibold text-center text-primary mb-2">
                            Upload Your Own Theme (Image)
                          </h4>
                          <div className="flex flex-col items-center space-y-2">
                            <div className="relative w-full max-w-xs">
                              <Input
                                ref={customThemeInputRef}
                                id="custom-theme-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleCustomThemeUpload}
                                className="hidden"
                              />
                              <Button
                                asChild
                                variant="outline"
                                className="w-full btn-light-sweep border-primary/40 hover:bg-primary/10 hover:text-primary"
                              >
                                <label htmlFor="custom-theme-upload" className="cursor-pointer flex items-center justify-center">
                                  <UploadCloudIcon className="mr-2 h-4 w-4" /> Select Image
                                </label>
                              </Button>
                            </div>
                            <p className="text-xs text-muted-foreground">Select an image for a custom immersive background.</p>
                            {customUploadedTheme && (
                              <p className="text-xs text-green-400">Custom theme ready: {customUploadedTheme.description}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {!isSessionPrimed && !isInFullscreen && (
                      <p className="text-muted-foreground mt-4 text-center">
                        Click 'Activate Session' to enter fullscreen and begin your focus journey.
                      </p>
                    )}
                </CardContent>
                {!showSettings && !isThemeViewActive && !showQuizDisplay && (
                  <CardFooter
                    className={cn(
                      "bg-transparent p-3 border-t border-primary/20",
                      isInFullscreen && "sticky bottom-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50"
                    )}
                  >
                    <p className="text-xs text-muted-foreground text-center w-full">
                      {timerStatusMessage && !showDurationEditor
                        ? timerStatusMessage
                        : isSessionPrimed && (isInFullscreen || isThemeViewActive) && !isPaused && isActive
                        ? "System primed. Focus stream active."
                        : isSessionPrimed && ((isInFullscreen || isThemeViewActive) && isPaused)
                        ? "Session Paused."
                        : isSessionPrimed && !isInFullscreen && !isThemeViewActive
                        ? "Session Primed. Enter fullscreen to begin."
                        : "Initialize neural enhancement protocol."}
                    </p>
                  </CardFooter>
                )}
              </>
            ) : null }
          </>
        )}
      </Card>
      <QuizPromptDialog
        isOpen={showQuizPromptDialog}
        onClose={handleCloseQuizDisplay}
        onStartQuiz={handleStartQuizFromDialog}
      />
      {(activeQuizData || isGeneratingQuiz) && (
        <QuizDisplay
          quizData={activeQuizData}
          onQuizComplete={handleQuizComplete}
          onCancel={handleCloseQuizDisplay}
          isLoading={isGeneratingQuiz}
          userAnswers={userQuizAnswers}
        />
      )}
    </div>
  );
}

interface ThemeSelectorCardProps {
  theme: ThemeOption;
  onSelect: () => void;
}

const ThemeSelectorCard = ({ theme, onSelect }: ThemeSelectorCardProps) => (
  <Card
      className="cursor-pointer hover:shadow-primary/50 transition-shadow duration-300 ease-in-out overflow-hidden bg-card/70 backdrop-blur-sm border-primary/30 group"
      onClick={onSelect}
  >
      <div className="relative w-full h-32 sm:h-40">
          {theme.imageUrl && theme.imageUrl.startsWith('data:') ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={theme.imageUrl} alt={theme.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
          ) : theme.imageUrl ? (
               <Image src={theme.imageUrl} alt={theme.name} fill objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" data-ai-hint="nature landscape" />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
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

