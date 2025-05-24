
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon, ImageIcon, UploadCloudIcon, SproutIcon, VenetianMaskIcon, LightbulbIcon, BookOpenTextIcon, BrainIcon, VenetianMask } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateFocusChatResponse, type FocusChatInput } from '@/ai/flows/focus-chat-flow';
import { generateQuiz, type QuizInput, type QuizOutput } from '@/ai/flows/quiz-flow';
import { cn } from '@/lib/utils';
import Image from 'next/image';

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
import { TypingAffirmation } from './TypingAffirmation';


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
  imageUrl: string;
}

const initialThemeOptions: ThemeOption[] = [
   { id: 't0', name: 'T:0 Majestic Crane', description: 'Find focus with the serene crane in a misty morning.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't1', name: 'T:1 Autumn Calm', description: 'Embrace the tranquility of fall foliage by a peaceful lake.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't2', name: 'T:2 Forest Light', description: 'Sunlight filtering through a lush, ancient forest canopy.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/459203/pexels-photo-459203.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];


export default function FocusFlowApp(): React.JSX.Element {
  const { toast } = useToast();
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(DEFAULT_SESSION_DURATION_MINUTES);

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

  const [showTypingAffirmation, setShowTypingAffirmation] = useState(false);


  const handleTimerEnd = useCallback(() => {
    setTimeout(() => {
      toast({
        title: "Session Complete!",
        description: `You've completed a ${sessionDurationMinutes}-minute focus session. Neural recalibration successful!`,
        duration: 7000,
      });
    }, 0);
    setMotivationalMessage("🎉 Neural enhancement cycle complete! Your mind is now operating at peak efficiency!");
    setTabSwitchCount(0);

    setShowQuizPromptDialog(true);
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
    setShowTypingAffirmation(false);
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null);
    setCustomUploadedTheme(null);
    if (customThemeInputRef.current) {
      customThemeInputRef.current.value = "";
    }
    setIsThemeViewActive(false);
    setTimerStatusMessage(null);
    setShowQuizPromptDialog(false);
    setActiveQuizData(null);
    setIsGeneratingQuiz(false);
    setUserQuizAnswers([]);

    setTimeout(() => {
        toast({
        title: isViolation ? "Session Integrity Compromised!" : "Session Reset",
        description: reason,
        variant: isViolation ? "destructive" : "default",
        duration: 7000,
        });
    }, 0);

     if (document.fullscreenElement && cardRef.current && document.fullscreenElement === cardRef.current) {
      document.exitFullscreen().catch(err => console.error("Error exiting fullscreen on reset:", err));
    }
    setIsInFullscreen(false); // Ensure this is set after attempting to exit
  }, [resetTimer, sessionDurationMinutes, toast]);

  const setRandomQuote = useCallback(() => {
    if (MOTIVATIONAL_QUOTES.length > 0) {
      const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
      setMotivationalMessage(MOTIVATIONAL_QUOTES[randomIndex]);
      setLastQuoteSetTime(elapsedInSessionSeconds);
    }
  }, [elapsedInSessionSeconds]);

  const handleAppFullscreenChange = useCallback(() => {
    const appIsCurrentlyFullscreen = !!document.fullscreenElement && document.fullscreenElement === cardRef.current;
    setIsInFullscreen(appIsCurrentlyFullscreen);

    if (!appIsCurrentlyFullscreen) {
        if (showTypingAffirmation && isSessionPrimed) {
            // If affirmation was active and fullscreen is exited, consider it an interruption.
            setShowTypingAffirmation(false);
            setIsSessionPrimed(false); // Reset session priming
             setTimeout(() => {
                toast({ title: "Affirmation Interrupted", description: "Fullscreen exited. Please reactivate session to try again.", variant: "default"});
             }, 0);
        }
        // Don't auto-exit immersive theme view, user must click exit button.
        // if (isThemeViewActive) {
        //    setIsThemeViewActive(false);
        // }
    }
  }, [showTypingAffirmation, isSessionPrimed, toast]); // isThemeViewActive removed as per design decision

  useEffect(() => {
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, [handleAppFullscreenChange]);


  useEffect(() => {
    if (showTypingAffirmation) {
      if (isActive || isPaused) pauseTimer(); // Pause timer during affirmation
      setTimerStatusMessage("Complete affirmation to begin focus sequence.");
      return;
    }

    if (!isSessionPrimed) {
      if (isActive || isPaused) pauseTimer();
      setTimerStatusMessage("Activate session and enter fullscreen to begin.");
      return;
    }

    if (isThemeViewActive) {
        // Timer logic when in immersive theme view
        if (isInFullscreen && isTabActive) {
            if (!isActive && !isPaused) startTimer();
            else if (isPaused) startTimer(); // Resume if paused
            setTimerStatusMessage(null);
        } else {
            if (isActive && !isPaused) pauseTimer();
            if (!isInFullscreen) setTimerStatusMessage("Immersive theme paused. Main app requires fullscreen.");
            else if (!isTabActive) setTimerStatusMessage("Immersive theme paused. Return to this tab.");
        }
        return;
    }

    // Timer logic for main focus UI (not in affirmation, session primed, not in immersive theme)
    if (isInFullscreen && isTabActive) {
        if (!isActive && !isPaused) startTimer();
        else if (isPaused) startTimer(); // Resume if paused
        setTimerStatusMessage(null);
    } else {
        if (isActive && !isPaused) pauseTimer();
        if (!isInFullscreen) setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen.");
        else if (!isTabActive) setTimerStatusMessage("Timer paused. Return to this tab to continue.");
    }
  }, [
    isSessionPrimed,
    showTypingAffirmation,
    isInFullscreen,
    isTabActive,
    isActive,
    isPaused,
    isThemeViewActive,
    startTimer,
    pauseTimer,
  ]);


  useEffect(() => {
    if (!isSessionPrimed || showTypingAffirmation || isThemeViewActive) return;

    if (!isTabActive && isActive && !isPaused) {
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
  }, [isTabActive, isSessionPrimed, showTypingAffirmation, isActive, isPaused, tabSwitchCount, awayStartTime, handleFullReset, toast, isThemeViewActive]);


  useEffect(() => {
    let awayCheckInterval: NodeJS.Timeout | null = null;
    if (!isTabActive && awayStartTime && isSessionPrimed && !showTypingAffirmation && isActive && !isPaused && !isThemeViewActive) {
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
  }, [isTabActive, awayStartTime, isSessionPrimed, showTypingAffirmation, isActive, isPaused, handleFullReset, isThemeViewActive]);

  useEffect(() => {
    setDuration(sessionDurationMinutes * 60);
    if (!isSessionPrimed && !showTypingAffirmation) {
        setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
        setChatMessages([]);
        setLastQuoteSetTime(0);
    }
  }, [sessionDurationMinutes, setDuration, isSessionPrimed, showTypingAffirmation]);

  useEffect(() => {
    if (isSessionPrimed && !showTypingAffirmation && isInFullscreen && isTabActive && isActive && !isThemeViewActive) {
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastQuoteElapsedMinutes = Math.floor(lastQuoteSetTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % QUOTE_UPDATE_INTERVAL_MINUTES === 0 && elapsedMinutes > lastQuoteElapsedMinutes) {
        setRandomQuote();
      }
    }
  }, [isSessionPrimed, showTypingAffirmation, isInFullscreen, isTabActive, isActive, elapsedInSessionSeconds, setRandomQuote, lastQuoteSetTime, isThemeViewActive]);

  const handleStartSessionClick = useCallback(async () => {
    if (isSessionPrimed || showTypingAffirmation) return; // Prevent re-triggering if already in flow

    // Reset core session states before starting a new attempt
    resetTimer(sessionDurationMinutes * 60); // Resets timer values and isActive/isPaused
    setChatMessages([]);
    setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setTimerStatusMessage(null);
    setActiveQuizData(null);
    setIsSessionPrimed(false); // Ensure it's false before attempting fullscreen/affirmation
    setShowTypingAffirmation(false);

    if (cardRef.current && !document.fullscreenElement) {
      try {
        await cardRef.current.requestFullscreen();
        // Fullscreen change event will trigger setIsInFullscreen via handleAppFullscreenChange.
        // After fullscreen is confirmed, proceed to affirmation.
        // We use a temporary flag for the effect below to know if start was clicked.
        sessionStorage.setItem('focusflow_priming_attempt', 'true');
      } catch (err) {
        setTimeout(() => {
            toast({ title: "Fullscreen Required", description: "FocusFlow operates in fullscreen. Please enable it manually if auto-request failed.", variant: "default", duration: 7000 });
        }, 0);
        setIsSessionPrimed(false); // Explicitly ensure session is not primed if FS fails
      }
    } else if (document.fullscreenElement && cardRef.current === document.fullscreenElement) {
      setIsInFullscreen(true); // Already in FS, set our state
      setShowTypingAffirmation(true); // Proceed directly to affirmation
    } else {
       setTimeout(() => {
        toast({ title: "Error", description: "Could not initialize session. Please try again.", variant: "destructive"});
       }, 0);
       setIsSessionPrimed(false);
    }
  }, [isSessionPrimed, showTypingAffirmation, sessionDurationMinutes, resetTimer, toast]);

  useEffect(() => {
    // This effect ensures that once fullscreen is confirmed by handleAppFullscreenChange (or initial check),
    // and if the session start was just initiated (priming_attempt flag is set), we show affirmation.
    if (isInFullscreen && !isSessionPrimed && !showTypingAffirmation && cardRef.current === document.fullscreenElement) {
        const wasPrimingAttempted = sessionStorage.getItem('focusflow_priming_attempt');
        if (wasPrimingAttempted) {
            setShowTypingAffirmation(true);
            sessionStorage.removeItem('focusflow_priming_attempt'); // Clear the flag
        }
    }
  }, [isInFullscreen, isSessionPrimed, showTypingAffirmation]);


  const handleAffirmationComplete = useCallback(() => {
    setShowTypingAffirmation(false);
    setIsSessionPrimed(true);
    // The main useEffect for timer logic will now pick up that isSessionPrimed is true
    // and showTypingAffirmation is false, and start the timer if other conditions (fullscreen, tab active) are met.
  }, []);


  const handleEnterImmersiveTheme = useCallback((theme: ThemeOption) => {
    if (!isInFullscreen) {
        setTimeout(() => {
            toast({ title: "Fullscreen Required", description: "Please ensure the app is in fullscreen to enter immersive themes.", variant: "default" });
        }, 0);
        return;
    }
    if (!isSessionPrimed || showTypingAffirmation) {
        setTimeout(() => {
            toast({ title: "Session Not Active", description: "Complete affirmation and ensure session is running to enter themes.", variant: "default" });
        }, 0);
        return;
    }
    setSelectedThemeId(theme.id);
    setSelectedThemeImageUrl(theme.imageUrl);
    setIsThemeViewActive(true);
  }, [isInFullscreen, isSessionPrimed, showTypingAffirmation, toast]);

  const handleExitImmersiveTheme = useCallback(() => {
    setIsThemeViewActive(false);
  }, []);

  const handleSessionResetButton = () => {
    const reason = isSessionPrimed || showTypingAffirmation
      ? "Session manually reset by user."
      : "Settings reset before start.";
    handleFullReset(reason, false);
  };

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
  };

  const toggleSettings = () => {
    setShowSettings(prevShowSettings => {
        const nextShowSettings = !prevShowSettings;
        if (nextShowSettings && document.fullscreenElement && cardRef.current && document.fullscreenElement === cardRef.current) {
             document.exitFullscreen().catch(err => console.error("Error exiting fullscreen for settings:", err));
        } else if (!nextShowSettings && isSessionPrimed && !showTypingAffirmation && cardRef.current && !document.fullscreenElement && !isThemeViewActive ) {
            cardRef.current.requestFullscreen().catch(_ => {
                 setTimeout(() => {
                    toast({ title: "Fullscreen Action", description: "Exited settings. Re-enter fullscreen to continue session.", variant: "default", duration: 7000 });
                 }, 0);
            });
        }
        return nextShowSettings;
    });
  };

  const toggleAppFullscreen = () => {
    if (!cardRef.current) return;
    if (!document.fullscreenElement || document.fullscreenElement !== cardRef.current) {
      cardRef.current.requestFullscreen().catch(_err => {
        setTimeout(() => {
            toast({ title: "Fullscreen Error", description: "Could not enter fullscreen mode.", variant: "destructive" });
        },0);
      });
    } else {
      document.exitFullscreen().catch(_err => {
        setTimeout(() => {
            toast({ title: "Fullscreen Error", description: "Could not exit fullscreen mode.", variant: "destructive" });
        },0);
      });
    }
  };

  const handleSendMessage = async (messageText: string) => {
    if (!isSessionPrimed || showTypingAffirmation || !isInFullscreen || !isTabActive || isThemeViewActive ) {
      setTimeout(() => {
        toast({ title: "Chat Unavailable", description: "Chat is active after affirmation, when session is running, in fullscreen, tab is active, and not in immersive theme.", variant: "destructive" });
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
         }, 0);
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
      const quiz = await generateQuiz({ inputType: 'topic', content: topic, numQuestions: 5 });
      setActiveQuizData(quiz);
    } catch (error) {
      console.error("Failed to generate topic quiz:", error);
      setTimeout(() => {
        toast({ title: "Quiz Error", description: "Could not generate the quiz. Please try again.", variant: "destructive" });
      },0);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleGenerateQuizFromNotes = async (notes: string, difficulty: 'easy' | 'medium' | 'hard') => {
    setIsGeneratingQuiz(true);
    setActiveQuizData(null);
    try {
      const quiz = await generateQuiz({ inputType: 'notes', content: notes, numQuestions: 5, difficulty });
      setActiveQuizData(quiz);
    } catch (error) {
      console.error("Failed to generate notes quiz:", error);
      setTimeout(() => {
        toast({ title: "Quiz Error", description: "Could not generate the quiz from notes. Please try again.", variant: "destructive" });
      }, 0);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleQuizComplete = (answers: UserAnswer[]) => {
    setUserQuizAnswers(answers);
    setTimeout(() => {
        toast({ title: "Quiz Submitted!", description: "Check your results." });
    }, 0);
  };

  const handleCloseQuizDisplay = () => {
    setActiveQuizData(null);
    setUserQuizAnswers([]);
  };

  const allDisplayableThemes = customUploadedTheme ? [...initialThemeOptions, customUploadedTheme] : initialThemeOptions;
  const currentThemeDetails = allDisplayableThemes.find(t => t.id === selectedThemeId);

  const showTypingAffirmationUI = showTypingAffirmation && isInFullscreen;
  const showImmersiveViewInsideCard = isSessionPrimed && isThemeViewActive && selectedThemeId && selectedThemeImageUrl && currentThemeDetails && isInFullscreen;
  const showMainFocusUI = isSessionPrimed && !showTypingAffirmation && !isThemeViewActive && !showSettings && isInFullscreen;
  const showInitialControls = !isSessionPrimed && !showTypingAffirmation && !showSettings;
  // Theme selector is visible if session primed, not in settings, not in immersive view, AND in fullscreen (user has to be in fullscreen to choose to immerse)
  const showImmersiveThemeSelector = isSessionPrimed && !showSettings && !isThemeViewActive && !showTypingAffirmation && isInFullscreen;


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
            { /* Header: Always show if not in affirmation or immersive view */ }
            { (!showTypingAffirmationUI) && (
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
            )}

            {showTypingAffirmationUI ? (
                <div className="flex flex-col items-center justify-center flex-grow p-4">
                  <TypingAffirmation onAffirmationComplete={handleAffirmationComplete} />
                </div>
            ) : showSettings ? (
                 <CardContent className={cn("flex-grow overflow-y-auto min-h-0 p-4 pt-2 md:p-6 md:pt-2", isInFullscreen && "flex-grow")}>
                    <SessionConfiguration
                        sessionDurationMinutes={sessionDurationMinutes}
                        onDurationChange={handleDurationChange}
                        disabled={(isSessionPrimed || showTypingAffirmation) && (isActive || isPaused)}
                    />
                 </CardContent>
            ) : showMainFocusUI ? (
                <>
                    <CardContent className={cn("space-y-4 md:space-y-6 p-4 pt-2 md:p-6 md:pt-2",
                        isInFullscreen && "flex-grow overflow-y-auto min-h-0"
                    )}>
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
                            showTypingAffirmation={showTypingAffirmation}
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
                        <Separator className="my-4 border-primary/20" />
                        <FocusChatBox
                            messages={chatMessages}
                            onSendMessage={handleSendMessage}
                            isResponding={isChatResponding}
                            disabled={!isSessionPrimed || showTypingAffirmation || !isInFullscreen || !isTabActive || isThemeViewActive}
                        />
                        <Separator className="my-4 border-primary/20" />
                        <NotesQuizGenerator onGenerateQuiz={handleGenerateQuizFromNotes} isGenerating={isGeneratingQuiz} />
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
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {allDisplayableThemes.map(theme => (
                                    <ThemeSelectorCard
                                        key={theme.id}
                                        theme={theme}
                                        onSelect={() => handleEnterImmersiveTheme(theme)}
                                    />
                                ))}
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
                                        className="hidden"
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
                    </CardContent>
                    <CardFooter className={cn("bg-transparent p-3 border-t border-primary/20",
                        isInFullscreen && "sticky bottom-0 z-[51] flex-shrink-0 backdrop-blur-sm bg-background-deep-space-end/50"
                    )}>
                        <p className="text-xs text-muted-foreground text-center w-full">
                        {timerStatusMessage ? timerStatusMessage :
                        (isSessionPrimed && !showTypingAffirmation && !isTabActive && isActive && !isPaused && !isThemeViewActive ? "Warning: Tab lost focus. Timer active!" :
                        (isSessionPrimed && !showTypingAffirmation && !isActive && !isPaused && !isThemeViewActive && !isInFullscreen ? "Activate session & enter fullscreen." :
                        (isSessionPrimed && !showTypingAffirmation && !isActive && !isPaused && !isThemeViewActive && isInFullscreen ? "System primed. Focus." :
                        (isSessionPrimed && !showTypingAffirmation && !isActive && !isPaused && isThemeViewActive ? "Immersive theme active. Focus." :
                        (isTabActive || (!isSessionPrimed && !showTypingAffirmation)) ? "Initialize neural enhancement protocol." : "System nominal. Awaiting input.")))))}
                        {selectedThemeId && !isThemeViewActive && currentThemeDetails && ` Ambient Hint: ${currentThemeDetails.name}`}
                        </p>
                    </CardFooter>
                </>
            ) : (
                <CardContent className={cn("space-y-4 md:space-y-6 p-4 pt-2 md:p-6 md:pt-2 flex flex-col items-center justify-center min-h-[300px]",
                    isInFullscreen && "flex-grow"
                    )}>
                        <SessionControls
                        isSessionPrimed={isSessionPrimed}
                        showTypingAffirmation={showTypingAffirmation}
                        isActive={isActive}
                        isPaused={isPaused}
                        onStartSession={handleStartSessionClick}
                        onReset={handleSessionResetButton}
                    />
                    <p className="text-muted-foreground mt-4 text-center">
                        { !isInFullscreen ? "Click 'Activate Session' to enter fullscreen and begin your focus journey." : (showTypingAffirmation ? "Complete the affirmation to proceed." : "System standing by. Activate session.") }
                    </p>
                </CardContent>
            )}
          </>
        )}
      </Card>

      <QuizPromptDialog
        isOpen={showQuizPromptDialog}
        onClose={() => setShowQuizPromptDialog(false)}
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
          {theme.imageUrl.startsWith('data:') ? (
              <img src={theme.imageUrl} alt={theme.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
          ) : (
               <Image src={theme.imageUrl} alt={theme.name} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" />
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

