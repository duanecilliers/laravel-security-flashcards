import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FlashCard } from './FlashCard';
import { EpisodeFilter } from './EpisodeFilter';
import { Stats } from './Stats';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { flashcards, type Flashcard } from '@/data/flashcards';
import { Shuffle, SkipForward, SkipBack, RotateCcw, Check, X } from 'lucide-react';

export function CardDeck() {
  const [selectedEpisode, setSelectedEpisode] = useState("All Episodes");
  const [shuffleMode, setShuffleMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [stats, setStats] = useState({ seen: new Set<number>(), gotIt: new Set<number>(), missed: new Set<number>() });
  
  // Filter cards by episode
  const filteredCards = selectedEpisode === "All Episodes" 
    ? flashcards 
    : flashcards.filter(card => card.episode === selectedEpisode);
  
  // Shuffle function
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  
  // Get current deck (shuffled or not)
  const [deck, setDeck] = useState<Flashcard[]>(filteredCards);
  
  useEffect(() => {
    const newDeck = shuffleMode ? shuffleArray(filteredCards) : filteredCards;
    setDeck(newDeck);
    setCurrentIndex(0);
    setShowAnswer(false);
  }, [selectedEpisode, shuffleMode]);
  
  const currentCard = deck[currentIndex];
  
  const handleFlip = () => {
    setShowAnswer(!showAnswer);
    if (!showAnswer && currentCard) {
      setStats(prev => ({
        ...prev,
        seen: new Set([...prev.seen, currentCard.id])
      }));
    }
  };
  
  const handleNext = useCallback(() => {
    if (currentIndex < deck.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  }, [currentIndex, deck.length]);
  
  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  }, [currentIndex]);
  
  const handleGotIt = () => {
    if (currentCard) {
      setStats(prev => {
        const newGotIt = new Set([...prev.gotIt, currentCard.id]);
        const newMissed = new Set([...prev.missed]);
        newMissed.delete(currentCard.id);
        return { ...prev, gotIt: newGotIt, missed: newMissed };
      });
    }
    handleNext();
  };
  
  const handleMissed = () => {
    if (currentCard) {
      setStats(prev => {
        const newMissed = new Set([...prev.missed, currentCard.id]);
        const newGotIt = new Set([...prev.gotIt]);
        newGotIt.delete(currentCard.id);
        return { ...prev, gotIt: newGotIt, missed: newMissed };
      });
    }
    handleNext();
  };
  
  const handleShuffle = () => {
    setShuffleMode(!shuffleMode);
  };
  
  const handleReset = () => {
    setStats({ seen: new Set(), gotIt: new Set(), missed: new Set() });
    setCurrentIndex(0);
    setShowAnswer(false);
    if (shuffleMode) {
      setDeck(shuffleArray(filteredCards));
    }
  };
  
  // Keyboard navigation - using refs to avoid stale closures
  const showAnswerRef = useRef(showAnswer);
  const currentCardRef = useRef(currentCard);
  const currentIndexRef = useRef(currentIndex);
  const deckLengthRef = useRef(deck.length);
  
  useEffect(() => {
    showAnswerRef.current = showAnswer;
    currentCardRef.current = currentCard;
    currentIndexRef.current = currentIndex;
    deckLengthRef.current = deck.length;
  }, [showAnswer, currentCard, currentIndex, deck.length]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      switch (e.key) {
        case ' ':
          e.preventDefault();
          setShowAnswer(prev => {
            if (!prev && currentCardRef.current) {
              setStats(s => ({
                ...s,
                seen: new Set([...s.seen, currentCardRef.current!.id])
              }));
            }
            return !prev;
          });
          break;
        case 'Enter':
          e.preventDefault();
          setShowAnswer(prev => {
            if (!prev && currentCardRef.current) {
              setStats(s => ({
                ...s,
                seen: new Set([...s.seen, currentCardRef.current!.id])
              }));
            }
            return !prev;
          });
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (currentIndexRef.current < deckLengthRef.current - 1) {
            setCurrentIndex(i => i + 1);
            setShowAnswer(false);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (currentIndexRef.current > 0) {
            setCurrentIndex(i => i - 1);
            setShowAnswer(false);
          }
          break;
        case 'g':
        case 'G':
          if (showAnswerRef.current && currentCardRef.current) {
            setStats(prev => {
              const newGotIt = new Set([...prev.gotIt, currentCardRef.current!.id]);
              const newMissed = new Set([...prev.missed]);
              newMissed.delete(currentCardRef.current!.id);
              return { ...prev, gotIt: newGotIt, missed: newMissed };
            });
            if (currentIndexRef.current < deckLengthRef.current - 1) {
              setCurrentIndex(i => i + 1);
              setShowAnswer(false);
            }
          }
          break;
        case 'm':
        case 'M':
          if (showAnswerRef.current && currentCardRef.current) {
            setStats(prev => {
              const newMissed = new Set([...prev.missed, currentCardRef.current!.id]);
              const newGotIt = new Set([...prev.gotIt]);
              newGotIt.delete(currentCardRef.current!.id);
              return { ...prev, gotIt: newGotIt, missed: newMissed };
            });
            if (currentIndexRef.current < deckLengthRef.current - 1) {
              setCurrentIndex(i => i + 1);
              setShowAnswer(false);
            }
          }
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  if (deck.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted text-lg">No cards found for this episode.</p>
      </div>
    );
  }
  
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <EpisodeFilter 
          selectedEpisode={selectedEpisode} 
          onEpisodeChange={setSelectedEpisode} 
        />
        
        <div className="flex items-center gap-2">
          <Button
            variant={shuffleMode ? "default" : "outline"}
            size="sm"
            onClick={handleShuffle}
            className="gap-2"
          >
            <Shuffle className="w-4 h-4" />
            Shuffle
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </div>
      
      {/* Stats */}
      <Stats 
        total={deck.length}
        seen={stats.seen.size}
        gotIt={stats.gotIt.size}
        missed={stats.missed.size}
      />
      
      {/* Card counter */}
      <div className="text-center">
        <Badge variant="outline" className="text-sm px-4 py-1">
          Card {currentIndex + 1} of {deck.length}
        </Badge>
      </div>
      
      {/* Flashcard */}
      <FlashCard 
        card={currentCard} 
        showAnswer={showAnswer} 
        onFlip={handleFlip} 
      />
      
      {/* Navigation */}
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <SkipBack className="w-4 h-4" />
        </Button>
        
        <Button
          variant="missed"
          onClick={handleMissed}
          disabled={!showAnswer}
          className="gap-2 min-w-24"
        >
          <X className="w-4 h-4" />
          Missed
        </Button>
        
        <Button
          variant="success"
          onClick={handleGotIt}
          disabled={!showAnswer}
          className="gap-2 min-w-24"
        >
          <Check className="w-4 h-4" />
          Got It
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          onClick={handleNext}
          disabled={currentIndex === deck.length - 1}
        >
          <SkipForward className="w-4 h-4" />
        </Button>
      </div>
      
      {/* Keyboard hints */}
      <div className="text-center text-xs text-muted space-x-4">
        <span><kbd className="px-1.5 py-0.5 rounded bg-card border border-border">Space</kbd> flip</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-card border border-border">←</kbd><kbd className="px-1.5 py-0.5 rounded bg-card border border-border">→</kbd> navigate</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-card border border-border">G</kbd> got it</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-card border border-border">M</kbd> missed</span>
      </div>
    </div>
  );
}
