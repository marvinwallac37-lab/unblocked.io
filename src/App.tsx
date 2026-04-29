import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Gamepad2, 
  Trophy, 
  Dices, 
  Zap, 
  X, 
  Maximize2, 
  RefreshCcw,
  ArrowLeft
} from 'lucide-react';
import gamesData from './games.json';

interface Game {
  id: string;
  title: string;
  category: string;
  tags: string[];
  icon: string;
  url: string;
  description: string;
  isPro?: boolean;
}

const CATEGORIES = ['All', 'Arcade', 'Action', 'Puzzle', 'Racing', 'Sports'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const filteredGames = useMemo(() => {
    return (gamesData as Game[]).filter(game => {
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           game.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGame(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="flex h-screen bg-dark-bg text-white overflow-hidden selection:bg-neon-green selection:text-black">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 256 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className="border-r-2 border-[#222] bg-[#0F0F0F] flex flex-col z-20 overflow-hidden"
      >
        <div className="p-6 border-b-2 border-[#222] flex items-center gap-3">
          <Gamepad2 className="text-neon-green w-6 h-6" />
          <span className="bold-display text-2xl tracking-tight">HUB</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`sidebar-link w-full text-left group border-none ${
                selectedCategory === cat ? 'bg-[#1A1A1A] text-neon-green font-black italic' : 'opacity-60'
              }`}
              id={`cat-${cat.toLowerCase()}`}
            >
              <span className="uppercase font-black italic text-lg tracking-wider">{cat}</span>
              {selectedCategory === cat && (
                <motion.div layoutId="indicator" className="w-1.5 h-6 bg-neon-green" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t-2 border-[#222]">
          <div className="bg-[#222] p-4 rounded-lg text-[10px] leading-relaxed opacity-70 uppercase font-bold space-y-2">
            <p className="flex items-center gap-2"><Zap size={10} className="text-neon-green" /> SYSTEM SECURE</p>
            <p>Bypassing local firewalls via cross-origin dynamic injection.</p>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-24 md:h-32 border-b-4 border-white flex items-center px-6 md:px-10 justify-between bg-black z-10">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-[#222] transition-colors rounded-full lg:hidden"
            >
              <Maximize2 size={24} className="rotate-45" />
            </button>
            <div className="flex flex-col">
              <h1 className="bold-display text-4xl md:text-7xl text-white">
                UNBLOCKED<span className="text-neon-green">.IO</span>
              </h1>
              <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold opacity-60 mt-1">
                Restricted Area Access Granted
              </p>
            </div>
          </div>

          <div className="flex gap-4 md:gap-8 items-center">
            <div className="hidden sm:block text-right">
              <div className="text-[10px] uppercase opacity-50 font-bold">Server Status</div>
              <div className="text-sm font-mono neon-text flex items-center justify-end gap-2">
                <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                ONLINE // 42ms
              </div>
            </div>
            
            <div className="relative group">
              <input 
                type="text"
                placeholder="SEARCH_DB..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#111] border-2 border-[#333] px-4 py-2 w-32 md:w-64 focus:border-neon-green outline-none font-mono text-sm transition-all focus:w-80"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] group-focus-within:text-neon-green" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#0D0D0D] p-6 md:p-8">
          <AnimatePresence mode="wait">
            {activeGame ? (
              <motion.div 
                key="game-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className={`flex flex-col h-full bg-black rounded-xl overflow-hidden border-4 border-white ${
                  isFullscreen ? 'fixed inset-0 z-50 m-0' : 'relative'
                }`}
              >
                <div className="bg-white text-black px-6 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setActiveGame(null)}
                      className="p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <ArrowLeft size={20} />
                    </button>
                    <h2 className="font-black uppercase italic text-xl tracking-tight">{activeGame.title}</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => {
                        const iframe = document.getElementById('game-frame') as HTMLIFrameElement;
                        if (iframe) iframe.src = iframe.src;
                      }}
                      className="p-2 hover:bg-gray-200 rounded transition-colors"
                    >
                      <RefreshCcw size={18} />
                    </button>
                    <button 
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="p-2 hover:bg-gray-200 rounded transition-colors"
                    >
                      <Maximize2 size={18} />
                    </button>
                    <button 
                      onClick={() => setActiveGame(null)}
                      className="p-2 hover:bg-gray-200 rounded transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
                <iframe 
                  id="game-frame"
                  src={activeGame.url}
                  className="flex-1 w-full border-none bg-black"
                  title={activeGame.title}
                  sandbox="allow-scripts allow-same-origin allow-popups"
                />
              </motion.div>
            ) : (
              <motion.div 
                key="grid-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-12"
              >
                <div className="flex justify-between items-end border-l-4 border-neon-green pl-6">
                  <div className="space-y-1">
                    <h2 className="bold-display text-4xl md:text-6xl">{selectedCategory === 'All' ? 'Trending' : selectedCategory}<br/>Now</h2>
                    <p className="text-xs uppercase font-bold opacity-30 tracking-[0.2em]">Latest database entries found</p>
                  </div>
                  <div className="flex gap-2 mb-2">
                    <div className="w-3 h-3 bg-neon-green"></div>
                    <div className="w-3 h-3 bg-[#333]"></div>
                    <div className="w-3 h-3 bg-[#333]"></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredGames.length > 0 ? (
                    filteredGames.map((game, i) => (
                      <motion.div
                        key={game.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => setActiveGame(game)}
                        className="game-card aspect-video flex flex-col p-6 relative overflow-hidden group cursor-pointer"
                        id={`game-${game.id}`}
                      >
                        {game.isPro && (
                          <div className="absolute top-0 right-0 bg-neon-green text-black text-[10px] font-black px-3 py-1 uppercase italic">
                            PRO
                          </div>
                        )}
                        <div className="flex-1 flex items-center justify-center">
                          <div className="w-20 h-20 bg-[#222] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#333] shadow-xl">
                            <span className="text-5xl drop-shadow-lg scale-110">
                              {game.icon.length > 2 ? <Gamepad2 size={40} className="text-neon-green" /> : game.icon}
                            </span>
                          </div>
                        </div>
                        <div className="mt-6 flex justify-between items-end">
                          <div>
                            <h3 className="font-black uppercase italic text-xl group-hover:neon-text transition-colors">{game.title}</h3>
                            <p className="text-[10px] opacity-50 font-bold uppercase tracking-wider mt-1">
                              {game.category} / {game.tags[1] || 'Web'}
                            </p>
                          </div>
                          <div className="bg-[#222] p-2 rounded group-hover:bg-neon-green group-hover:text-black transition-colors">
                            <Zap size={16} />
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-full py-20 text-center border-2 border-dashed border-[#222]">
                      <p className="bold-display text-4xl opacity-10">No matches found</p>
                    </div>
                  )}
                  
                  <div className="game-card aspect-video flex flex-col p-4 border-dashed border-2 border-[#333] items-center justify-center opacity-40">
                    <span className="text-xs font-bold uppercase tracking-[0.3em]">More Games Coming Soon</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="h-12 bg-black border-t border-[#222] flex items-center px-6 justify-between text-[10px] uppercase font-bold tracking-widest text-[#555] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#555] rounded-full" />
            © 2026 UNBLOCKED NETWORK // SECURE TUNNEL ACTIVE
          </div>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><Trophy size={12} className="text-neon-green" /> 2,402 ONLINE</span>
            <span className="flex items-center gap-2"><Dices size={12} /> LATENCY: ULTRA-LOW</span>
            <span className="flex items-center gap-2"><Maximize2 size={12} /> MODE: STEALTH</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
