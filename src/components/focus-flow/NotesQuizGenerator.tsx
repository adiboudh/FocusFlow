
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { LightbulbIcon, BrainIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface NotesQuizGeneratorProps {
  onGenerateQuiz: (notes: string, difficulty: 'easy' | 'medium' | 'hard') => void;
  isGenerating: boolean;
}

export function NotesQuizGenerator({ onGenerateQuiz, isGenerating }: NotesQuizGeneratorProps) {
  const [notes, setNotes] = useState('');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!notes.trim()) {
      toast({
        title: 'Notes Required',
        description: 'Please enter some notes to generate a quiz.',
        variant: 'destructive',
      });
      return;
    }
    onGenerateQuiz(notes, difficulty);
  };

  return (
    <Card className="shadow-md rounded-lg holographic-panel-shadow">
      <CardHeader>
        <CardTitle className="flex items-center text-xl font-medium text-gradient-cyberpunk">
          <BrainIcon className="mr-2 h-6 w-6 text-primary" />
          Quiz Engine: Assimilate Knowledge
        </CardTitle>
        <CardDescription className="text-foreground/80">
          Input your study notes or text material below. The AI will generate a 5-question quiz to test your comprehension.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your notes here... The more detailed, the better the quiz!"
          className="min-h-[150px] text-base bg-input/50 border-primary/30 focus:border-primary"
          disabled={isGenerating}
        />
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-muted-foreground">Difficulty:</span>
          {(['easy', 'medium', 'hard'] as const).map((level) => (
            <Button
              key={level}
              variant={difficulty === level ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDifficulty(level)}
              disabled={isGenerating}
              className={difficulty === level ? 'btn-light-sweep' : 'border-primary/40 hover:bg-primary/10'}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSubmit}
          className="w-full btn-light-sweep text-lg py-3"
          disabled={isGenerating || !notes.trim()}
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Cognitive Test...
            </>
          ) : (
            <>
              <LightbulbIcon className="mr-2 h-5 w-5" /> Generate Recall Quiz
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

// Need to add Loader2 to lucide imports if not already available globally
import { Loader2 } from 'lucide-react';
