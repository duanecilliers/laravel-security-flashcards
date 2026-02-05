import { type Flashcard } from '@/data/flashcards';
import { Badge } from '@/components/ui/badge';

interface FlashCardProps {
  card: Flashcard;
  showAnswer: boolean;
  onFlip: () => void;
}

export function FlashCard({ card, showAnswer, onFlip }: FlashCardProps) {
  return (
    <div
      className="flip-card w-full h-80 cursor-pointer select-none"
      onClick={onFlip}
    >
      <div className={`flip-card-inner ${showAnswer ? 'flipped' : ''}`}>
        {/* Front of card */}
        <div className="flip-card-front w-full h-full">
          <div className="w-full h-full bg-card border border-border rounded-xl p-6 flex flex-col glow-green relative overflow-hidden scanlines">
            <div className="mb-4">
              <Badge variant="default" className="text-xs">
                {card.episode}
              </Badge>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="text-lg md:text-xl text-center font-mono leading-relaxed text-foreground">
                {card.front}
              </p>
            </div>
            <div className="text-center mt-4">
              <span className="text-muted text-sm opacity-60">
                [ click to reveal ]
              </span>
            </div>
          </div>
        </div>
        
        {/* Back of card */}
        <div className="flip-card-back w-full h-full">
          <div className="w-full h-full bg-card border-2 border-neon-cyan rounded-xl p-6 flex flex-col glow-cyan relative overflow-hidden">
            <div className="mb-4">
              <Badge variant="secondary" className="text-xs">
                ANSWER
              </Badge>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <p className="text-lg md:text-xl text-center font-mono leading-relaxed text-neon-cyan">
                {card.back}
              </p>
            </div>
            <div className="text-center mt-4">
              <span className="text-muted text-sm opacity-60">
                [ click to flip back ]
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
