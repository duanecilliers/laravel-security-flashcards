import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { episodes } from "@/data/flashcards";

interface EpisodeFilterProps {
  selectedEpisode: string;
  onEpisodeChange: (episode: string) => void;
}

export function EpisodeFilter({ selectedEpisode, onEpisodeChange }: EpisodeFilterProps) {
  return (
    <div className="w-full max-w-xs">
      <Select value={selectedEpisode} onValueChange={onEpisodeChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Filter by episode" />
        </SelectTrigger>
        <SelectContent>
          {episodes.map((episode) => (
            <SelectItem key={episode} value={episode}>
              {episode}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
