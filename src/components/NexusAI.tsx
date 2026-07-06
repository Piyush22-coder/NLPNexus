import { useState, useRef, useEffect } from 'react';
import { nexusQA } from '../data/nlp';
import { Bot, X, Send, Sparkles } from 'lucide-react';

interface Msg { role: 'user' | 'bot'; text: string }

export function NexusAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: 'I am Nexus AI. Ask me about NLP concepts, or pick a question below.' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const ask = (q: string) => {
    const match = nexusQA.find((qa) => qa.q.toLowerCase() === q.toLowerCase() || qa.q.toLowerCase().includes(q.toLowerCase()));
    const answer = match ? match.a : "I don't have that in my knowledge base yet. Try asking about TF-IDF, Word2Vec, FastText, NLP Pipelines, or Transformers.";
    setMessages((m) => [...m, { role: 'user', text: q }, { role: 'bot', text: answer }]);
    setInput('');
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-yellow brutal-border-thick brutal-shadow flex items-center justify-center hover:-translate-y-1 transition-transform"
        aria-label="Nexus AI"
      >
        {open ? <X size={24} /> : <Bot size={24} />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] sm:w-96 max-h-[70vh] brutal-border-thick brutal-shadow-lg bg-paper dark:bg-ink flex flex-col">
          {/* Header */}
          <div className="bg-ink text-paper dark:bg-paper dark:text-ink p-4 brutal-border border-l-0 border-r-0 border-t-0 flex items-center gap-2">
            <Sparkles size={18} className="text-yellow" />
            <span className="font-display font-bold uppercase">Nexus AI</span>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] brutal-border p-3 text-sm ${
                    m.role === 'user' ? 'bg-blue text-paper' : 'bg-yellow text-ink'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick questions */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1">
              {nexusQA.map((qa) => (
                <button
                  key={qa.q}
                  onClick={() => ask(qa.q)}
                  className="brutal-border px-2 py-1 font-mono text-[10px] uppercase hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors"
                >
                  {qa.q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); if (input.trim()) ask(input.trim()); }}
            className="p-3 brutal-border border-l-0 border-r-0 border-b-0 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about NLP..."
              className="flex-1 bg-transparent brutal-border border-l-0 border-r-0 border-t-0 px-2 py-1.5 font-mono text-sm focus:outline-none focus:bg-yellow/20"
            />
            <button type="submit" className="brutal-border bg-yellow p-2 hover:bg-ink hover:text-paper dark:hover:bg-paper dark:hover:text-ink transition-colors">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
