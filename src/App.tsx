import { CardDeck } from '@/components/CardDeck';
import { Shield, Terminal } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-neon-green" />
              <Terminal className="w-4 h-4 text-neon-cyan absolute -bottom-1 -right-1" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-neon-green text-glow-green font-mono">
                Laravel Security
              </h1>
              <p className="text-xs text-muted uppercase tracking-widest">
                Flashcards // Through Examples Course
              </p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <CardDeck />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border mt-auto py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted">
          <p className="cursor-blink">
            Based on the <a href="https://laracasts.com/series/laravel-security-through-examples" target="_blank" rel="noopener noreferrer" className="text-neon-green hover:underline">Laracasts course</a> by Stephen Rees-Carter
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
