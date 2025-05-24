
'use client';

import React, { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BrainIcon, SparklesIcon } from 'lucide-react';

interface QuizPromptDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onStartQuiz: (topic: string) => void;
}

export function QuizPromptDialog({ isOpen, onClose, onStartQuiz }: QuizPromptDialogProps) {
  const [showTopicInput, setShowTopicInput] = useState(false);
  const [topic, setTopic] = useState('');

  const handleYesClick = () => {
    setShowTopicInput(true);
  };

  const handleGenerateQuiz = () => {
    if (topic.trim()) {
      onStartQuiz(topic.trim());
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setShowTopicInput(false);
    setTopic('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AlertDialog open={isOpen} onOpenChange={resetAndClose}>
      <AlertDialogContent className="holographic-panel-shadow">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center text-xl text-gradient-cyberpunk">
            <SparklesIcon className="mr-2 h-6 w-6 text-primary" />
            Session Complete! Time for a Recall Boost?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-base text-foreground/80 pt-2">
            Solid focus session! Would you like a quick 5-question quiz to reinforce what you've learned?
          </AlertDialogDescription>
        </AlertDialogHeader>

        {!showTopicInput ? (
          <AlertDialogFooter className="pt-4">
            <AlertDialogCancel onClick={resetAndClose} className="btn-neural-reset">No, thanks</AlertDialogCancel>
            <Button onClick={handleYesClick} className="btn-light-sweep">Yes, Let's Quiz!</Button>
          </AlertDialogFooter>
        ) : (
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="quiz-topic" className="text-base text-primary flex items-center">
                <BrainIcon className="mr-2 h-5 w-5" />
                What topic did you focus on?
              </Label>
              <Input
                id="quiz-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., React Hooks, Quantum Physics Chapter 3"
                className="text-base"
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={resetAndClose} className="btn-neural-reset">Cancel</AlertDialogCancel>
              <Button onClick={handleGenerateQuiz} disabled={!topic.trim()} className="btn-light-sweep">
                Generate Quiz
              </Button>
            </AlertDialogFooter>
          </div>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
