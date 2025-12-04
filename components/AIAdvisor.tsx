import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot } from 'lucide-react';
import { streamToolRecommendation } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hi! I can help you find the perfect AI tool. What are you looking to create?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    let fullResponse = '';
    // Add placeholder for streaming response
    setMessages(prev => [...prev, { role: 'model', text: '' }]);

    const stream = streamToolRecommendation(userText);

    try {
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newHistory = [...prev];
          newHistory[newHistory.length - 1].text = fullResponse;
          return newHistory;
        });
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: 'Something went wrong. Please try again.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2 ${
          isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
        }`}
      >
        <Sparkles size={24} className="animate-pulse" />
        <span className="font-semibold hidden md:inline">Ask AI Advisor</span>
      </button>

      {/* Chat Interface */}
      <div 
        className={`fixed bottom-6 right-6 w-full max-w-[380px] h-[500px] bg-dark-800 border border-dark-700 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white">
            <Bot size={20} />
            <h3 className="font-bold">NexusAI Advisor</h3>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900/50">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user' 
                        ? 'bg-primary text-white rounded-br-none' 
                        : 'bg-dark-700 text-slate-200 rounded-bl-none border border-dark-600'
                    }`}>
                       {msg.role === 'model' && !msg.text && isLoading ? (
                           <div className="flex gap-1 h-5 items-center">
                               <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms'}}/>
                               <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms'}}/>
                               <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms'}}/>
                           </div>
                       ) : (
                           // Simple markdown bold parsing
                           msg.text.split(/(\*\*.*?\*\*)/).map((part, i) => 
                               part.startsWith('**') && part.endsWith('**') 
                               ? <strong key={i} className="text-indigo-400">{part.slice(2, -2)}</strong> 
                               : <span key={i}>{part}</span>
                           )
                       )}
                    </div>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 bg-dark-800 border-t border-dark-700">
            <div className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask for a recommendation..."
                    className="w-full bg-dark-900 border border-dark-600 text-slate-200 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-slate-500"
                />
                <button 
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-primary transition-all"
                >
                    <Send size={18} />
                </button>
            </div>
        </form>
      </div>
    </>
  );
};