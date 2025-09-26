
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RefreshCcw, ZapIcon, Settings, Music } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';


const COLORS = [
  { name: 'primary', color: 'from-primary/80 to-primary/60', freq: 261.63 }, // C4
  { name: 'accent', color: 'from-accent/80 to-accent/60', freq: 329.63 }, // E4
  { name: 'green', color: 'from-green-500 to-green-400', freq: 392.0 }, // G4
  { name: 'blue', color: 'from-sky-500 to-sky-400', freq: 523.25 }, // C5
  { name: 'purple', color: 'from-purple-500 to-purple-400', freq: 440.0 }, // A4
  { name: 'teal', color: 'from-teal-400 to-teal-300', freq: 349.23 }, // F4
];


export default function CircleMemoryChallenge() {
  // Game state
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); // sequence being shown
  const [isUserTurn, setIsUserTurn] = useState(false);
  const [level, setLevel] = useState(0);
  const [message, setMessage] = useState('Press "Start" to play');
  const [strict, setStrict] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [baseDelay, setBaseDelay] = useState(700); // ms between flashes at level 1
  const [acceleration, setAcceleration] = useState(0.95); // multiplier per level
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('cm_highscore') || 0);
    } catch (e) {
      return 0;
    }
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // ensure audio context exists
  useEffect(() => {
    audioCtxRef.current = null;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioContext();
      gainRef.current = audioCtxRef.current.createGain();
      gainRef.current.gain.value = 0.15;
      gainRef.current.connect(audioCtxRef.current.destination);
    } catch (e) {
      // audio not supported
      audioCtxRef.current = null;
    }

    return () => {
      // clear timeouts on unmount
      timeoutRefs.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Utility to play tone
  function playTone(freq: number, length = 300) {
    if (!soundOn || !audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
        ctx.resume();
    }
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.connect(gainRef.current!);
    osc.start();
    osc.stop(ctx.currentTime + length / 1000);
  }

  // create a new random step
  function nextStep() {
    const idx = Math.floor(Math.random() * COLORS.length);
    setSequence((s) => [...s, idx]);
  }

  // clear timeouts helper
  function clearAllTimeouts() {
    timeoutRefs.current.forEach((t) => clearTimeout(t));
    timeoutRefs.current = [];
  }

  // show the sequence to the player
  async function playSequence() {
    clearAllTimeouts();
    setIsPlaying(true);
    setIsUserTurn(false);
    setMessage('Watch and listen...');

    const seq = [...sequence];
    const tempo = Math.max(80, baseDelay * Math.pow(acceleration, Math.max(0, level - 1)));

    for (let i = 0; i < seq.length; i++) {
      const index = seq[i];
      const delay = tempo;
      timeoutRefs.current.push(
        // show highlight
        setTimeout(() => {
          setActiveIndex(index);
          playTone(COLORS[index].freq, Math.min(tempo - 50, 400));
        }, i * (delay + 120))
      );

      timeoutRefs.current.push(
        // turn off highlight
        setTimeout(() => {
          setActiveIndex(null);
        }, i * (delay + 120) + Math.min(delay, 500))
      );
    }

    // after sequence ends
    timeoutRefs.current.push(
      setTimeout(() => {
        setIsPlaying(false);
        setIsUserTurn(true);
        setPlayerIndex(0);
        setMessage('Your turn — repeat the sequence');
      }, seq.length * (tempo + 120) + 80)
    );
  }

  // start new game
  function startGame() {
    clearAllTimeouts();
    setSequence([]);
    setLevel(0);
    setPlayerIndex(0);
    setMessage('Good luck!');
    setTimeout(() => {
      // add first step and start
      setLevel(1);
      setSequence([Math.floor(Math.random() * COLORS.length)]);
    }, 220);
  }

  // effect: whenever sequence changes and length>0, play it
  useEffect(() => {
    if (sequence.length > 0) {
      // level matches sequence length
      setLevel(sequence.length);
      playSequence();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence]);

  // user clicked a tile
  function handleUserClick(index: number) {
    if (isPlaying || !isUserTurn) return;
    // play immediate feedback
    setActiveIndex(index);
    playTone(COLORS[index].freq, 200);
    setTimeout(() => setActiveIndex(null), 200);

    // check correctness
    if (sequence[playerIndex] === index) {
      // correct
      const nextIndex = playerIndex + 1;
      setPlayerIndex(nextIndex);
      if (nextIndex === sequence.length) {
        // completed level successfully
        const newLevel = sequence.length + 1;
        setMessage('Great! Preparing next sequence...');
        // update highscore
        if (newLevel - 1 > highScore) {
          setHighScore(newLevel - 1);
          try {
            localStorage.setItem('cm_highscore', String(newLevel - 1));
          } catch (e) {}
        }

        // small delay then add a new step
        setIsUserTurn(false);
        timeoutRefs.current.push(
          setTimeout(() => {
            nextStep();
          }, 700)
        );
      }
    } else {
      // wrong choice
      setMessage('Oops — wrong! ' + (strict ? 'Restarting...' : 'Try again.'));
      setIsUserTurn(false);
      if (strict) {
        // restart from level 1
        timeoutRefs.current.push(
          setTimeout(() => {
            startGame();
          }, 900)
        );
      } else {
        // replay the same sequence after a delay
        timeoutRefs.current.push(
          setTimeout(() => {
            setMessage('Watch carefully — replaying sequence.');
            playSequence();
          }, 900)
        );
      }
    }
  }

  // quick controls
  function resetGame() {
    clearAllTimeouts();
    setSequence([]);
    setLevel(0);
    setPlayerIndex(0);
    setIsPlaying(false);
    setIsUserTurn(false);
    setMessage('Reset — press Start');
  }

  // keyboard support
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!isUserTurn) return;
      // map 1-6 to colors
      const key = e.key;
      if (/[1-6]/.test(key)) {
        handleUserClick(Number(key) - 1);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUserTurn, playerIndex, sequence]);

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-5xl mx-auto rounded-xl bg-card/60 backdrop-blur-md border border-primary/20 p-4 sm:p-6 shadow-2xl holographic-panel-shadow">
          <header className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <ZapIcon className="mr-3 h-8 w-8" />
                Circle Memory Challenge
              </h1>
              <p className="text-sm text-foreground/70 mt-1">Memorize the patterns. They get longer and faster.</p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-sm text-foreground/80 text-right bg-card/80 border border-border rounded-lg px-3 py-1.5">
                <div>Level: <span className="font-bold text-primary">{level}</span></div>
                <div className="text-xs text-muted-foreground">Highscore: {highScore}</div>
              </div>
              <Button onClick={() => { if (soundOn && audioCtxRef.current) audioCtxRef.current.resume(); startGame(); }} className="btn-light-sweep">
                <Play size={16} /> Start
              </Button>
              <Button onClick={() => { resetGame(); }} variant="outline">
                <RefreshCcw size={16} /> Reset
              </Button>
            </div>
          </header>

          <main className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* Game board */}
            <section className="md:col-span-2 flex flex-col items-center justify-center p-4 rounded-lg bg-background-deep-space-start/50">
                <div className="relative w-full max-w-2xl aspect-square flex items-center justify-center">
                    {/* background decorative rings */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[85%] h-[85%] rounded-full border border-primary/20" />
                        <div className="w-[65%] h-[65%] rounded-full border border-primary/10 absolute" />
                    </div>

                    {/* circle cluster */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        {COLORS.map((c, i) => {
                            const angle = (i / COLORS.length) * Math.PI * 2 - Math.PI / 2;
                            const radius = 38; // percent
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            const isActive = activeIndex === i;

                            return (
                                <motion.button
                                key={c.name}
                                onClick={() => handleUserClick(i)}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0.95 }}
                                aria-label={`Circle ${i + 1} ${c.name}`}
                                className={cn(
                                    `absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-all duration-200`,
                                    isActive ? 'scale-110 shadow-2xl shadow-white/30' : 'scale-100'
                                )}
                                style={{ left: `calc(50% + ${x}% )`, top: `calc(50% + ${y}% )` }}
                                >
                                    <div className={`w-full h-full rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center text-neutral-900/90 relative border-2 border-transparent group-hover:border-white/50`}>
                                        <div className={cn("absolute inset-0 bg-white/30 transition-opacity", isActive ? "opacity-100" : "opacity-0")} />
                                        <div className="text-xl md:text-2xl font-bold text-white drop-shadow-md">{i + 1}</div>
                                    </div>
                                </motion.button>
                            );
                        })}

                        {/* center badge */}
                        <div className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full bg-card/70 backdrop-blur-sm flex flex-col items-center justify-center text-foreground border border-primary/20">
                            <div className="text-sm uppercase tracking-widest text-muted-foreground">FocusFlow</div>
                            <div className="text-lg font-bold text-gradient-cyberpunk">Memory</div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 w-full max-w-2xl text-center text-foreground/80 h-10 flex items-center justify-center">
                    <p className="text-lg font-semibold">{message}</p>
                </div>
            </section>

            {/* Controls/Settings */}
            <aside>
                <Card className="bg-card/70 border-primary/20">
                    <CardHeader>
                        <CardTitle className="flex items-center text-primary"><Settings size={18} className="mr-2"/> Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="sound-toggle" className="flex items-center gap-2"><Music size={16}/> Sound</Label>
                            <Switch id="sound-toggle" checked={soundOn} onCheckedChange={setSoundOn} />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="strict-toggle" className="flex items-center gap-2">Strict Mode</Label>
                            <Switch id="strict-toggle" checked={strict} onCheckedChange={setStrict} />
                        </div>
                        <div>
                            <Label htmlFor="speed-slider">Base Speed ({baseDelay}ms)</Label>
                            <Slider id="speed-slider" min={350} max={1200} value={[baseDelay]} onValueChange={(v) => setBaseDelay(v[0])} />
                        </div>
                         <div>
                            <Label htmlFor="accel-slider">Acceleration ({acceleration.toFixed(2)}x)</Label>
                            <Slider id="accel-slider" min={0.7} max={1} step={0.01} value={[acceleration]} onValueChange={(v) => setAcceleration(v[0])} />
                        </div>
                        <p className="text-xs text-muted-foreground pt-2">Tip: Use number keys 1-6 to play. Strict mode will restart the game on any mistake.</p>
                    </CardContent>
                </Card>
            </aside>
          </main>
        </div>
      </main>
      <Footer />
    </div>
  );
}
