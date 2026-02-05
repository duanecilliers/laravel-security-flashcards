import { Progress } from "@/components/ui/progress";

interface StatsProps {
  total: number;
  seen: number;
  gotIt: number;
  missed: number;
}

export function Stats({ total, seen, gotIt, missed }: StatsProps) {
  const progress = total > 0 ? (seen / total) * 100 : 0;
  const accuracy = seen > 0 ? (gotIt / seen) * 100 : 0;

  return (
    <div className="w-full space-y-4 p-4 bg-card border border-border rounded-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-neon-green text-glow-green">{seen}</div>
          <div className="text-xs text-muted uppercase tracking-wider">Seen</div>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-neon-green">{gotIt}</div>
          <div className="text-xs text-muted uppercase tracking-wider">Got It</div>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-red-500">{missed}</div>
          <div className="text-xs text-muted uppercase tracking-wider">Missed</div>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center flex-1">
          <div className="text-2xl font-bold text-neon-cyan text-glow-cyan">{total}</div>
          <div className="text-xs text-muted uppercase tracking-wider">Total</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} />
      </div>
      
      {seen > 0 && (
        <div className="text-center text-sm">
          <span className="text-muted">Accuracy: </span>
          <span className={accuracy >= 70 ? "text-neon-green" : accuracy >= 50 ? "text-yellow-500" : "text-red-500"}>
            {Math.round(accuracy)}%
          </span>
        </div>
      )}
    </div>
  );
}
