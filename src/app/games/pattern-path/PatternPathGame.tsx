
'use client';

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, RefreshCcw, Music, Settings, Heart, Star, Grid3x3 } from "lucide-react";
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';


export default function PatternPathGame() {
  const [running, setRunning] = useState(false);
  const [level, setLevel] = useState(1);
  const [gridSize, setGridSize] = useState(3); // grows with level up to 6
  const [path, setPath] = useState<number[]>([]);
  const [showing, setShowing] = useState(false);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [message, setMessage] = useState("Tap Start to play");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
        return Number(localStorage.getItem("pp_highscore") || 0);
    } catch (e) {
        return 0;
    }
  });
  const [lives, setLives] = useState(3);
  const [flashSpeed, setFlashSpeed] = useState(2000); // milliseconds total show time
  const [soundOn, setSoundOn] = useState(true);
  const lockRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
      try {
        localStorage.setItem("pp_highscore", String(highScore));
      } catch (e) {}
  }, [highScore]);
  
  // Ensure audio context is created safely on the client
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioCtxRef.current) {
        try {
          const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
          audioCtxRef.current = new AudioContext();
        } catch (e) {
          console.error("Web Audio API is not supported in this browser.");
          audioCtxRef.current = null;
        }
    }
    return () => {
        // Closing the context on unmount is generally good practice
        // if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        //     audioCtxRef.current.close();
        // }
    };
  }, []);


  // update grid size based on level (3 -> 6 across levels)
  useEffect(() => {
    const newSize = Math.min(6, 3 + Math.floor((level - 1) / 1));
    setGridSize(newSize);
  }, [level]);

  // generate random path of length depending on level and grid
  function makePath(sz: number, lvl: number) {
    const length = Math.min(sz * sz, 3 + lvl + Math.floor(lvl / 2));
    const arr: number[] = [];
    while (arr.length < length) {
      const id = Math.floor(Math.random() * (sz * sz));
      // allow repeats? We'll avoid direct repeat to make it nicer
      if (arr.length === 0 || id !== arr[arr.length - 1]) arr.push(id);
    }
    return arr;
  }

  function playSound(freq = 440, duration = 0.06) {
    if (!soundOn || !audioCtxRef.current) return;
    try {
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.value = 0.05;
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + duration);
    } catch (e) {
      // ignore audio errors
    }
  }

  async function showSequence(pth: number[]) {
    setShowing(true);
    lockRef.current = true;
    setMessage("Watch carefully...");

    const minStep = 120;
    const step = Math.max(minStep, Math.floor(flashSpeed / pth.length));

    for (let i = 0; i < pth.length; i++) {
      setHighlighted(pth[i]);
      playSound(400 + (i % 5) * 80, 0.06);
      await wait(step);
    }

    setHighlighted(null);
    setShowing(false);
    lockRef.current = false;
    setMessage("Your turn: repeat the path");
    setPlayerIndex(0);
  }

  function wait(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }

  const [highlighted, setHighlighted] = useState<number | null>(null);

  function startLevel(newLevel = level) {
    if (running) return;
    setRunning(true);
    const sz = Math.min(6, 3 + Math.floor((newLevel - 1) / 1));
    const p = makePath(sz, newLevel);
    setPath(p);
    setPlayerIndex(0);
    setMessage("Preparing level " + newLevel);

    setTimeout(() => showSequence(p), 300);
  }

  function resetGame() {
    setRunning(false);
    setLevel(1);
    setScore(0);
    setLives(3);
    setMessage("Tap Start to play");
  }

  function endRound(success: boolean) {
    if (success) {
      const nextLevel = level + 1;
      const gained = path.length * 10;
      const newScore = score + gained;
      setScore(newScore);
      if (newScore > highScore) setHighScore(newScore);
      setMessage("Great! Level cleared — moving to level " + nextLevel);
      setRunning(false);
      setLevel(nextLevel);
      setTimeout(() => startLevel(nextLevel), 900);
    } else {
      const remaining = lives - 1;
      setLives(remaining);
      setRunning(false);
      if (remaining <= 0) {
        setMessage("Game Over — Final score: " + score);
        if (score > highScore) setHighScore(score);
      } else {
        setMessage(`Wrong move. ${remaining} lives left. Restarting level ${level}...`);
        setTimeout(() => startLevel(level), 900);
      }
    }
  }

  function handleCellClick(idx: number) {
    if (lockRef.current) return;
    if (!running) return;

    playSound(600 + (idx % 4) * 60, 0.05);

    const expected = path[playerIndex];
    if (idx === expected) {
      setPlayerIndex((p) => p + 1);
      setHighlighted(idx);
      setTimeout(() => setHighlighted(null), 160);
      if (playerIndex + 1 === path.length) {
        endRound(true);
      }
    } else {
      setHighlighted(idx);
      setTimeout(() => setHighlighted(null), 240);
      endRound(false);
    }
  }


  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-5xl mx-auto rounded-xl bg-card/60 backdrop-blur-md border border-primary/20 p-4 sm:p-6 shadow-2xl holographic-panel-shadow">
          <header className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <Grid3x3 className="mr-3 h-8 w-8" />
                Pattern Path Maze
              </h1>
              <p className="text-sm text-foreground/70 mt-1">A fast spatial memory challenge. Watch the lit pattern, then tap it back in order.</p>
            </div>
             <div className="flex items-center gap-2 sm:gap-3">
              <Button onClick={() => { if (!running) startLevel(level); }} disabled={running} className="btn-light-sweep w-32">
                <Play size={16} /> {running ? "Playing..." : "Start"}
              </Button>
              <Button onClick={resetGame} variant="outline" className="w-32">
                <RefreshCcw size={16} /> Reset
              </Button>
            </div>
          </header>
          
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="md:col-span-2">
                <Card className="bg-background-deep-space-start/50">
                    <CardHeader className="flex flex-row items-center justify-between">
                         <div className="flex items-center gap-4 text-sm font-semibold">
                             <div className="flex items-center gap-1 text-primary"><Grid3x3 size={16} /> Grid: <span className="text-foreground font-bold">{gridSize}×{gridSize}</span></div>
                             <div className="flex items-center gap-1 text-primary"><Star size={16} /> Score: <span className="text-foreground font-bold">{score}</span></div>
                             <div className="flex items-center gap-1 text-primary"><Heart size={16} /> Lives: <span className="text-foreground font-bold">{lives}</span></div>
                         </div>
                        <div className="text-xs text-muted-foreground">High Score: {highScore}</div>
                    </CardHeader>
                    <CardContent>
                       <div className="p-2 sm:p-4 rounded-lg bg-card/50 border border-primary/20">
                            <div
                                className="grid gap-2 sm:gap-3"
                                style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
                            >
                            {Array.from({ length: gridSize * gridSize }).map((_, i) => {
                                const isActive = highlighted === i;
                                const isPath = showing && path.includes(i);

                                return (
                                <motion.button
                                    key={i}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={() => handleCellClick(i)}
                                    aria-label={`cell-${i}`}
                                    className={cn(
                                        "aspect-square rounded-lg border transition-all duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",
                                        isActive ? "bg-accent scale-105 shadow-lg shadow-accent/50" :
                                        isPath ? "bg-primary/80 animate-pulse" :
                                        "bg-card/70 border-primary/20 hover:bg-primary/10"
                                    )}
                                />
                                );
                            })}
                            </div>
                       </div>
                       <div className="mt-4 text-center text-foreground/80 h-10 flex items-center justify-center">
                          <p className="text-lg font-semibold">{message}</p>
                        </div>
                    </CardContent>
                </Card>
              </div>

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
                         <div>
                            <Label htmlFor="speed-slider">Reveal Speed ({flashSpeed}ms)</Label>
                            <Slider id="speed-slider" min={800} max={4000} step={100} value={[flashSpeed]} onValueChange={(v) => setFlashSpeed(v[0])} />
                             <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                <span>Fast</span>
                                <span>Slow</span>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => {
                                if (path.length > 0 && !showing && !lockRef.current) {
                                showSequence(path);
                                }
                            }}
                            disabled={showing || !running}
                            >
                            Replay Last Pattern
                        </Button>
                        <p className="text-xs text-muted-foreground pt-2">Tip: The path can revisit cells. Watch carefully! The grid size and path length increase as you level up.</p>
                    </CardContent>
                </Card>
            </aside>
           </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
