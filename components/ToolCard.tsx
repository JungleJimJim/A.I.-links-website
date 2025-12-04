import React from 'react';
import { Tool } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  // Helper to extract hostname safely for favicon service
  const getHostname = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return '';
    }
  };

  return (
    <div className="group relative flex flex-col h-full bg-dark-800 border border-dark-700 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10 hover:border-primary/50 p-6">
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
            {/* Logo replacing thumbnail */}
            <div className="w-14 h-14 min-w-[3.5rem] rounded-xl bg-dark-700/50 flex items-center justify-center p-2 border border-dark-600 group-hover:border-primary/30 transition-colors">
                <img 
                    src={`https://www.google.com/s2/favicons?domain=${getHostname(tool.url)}&sz=128`} 
                    alt={`${tool.name} logo`} 
                    className="w-full h-full object-contain rounded-md" 
                />
            </div>
            <div>
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors leading-tight">
                    {tool.name}
                </h3>
                <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-dark-900 text-slate-400 border border-dark-700 uppercase tracking-wide">
                    {tool.category}
                </span>
            </div>
        </div>
        <a 
            href={tool.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-white transition-colors p-1"
            aria-label={`Visit ${tool.name}`}
        >
            <ExternalLink size={18} />
        </a>
      </div>

      <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
        {tool.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tool.tags.map((tag, idx) => (
          <span key={idx} className="text-[11px] font-medium text-slate-500 bg-dark-900/80 border border-dark-700/50 px-2.5 py-1 rounded-md">
            {tag}
          </span>
        ))}
      </div>

      {/* Action */}
      <a 
        href={tool.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center w-full py-2.5 rounded-xl bg-dark-700/50 hover:bg-primary text-slate-300 hover:text-white font-medium text-sm transition-all duration-300 group-hover:translate-y-0 border border-dark-600 group-hover:border-primary"
      >
        Visit Website
        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};