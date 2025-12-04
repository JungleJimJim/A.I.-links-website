import React, { useState, useMemo } from 'react';
import { TOOLS } from './constants';
import { Category } from './types';
import { ToolCard } from './components/ToolCard';
import { AIAdvisor } from './components/AIAdvisor';
import { MotionGraphic } from './components/MotionGraphic';
import { Layers, Image as ImageIcon, Video as VideoIcon, BrainCircuit, LayoutGrid, Search, Music } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: Category.ALL, icon: LayoutGrid, label: 'All Tools' },
    { id: Category.THREE_D, icon: Layers, label: '3D Gen' },
    { id: Category.IMAGE, icon: ImageIcon, label: 'Image Gen' },
    { id: Category.VIDEO, icon: VideoIcon, label: 'Video Gen' },
    { id: Category.SOUND, icon: Music, label: 'Sound Gen' },
    { id: Category.AI, icon: BrainCircuit, label: 'AI Assistants' },
  ];

  const filteredTools = useMemo(() => {
    return TOOLS.filter(tool => {
      const matchesCategory = activeCategory === Category.ALL || tool.category === activeCategory;
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-dark-900 text-slate-100">
      
      {/* Hero Section */}
      <header className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-20" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Curated Intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Artificial Intelligence</span>
          </h1>

          <div className="mb-6">
            <MotionGraphic />
          </div>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            A hand-picked collection of the most powerful AI tools for 3D modeling, image synthesis, video production, sound generation, and general intelligence.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative flex items-center bg-dark-800 border border-dark-700 rounded-xl overflow-hidden shadow-2xl">
              <Search className="ml-4 text-slate-500" size={20} />
              <input 
                type="text" 
                placeholder="Search for tools, tags, or features..." 
                className="w-full bg-transparent border-none focus:ring-0 text-slate-200 placeholder:text-slate-500 py-4 px-4"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
        
        {/* Category Tabs */}
        <div className="sticky top-4 z-40 mb-10 overflow-x-auto pb-4 -mx-4 px-4 md:overflow-visible md:pb-0 md:px-0 scrollbar-hide">
          <div className="flex flex-nowrap md:justify-center gap-2 md:gap-4 p-2 bg-dark-800/80 backdrop-blur-xl border border-white/5 rounded-2xl w-max md:w-full mx-auto max-w-4xl shadow-2xl shadow-black/50">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap
                    ${isActive 
                      ? 'bg-primary text-white shadow-lg shadow-primary/25 translate-y-[-1px]' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <Icon size={16} className={isActive ? 'animate-bounce' : ''} style={{ animationIterationCount: 1 }} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredTools.length > 0 ? (
            filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
              <Search size={48} className="mb-4 opacity-50" />
              <p className="text-xl font-medium">No tools found matching "{searchQuery}"</p>
              <p className="text-sm">Try adjusting your search or category filter.</p>
              <button 
                onClick={() => {setSearchQuery(''); setActiveCategory(Category.ALL);}}
                className="mt-4 text-primary hover:text-indigo-400 underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-800 py-12 bg-dark-900 text-center relative z-10">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} NexusAI Directory. Built with React & Gemini.
        </p>
      </footer>

      {/* Floating AI Helper */}
      <AIAdvisor />

    </div>
  );
};

export default App;