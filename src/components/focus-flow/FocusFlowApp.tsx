
'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { SettingsIcon, XIcon, MaximizeIcon, MinimizeIcon, AlertTriangleIcon, ImageIcon, UploadCloudIcon, SproutIcon, BrainCircuit, Lightbulb, Trophy, CheckCircle, BarChart, Users, HomeIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTimer } from '@/hooks/useTimer';
import { useScreenVisibility } from '@/hooks/useScreenVisibility';
import { generateFocusChatResponse, type FocusChatInput } from '@/ai/flows/focus-chat-flow';
import { type QuizOutput, generateQuiz as generateTopicQuiz } from '@/ai/flows/quiz-flow';
import { processPdfAndGenerateQuiz } from '@/ai/actions/process-pdf-quiz-action';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useIsMobile } from '@/hooks/use-mobile';
import { useAuth } from '@/contexts/AuthContext';
import { logFocusSession } from '@/lib/firebase/firestore';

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
import { AppHeaderContent } from './AppHeaderContent';
import { SessionExtensionPrompt } from '../focus/flow/SessionExtensionPrompt';
import { Button } from '@/components/ui/button';
import { InlineTimerEditor } from './InlineTimerEditor';


const DEFAULT_SESSION_DURATION_MINUTES = 25;
const QUOTE_UPDATE_INTERVAL_MINUTES = 5;
const MAX_TAB_SWITCHES = 3;
const MAX_AWAY_DURATION_MS = 2 * 60 * 1000; // 2 minutes
const LOCAL_STORAGE_TIMER_KEY = 'focusflow_timer_state';
const SESSION_LOG_THRESHOLD_SECONDS = 60; // Log session if at least 60 seconds have passed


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
  imageUrl?: string; // For Pexels or direct URLs
}

const initialThemeOptions: ThemeOption[] = [
   { id: 't0', name: 'T:0 Majestic Crane', description: 'Find focus with the serene crane in a misty morning.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/45853/grey-crowned-crane-bird-crane-animal-45853.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't1', name: 'T:1 Autumn Calm', description: 'Embrace the tranquility of fall foliage by a peaceful lake.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
   { id: 't2', name: 'T:2 Forest Light', description: 'Sunlight filtering through a lush, ancient forest canopy.', icon: SproutIcon, imageUrl: 'https://images.pexels.com/photos/459203/pexels-photo-459203.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' }
];

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="bg-card/60 p-4 rounded-lg border border-primary/20 transform transition-transform duration-300 hover:-translate-y-1">
    <Icon className="h-8 w-8 text-accent mb-3" />
    <h3 className="text-lg font-bold text-primary mb-1">{title}</h3>
    <p className="text-sm text-foreground/80">{description}</p>
  </div>
);

const StepCard = ({ number, title, description }: { number: string, title: string, description: string }) => (
    <div className="bg-card/70 border-primary/20 p-4 rounded-lg text-center">
        <div className="text-3xl font-bold text-accent mb-2">{number}</div>
        <h3 className="font-semibold text-primary mb-1">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
    </div>
);


export default function FocusFlowApp(): React.JSX.Element {
  const { toast } = useToast();
  const { user } = useAuth();
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState(DEFAULT_SESSION_DURATION_MINUTES);
  
  const [motivationalMessage, setMotivationalMessage] = useState<string | null>(MOTIVATIONAL_QUOTES[0]);
  const isTabActive = useScreenVisibility();
  const [showSettingsPanel, setShowSettingsPanel] = useState(false);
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
  const [showResetConfirmationDialog, setShowResetConfirmationDialog] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showExtensionPrompt, setShowExtensionPrompt] = useState(false);
  const [extensionPromptTriggered, setExtensionPromptTriggered] = useState(false);

  const mobileCheck = useIsMobile();
  useEffect(() => {
    setIsMobile(mobileCheck);
  }, [mobileCheck]);

  const handleSessionEndLogging = useCallback((elapsedSeconds: number) => {
    if (user && elapsedSeconds >= SESSION_LOG_THRESHOLD_SECONDS) {
      logFocusSession({
        userId: user.uid,
        durationSeconds: elapsedSeconds,
      }).catch(error => console.error("Failed to log session:", error));
    }
  }, [user]);

  const handleTimerEnd = useCallback(() => {
    handleSessionEndLogging(sessionDurationMinutes * 60);
    setTimeout(() => {
      toast({
        title: "Session Complete!",
        description: `You've completed a ${sessionDurationMinutes}-minute focus session. Neural recalibration successful!`,
        duration: 7000,
      });
    },0);
    setMotivationalMessage("🎉 Neural enhancement cycle complete! Your mind is now operating at peak efficiency!");
    setTabSwitchCount(0); 
    localStorage.removeItem(LOCAL_STORAGE_TIMER_KEY);
    if (!activeQuizData && !showQuizPromptDialog && !isGeneratingQuiz) { 
        setShowQuizPromptDialog(true);
    }
  }, [sessionDurationMinutes, toast, activeQuizData, showQuizPromptDialog, isGeneratingQuiz, handleSessionEndLogging]);

  const {
    timeRemainingSeconds,
    isActive,
    isPaused,
    elapsedInSessionSeconds,
    durationSeconds,
    startTimer,
    pauseTimer,
    resetTimer,
    setDuration,
    extendTimer,
  } = useTimer({
    initialDurationSeconds: sessionDurationMinutes * 60,
    onEnd: handleTimerEnd,
  });

  // Handle session extension prompt
  useEffect(() => {
    const shouldShowPrompt =
      isActive &&
      !isPaused &&
      !showExtensionPrompt &&
      !extensionPromptTriggered &&
      timeRemainingSeconds <= durationSeconds * 0.05; // 5% threshold

    if (shouldShowPrompt) {
      setShowExtensionPrompt(true);
      setExtensionPromptTriggered(true); // Ensure it only triggers once per session segment
    }
  }, [timeRemainingSeconds, isActive, isPaused, durationSeconds, showExtensionPrompt, extensionPromptTriggered]);


  const handleFullReset = useCallback((reason: string, isViolation: boolean = false, silent: boolean = false) => {
    handleSessionEndLogging(elapsedInSessionSeconds);
    
    localStorage.removeItem(LOCAL_STORAGE_TIMER_KEY);
    resetTimer(sessionDurationMinutes * 60);
    setMotivationalMessage(MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]);
    setLastQuoteSetTime(0);
    setTabSwitchCount(0);
    setAwayStartTime(null);
    setResetSignal(prev => prev + 1); 
    setChatMessages([]);
    setIsSessionPrimed(true); // Stay primed after reset
    setSelectedThemeId(null);
    setSelectedThemeImageUrl(null);
    if (customThemeInputRef.current) {
      customThemeInputRef.current.value = ""; 
    }
    setCustomUploadedTheme(null);
    setIsThemeViewActive(false);
    setTimerStatusMessage("Timer reset. Ready to start new focus session."); 
    setShowQuizPromptDialog(false);
    setActiveQuizData(null);
    setIsGeneratingQuiz(false);
    setUserQuizAnswers([]);
    setShowResetConfirmationDialog(false);
    setShowSettingsPanel(false); 
    setShowExtensionPrompt(false);
    setExtensionPromptTriggered(false);
    pauseTimer(); // Ensure timer is paused after reset


    if (!silent) {
        setTimeout(() => {
            toast({
            title: isViolation ? "Session Integrity Compromised!" : "Session Reset",
            description: reason,
            variant: isViolation ? "destructive" : "default",
            duration: 7000,
            });
        }, 0);
    }
  }, [resetTimer, sessionDurationMinutes, toast, elapsedInSessionSeconds, handleSessionEndLogging, pauseTimer]);

  const handleSessionExtend = (minutes: number) => {
    extendTimer(minutes);
    setShowExtensionPrompt(false);
     setTimeout(() => {
      toast({
        title: 'Session Extended!',
        description: `Added ${minutes} minutes to your focus session. Keep going!`,
      });
    }, 0);
  };

  const handleDeclineExtension = () => {
    setShowExtensionPrompt(false);
  };


 const setRandomQuote = useCallback(() => {
    if (MOTIVATIONAL_QUOTES.length > 0) {
      const randomIndex = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
      setMotivationalMessage(MOTIVATIONAL_QUOTES[randomIndex]);
      setLastQuoteSetTime(elapsedInSessionSeconds);
    }
  }, [elapsedInSessionSeconds]);

  const handleAppFullscreenChange = useCallback(() => {
    const appIsCurrentlyFullscreen = !!cardRef.current && !!document.fullscreenElement && document.fullscreenElement === cardRef.current;
    setIsInFullscreen(appIsCurrentlyFullscreen);
  }, []);


  useEffect(() => {
    document.addEventListener('fullscreenchange', handleAppFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleAppFullscreenChange);
  }, [handleAppFullscreenChange]);


  useEffect(() => {
    try {
      const savedStateRaw = localStorage.getItem(LOCAL_STORAGE_TIMER_KEY);
      if (savedStateRaw) {
        const savedState = JSON.parse(savedStateRaw);
        if (savedState.isPrimed) {
          setSessionDurationMinutes(savedState.duration / 60); 
          setDuration(savedState.duration); 
          resetTimer(savedState.timeRemaining); 
          setIsSessionPrimed(true);
          
          if (savedState.isPaused) {
            pauseTimer(); 
          }
          setTimerStatusMessage("Session loaded. Resume focus when conditions are met.");
        }
        localStorage.removeItem(LOCAL_STORAGE_TIMER_KEY); 
      }
    } catch (error) {
      localStorage.removeItem(LOCAL_STORAGE_TIMER_KEY); 
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 


  useEffect(() => {
    const saveState = () => {
      if (isSessionPrimed && (isActive || isPaused)) {
        localStorage.setItem(
          LOCAL_STORAGE_TIMER_KEY,
          JSON.stringify({
            timeRemaining: timeRemainingSeconds,
            isActive, 
            isPaused, 
            duration: sessionDurationMinutes * 60,
            isSessionPrimed
          })
        );
      }
    };
    window.addEventListener('beforeunload', saveState); 
    return () => {
      saveState(); 
      window.removeEventListener('beforeunload', saveState);
    };
  }, [isSessionPrimed, isActive, isPaused, timeRemainingSeconds, sessionDurationMinutes]);

 useEffect(() => {
    if (showSettingsPanel || showQuizPromptDialog || isGeneratingQuiz || showResetConfirmationDialog || showExtensionPrompt) {
        if (isActive && !isPaused) pauseTimer();
        if (showSettingsPanel) setTimerStatusMessage("Settings open. Timer paused.");
        else if (showQuizPromptDialog) setTimerStatusMessage("Quiz prompt open. Timer paused.");
        else if (isGeneratingQuiz) setTimerStatusMessage("Generating quiz... Timer paused.");
        else if (showResetConfirmationDialog) setTimerStatusMessage("Confirming reset... Timer paused.");
        else if (showExtensionPrompt) setTimerStatusMessage("Extend session? Timer paused.");
        return;
    }

    if (!isSessionPrimed) {
        if (isActive || isPaused) pauseTimer(); 
        if (timeRemainingSeconds !== sessionDurationMinutes * 60 && !isActive && !isPaused) {
            resetTimer(sessionDurationMinutes * 60);
        }
        setTimerStatusMessage(null);
        return;
    }
    
    // Timer only runs if explicitly started, AND conditions are met.
    const appIsReadyForTimerOverall = isSessionPrimed && isInFullscreen && isTabActive;

    if (isActive) { // Only check pause/resume logic if timer has been started
        if (isThemeViewActive) { 
            if (appIsReadyForTimerOverall) {
                if (isPaused) startTimer(); // This is effectively a resume
                setTimerStatusMessage(null); 
            } else {
                if (!isPaused) pauseTimer();
                if (!isInFullscreen) setTimerStatusMessage("Timer paused. Re-enter app fullscreen to continue in theme.");
                else if (!isTabActive) setTimerStatusMessage("Timer paused. Return to tab to continue in theme.");
                else setTimerStatusMessage("Timer paused in theme. Ensure app is fullscreen and tab active.");
            }
        } else { 
            if (appIsReadyForTimerOverall) {
                if (isPaused) startTimer(); // Resume
                setTimerStatusMessage(null);
            } else {
                if (!isPaused) pauseTimer();
                if (!isSessionPrimed) setTimerStatusMessage("Activate session to begin.");
                else if (!isInFullscreen) setTimerStatusMessage("Timer paused. FocusFlow requires fullscreen to operate.");
                else if (!isTabActive) setTimerStatusMessage("Timer paused. Return to tab.");
                else setTimerStatusMessage("Timer paused. Ensure all conditions for focus are met.");
            }
        }
    }
  }, [
      isSessionPrimed, 
      isInFullscreen, 
      isTabActive, 
      isActive, 
      isPaused, 
      startTimer, 
      pauseTimer, 
      showSettingsPanel, 
      isThemeViewActive, 
      showQuizPromptDialog, 
      isGeneratingQuiz, 
      showResetConfirmationDialog, 
      timeRemainingSeconds,
      sessionDurationMinutes,
      resetTimer,
      showExtensionPrompt
  ]);


  useEffect(() => {
    if (!isSessionPrimed || !isActive || isPaused || !isInFullscreen || isThemeViewActive) return; 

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
    if (!isTabActive && awayStartTime && isSessionPrimed && isActive && !isPaused && isInFullscreen && !isThemeViewActive) {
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
  }, [sessionDurationMinutes, setDuration]);

  useEffect(() => {
    if (isSessionPrimed && isInFullscreen && isTabActive && isActive && !isThemeViewActive) {
      const elapsedMinutes = Math.floor(elapsedInSessionSeconds / 60);
      const lastQuoteElapsedMinutes = Math.floor(lastQuoteSetTime / 60);
      if (elapsedMinutes > 0 && elapsedMinutes % QUOTE_UPDATE_INTERVAL_MINUTES === 0 && elapsedMinutes > lastQuoteElapsedMinutes) {
        setRandomQuote();
      }
    }
  }, [isSessionPrimed, isInFullscreen, isThemeViewActive, isTabActive, isActive, elapsedInSessionSeconds, setRandomQuote, lastQuoteSetTime]);

  const handlePrimeSessionClick = useCallback(async () => {
    if (isSessionPrimed) return;
    
    handleFullReset("Starting new session...", true, true); 

    setIsSessionPrimed(true); 
    pauseTimer(); // Ensure timer is paused on prime

    if (cardRef.current && !document.fullscreenElement) {
      try {
        await cardRef.current.requestFullscreen();
      } catch (err) {
        setTimeout(() => {
            toast({ title: "Fullscreen Recommended", description: "FocusFlow operates best in fullscreen. Please enable it manually if auto-request failed.", variant: "default", duration: 7000 });
        },0);
      }
    } else if (document.fullscreenElement && document.fullscreenElement === cardRef.current) {
      setIsInFullscreen(true); 
    }
  }, [isSessionPrimed, handleFullReset, toast, pauseTimer]);

  const handleStartOrResume = useCallback(async () => {
    if (cardRef.current && !document.fullscreenElement) {
      try {
        await cardRef.current.requestFullscreen();
        // The useEffect hook will handle starting the timer once fullscreen is active
      } catch (err) {
        toast({ title: "Fullscreen Required", description: "Please enable fullscreen manually to start or resume the session.", variant: "default" });
      }
    } else {
      startTimer();
    }
  }, [startTimer, toast]);


  const handleEnterImmersiveTheme = useCallback(async (theme: ThemeOption) => {
    if (!isSessionPrimed) {
      toast({ title: "Session Not Primed", description: "Please start a session to enter immersive themes.", variant: "default" });
      return;
    }
    
    const enterThemeAction = () => {
      setSelectedThemeId(theme.id);
      setSelectedThemeImageUrl(theme.imageUrl || null);
      setIsThemeViewActive(true);
    };

    if (cardRef.current && (!document.fullscreenElement || document.fullscreenElement !== cardRef.current)) {
        try {
          await cardRef.current.requestFullscreen();
          enterThemeAction();
        } catch (err) {
          toast({ title: "Fullscreen Required", description: "Could not enter fullscreen. Please enable it manually for immersive themes.", variant: "default" });
          return; 
        }
    } else {
        enterThemeAction();
    }
  }, [isSessionPrimed, toast]);


  const handleExitImmersiveTheme = useCallback(() => {
    setIsThemeViewActive(false);
  }, []);

  const handleDurationChange = (newDuration: number) => {
    setSessionDurationMinutes(newDuration);
    if (!isActive && !isSessionPrimed) { 
      setDuration(newDuration * 60);
      resetTimer(newDuration * 60); 
    }
  };

  const toggleSettings = () => {
    const nextShowSettingsPanel = !showSettingsPanel;
    if (nextShowSettingsPanel && isThemeViewActive) {
      setIsThemeViewActive(false); 
    }
    setShowSettingsPanel(nextShowSettingsPanel);
  };

  const toggleAppFullscreen = useCallback(() => {
    if (!cardRef.current) return;

    if (document.fullscreenElement && document.fullscreenElement === cardRef.current) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(_err => {
          setTimeout(() => {
            toast({ title: "Fullscreen Error", description: "Could not exit fullscreen mode.", variant: "destructive" });
          },0);
        });
      }
    } else { 
      cardRef.current.requestFullscreen().catch(_err => {
        setTimeout(() => {
            toast({ title: "Fullscreen Error", description: "Could not enter fullscreen mode.", variant: "destructive" });
        },0);
      });
    }
  }, [toast]);


  const handleSendMessage = async (messageText: string) => {
    const canChat = isSessionPrimed && isInFullscreen && isTabActive && !isThemeViewActive;

    if (!canChat) {
      setTimeout(() => {
        toast({ title: "Chat Unavailable", description: "Chat is active when session is running, in fullscreen, and tab is active (not in immersive theme view).", variant: "destructive" });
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
            toast({ title: 'Custom theme uploaded!', description: 'Select "My Theme" to activate it. Fullscreen will be enabled.' });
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
      const quiz = await generateTopicQuiz({ inputType: 'topic', content: topic, numQuestions: 5, difficulty: 'medium' });
      setActiveQuizData(quiz);
    } catch (error: any) {
       setTimeout(() => {
        toast({ title: "Quiz Error", description: error.message || "Could not generate the quiz. Please try again.", variant: "destructive" });
       }, 0);
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleGeneratePdfQuiz = (quizData: QuizOutput) => {
    setActiveQuizData(quizData);
    setShowQuizPromptDialog(false); 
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
  };
  
  const handleTimerClick = () => {
    if (isSessionPrimed && isActive) { 
      setShowResetConfirmationDialog(true);
    } else if (isSessionPrimed && !isActive && !showSettingsPanel) { 
      toggleSettings(); 
    } else if (!isSessionPrimed && !showSettingsPanel) {
      toggleSettings();
    }
  };

  const confirmResetSession = () => {
    handleFullReset("Session manually reset via click.", false);
    setShowResetConfirmationDialog(false);
  };

  const closeResetDialog = () => {
    setShowResetConfirmationDialog(false);
  }

  const currentThemeDetails = selectedThemeId
    ? (selectedThemeId === 'custom' && customUploadedTheme)
      ? customUploadedTheme
      : initialThemeOptions.find(t => t.id === selectedThemeId)
    : null;
  
  const allDisplayableThemes = customUploadedTheme ? [...initialThemeOptions, customUploadedTheme] : initialThemeOptions;
  
  const mainUiOverlaysActive = showSettingsPanel || isThemeViewActive || activeQuizData || isGeneratingQuiz || showResetConfirmationDialog || showExtensionPrompt;
  
  const showImmersiveEnvironmentSection = isSessionPrimed && !mainUiOverlaysActive;

  const showThemeCardsGrid = 
    showImmersiveEnvironmentSection && 
    (isInFullscreen || !!customUploadedTheme);


  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";


  return (
    <div className="min-h-screen w-screen selection:bg-primary/30 selection:text-primary">
       <SessionExtensionPrompt
        isVisible={showExtensionPrompt}
        onExtend={handleSessionExtend}
        onDecline={handleDeclineExtension}
        onClose={() => setShowExtensionPrompt(false)}
      />
      <Card
        ref={cardRef}
        className={cn(
            "min-h-screen w-screen flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl overflow-hidden", 
            isInFullscreen && "fixed inset-0 z-50 flex h-screen min-h-0 w-screen max-w-none flex-col rounded-none border-none"
        )}
      >
        <AlertDialog open={showResetConfirmationDialog} onOpenChange={ (open) => !open && closeResetDialog() }>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset Session Timer?</AlertDialogTitle>
              <AlertDialogDescription>
                This will reset your current focus session progress. This action will log your completed focus time to the leaderboard. Are you sure?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={closeResetDialog}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmResetSession} className="btn-light-sweep">Reset Timer</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        {isSessionPrimed && isThemeViewActive && selectedThemeId && selectedThemeImageUrl && currentThemeDetails ? ( 
            <ThemeEnvironmentView
                themeName={currentThemeDetails.name}
                backgroundImageUrl={selectedThemeImageUrl}
                timeRemainingSeconds={timeRemainingSeconds}
                onExit={handleExitImmersiveTheme}
            />
        ) : (
          <>
            <CardHeader
              className={cn(
                "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
                 (isInFullscreen && !isMobile) || showSettingsPanel ? `${stickyHeaderFooterClass} top-0` : 'sticky top-0 z-50'
              )}
            >
              <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
                <Link href="/">FocusFlow</Link>
              </CardTitle>
              <AppHeaderContent 
                isMobile={isMobile}
                toggleSettings={toggleSettings}
                toggleAppFullscreen={toggleAppFullscreen}
                isInFullscreen={isInFullscreen}
                showSettingsPanel={showSettingsPanel}
                isAppPage={true}
              />
            </CardHeader>
            
            {showSettingsPanel ? (
               <CardContent className={cn("flex-grow overflow-y-auto min-h-0 p-4 md:p-6")}>
                 <SessionConfiguration
                    sessionDurationMinutes={sessionDurationMinutes}
                    onDurationChange={handleDurationChange}
                    disabled={isSessionPrimed && isActive} 
                  />
               </CardContent>
            ) : !mainUiOverlaysActive ? ( 
              <>
                <CardContent
                  className={cn("flex-grow overflow-y-auto min-h-0 p-4 pt-2 md:p-6 md:pt-2")}
                >
                    <div
                      onClick={handleTimerClick}
                      className={cn(
                        "cursor-pointer hover:opacity-80 transition-opacity",
                        isInFullscreen && isActive && "sticky top-[61px] sm:top-[61px] z-40 bg-card/80 backdrop-blur-md py-2 -mx-4 -mt-2 px-4 rounded-b-lg"
                      )}
                      title={isActive ? "Click to reset session timer" : "Click to open settings & change duration"}
                    >
                      <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
                    </div>
                    <div className="my-2">
                      <ProgressDisplay
                        timeRemainingSeconds={timeRemainingSeconds}
                        sessionDurationSeconds={durationSeconds}
                      />
                    </div>

                    {!isSessionPrimed && (
                      <div className="py-8 text-center animate-in fade-in-0 duration-500">
                        <h1 className="text-3xl font-bold text-gradient-cyberpunk mb-2">Welcome to Your Focus Sanctuary</h1>
                        <p className="text-lg text-foreground/80 mb-6 max-w-2xl mx-auto">This is where deep work happens. Activate a session to begin.</p>
                        
                        <div className="my-8">
                            <SessionControls
                                isSessionPrimed={isSessionPrimed}
                                isActive={isActive}
                                isPaused={isPaused}
                                onPrimeSession={handlePrimeSessionClick}
                                onStartSession={handleStartOrResume}
                                onReset={() => handleFullReset("Session manually reset.", false)}
                                sessionDurationMinutes={sessionDurationMinutes}
                                onDurationChange={handleDurationChange}
                            />
                        </div>

                        <Separator className="my-8 border-primary/20" />

                        <div className="max-w-4xl mx-auto text-left">
                            <h2 className="text-2xl font-bold text-center text-primary mb-4">How It Works</h2>
                            <div className="grid md:grid-cols-3 gap-4 mb-8">
                                <StepCard number="01" title="Configure & Activate" description="Set your desired session length, then hit 'Activate Session' to enter a distraction-free fullscreen environment." />
                                <StepCard number="02" title="Enter Deep Focus" description="Once inside, click 'Start Focus'. The timer begins, and your session is protected by tab monitoring rules." />
                                <StepCard number="03" title="Review & Reinforce" description="After your session, use our AI tools to generate quizzes from your notes or review your progress on the leaderboard." />
                            </div>

                            <h2 className="text-2xl font-bold text-center text-primary mb-4">Your Toolkit for Success</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <FeatureCard icon={BrainCircuit} title="AI Quiz Generator" description="Upload any PDF and our AI will create a quiz to test your knowledge." />
                                <FeatureCard icon={Lightbulb} title="Focus Assistant" description="Get quick answers and definitions from an integrated AI chat without leaving your session." />
                                <FeatureCard icon={Trophy} title="Leaderboard" description="Stay motivated by competing with others to log the most focused hours." />
                                <FeatureCard icon={CheckCircle} title="Strict Focus Rules" description="Limits on tab switching train you to stay on task and avoid context switching." />
                                <FeatureCard icon={ImageIcon} title="Immersive Themes" description="Customize your focus environment with beautiful backgrounds or upload your own." />
                                <FeatureCard icon={Users} title="Community" description="Join a community of focused individuals all striving for their goals." />
                            </div>
                        </div>
                      </div>
                    )}
                   
                    {isSessionPrimed && (
                      <>
                        {timerStatusMessage && !showSettingsPanel && !(isInFullscreen) && (
                          <div className="flex items-center justify-center text-sm text-yellow-400 p-2 my-2 bg-yellow-500/10 rounded-md border border-yellow-500/30">
                            <AlertTriangleIcon className="h-5 w-5 mr-2" />
                            {timerStatusMessage}
                          </div>
                        )}
                        
                        <MotivationalMessage message={motivationalMessage} />
                        
                        <SessionControls
                          isSessionPrimed={isSessionPrimed}
                          isActive={isActive}
                          isPaused={isPaused}
                          onPrimeSession={handlePrimeSessionClick}
                          onStartSession={handleStartOrResume}
                          onReset={() => handleFullReset("Session manually reset.", false)}
                          sessionDurationMinutes={sessionDurationMinutes}
                          onDurationChange={handleDurationChange}
                        />

                        <div className="text-sm text-center text-muted-foreground my-2 space-y-1">
                            <div>
                                Tab Changes: {tabSwitchCount} / {MAX_TAB_SWITCHES}
                                {awayStartTime && !isTabActive && isActive && !isPaused && (
                                    <span className="ml-2 text-destructive font-semibold">
                                    (Warning: Off-grid. Timer active!)
                                    </span>
                                )}
                            </div>
                        </div>

                        {showImmersiveEnvironmentSection && (
                          <div className="mt-6 p-4 border-t border-primary/20">
                            <h3 className="text-lg font-semibold text-center text-primary mb-3">
                            ✨ Enter Immersive Environment
                            </h3>
                            
                            {showThemeCardsGrid && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {allDisplayableThemes.map((theme) => (
                                    <ThemeSelectorCard key={theme.id} theme={theme} onSelect={() => handleEnterImmersiveTheme(theme)} />
                                ))}
                                </div>
                            )}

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

                        <Separator className="my-4 border-primary/20" />
                        
                        <FocusChatBox
                            messages={chatMessages}
                            onSendMessage={handleSendMessage}
                            isResponding={isChatResponding}
                            disabled={!isInFullscreen || !isTabActive || isThemeViewActive}
                        />
                        
                        <Separator className="my-4 border-primary/20" />
                        
                        <NotesQuizGenerator onQuizGenerated={handleGeneratePdfQuiz} />
                        
                        <Separator className="my-4 border-primary/20" />
                        
                        <div className="space-y-4">
                            <YouTubePlayer key={`youtube-${resetSignal}`} />
                            <PdfViewer key={`pdf-${resetSignal}`} />
                        </div>
                      </>
                    )}
                </CardContent>

                {!mainUiOverlaysActive && isSessionPrimed && (
                  <CardFooter
                    className={cn(
                      "bg-transparent p-3 border-t border-primary/20 flex-shrink-0",
                      (isInFullscreen && !isMobile) && `${stickyHeaderFooterClass} bottom-0`
                    )}
                  >
                    <p className="text-xs text-muted-foreground text-center w-full">
                      {timerStatusMessage
                        ? timerStatusMessage
                        : (isInFullscreen || isThemeViewActive) && !isPaused && isActive
                        ? "System primed. Focus stream active."
                        : ((isInFullscreen || isThemeViewActive) && isPaused)
                        ? "Session Paused."
                        : !isInFullscreen && !isThemeViewActive
                        ? "Session Primed. Enter fullscreen or immersive theme to begin."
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
          userAnswers={userAnswers}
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
          {theme.imageUrl ? (
            theme.imageUrl.startsWith('data:') ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={theme.imageUrl} alt={theme.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            ) : (
               <Image src={theme.imageUrl} alt={theme.name} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" data-ai-hint="nature landscape" />
            )
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/50 transition-colors"></div>
      </div>
      <CardHeader className="p-3">
          <CardTitle className="flex items-center text-base sm:text-lg text-gradient-cyberpunk group-hover:text-primary transition-colors">
              <theme.icon className="mr-2 h-4 w-4 sm:h-5 sm:h-5 text-primary group-hover:text-accent transition-colors" />
              {theme.name}
          </CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-0">
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{theme.description}</p>
      </CardContent>
  </Card>
);
