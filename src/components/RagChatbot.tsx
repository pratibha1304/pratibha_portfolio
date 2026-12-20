"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  isCitation?: boolean;
}

const PRESETS = [
  "Summarize Pratibha's background.",
  "Tell me about the Google WE Scholarship.",
  "What is the accuracy of the EEG Seizure paper?",
  "How can I contact her?"
];

const BOT_KNOWLEDGE: Record<string, { answer: string; citation: string }> = {
  background: {
    answer: "Pratibha Soni is an AI/ML researcher and Software Engineering Intern at Thiruvaikavur Software Solutions. She holds a B.Tech from BIT Mesra with a CGPA of 8.64. She was selected among 200 scholars from 30,000+ applicants for the Google TalentSprint WE Scholarship and has accepted research on edge-deployable EEG seizure detection (ICICV 2026).",
    citation: "Source: academics_resume.pdf"
  },
  scholarship: {
    answer: "She was awarded the prestigious Google TalentSprint Women Engineers (WE) Scholarship, selected among 200 scholars from 30,000+ applicants nationwide. The program focuses on advanced data structures, algorithms, and system design.",
    citation: "Source: achievements_milestones.db"
  },
  eeg: {
    answer: "Her research paper, 'EEG Seizure Detection Research', achieved an outstanding classification accuracy between 99.67% and 100% using Variational Mode Decomposition (VMD) deployed on a Raspberry Pi 4. It was accepted at ICICV 2026.",
    citation: "Source: publications_eeg_seizure_2026.pdf"
  },
  contact: {
    answer: "You can reach out to Pratibha Soni via email at pratibhasoni757@gmail.com, find her on GitHub at github.com/pratibha1304, or connect via LinkedIn.",
    citation: "Source: candidate_meta_data.sys"
  },
  default: {
    answer: "Question parsed, but search similarity fell below threshold. Try asking about 'background', 'Google scholarship', 'EEG paper', or 'contact'.",
    citation: "Source: RAG_fallbacks.sys"
  }
};

export default function RagChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Pratibha-RAG Shell loaded. Index contains B.Tech transcripts, Google WE certificate details, published papers, and research documents. Ask me anything about her candidacy.",
      timestamp: "00:00:01"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const getResponse = (query: string): { answer: string; citation: string } => {
    const q = query.toLowerCase();
    if (q.includes("background") || q.includes("who is") || q.includes("summarize")) {
      return BOT_KNOWLEDGE.background;
    }
    if (q.includes("google") || q.includes("scholar") || q.includes("scholarship") || q.includes("we")) {
      return BOT_KNOWLEDGE.scholarship;
    }
    if (q.includes("eeg") || q.includes("seizure") || q.includes("accuracy") || q.includes("research")) {
      return BOT_KNOWLEDGE.eeg;
    }
    if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire")) {
      return BOT_KNOWLEDGE.contact;
    }
    return BOT_KNOWLEDGE.default;
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text, timestamp: time }]);
    setInputValue("");
    setIsTyping(true);

    // Simulate RAG engine latency
    setTimeout(() => {
      const match = getResponse(text);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: match.answer, timestamp: time },
        { sender: "bot", text: match.citation, timestamp: time, isCitation: true }
      ]);
      setIsTyping(false);
    }, 900);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <section id="rag-bot" className="py-24 px-6 max-w-4xl mx-auto z-10 relative">
      {/* Title */}
      <div className="mb-12 border-b border-paper-warm/25 pb-4">
        <h2 className="text-3xl md:text-5xl font-bold font-sans tracking-tight">
          Ask My <span className="font-caveat text-rust text-4xl md:text-5xl inline-block -rotate-1">RAG Bot</span>
        </h2>
        <p className="text-xs text-glow-teal font-mono mt-1">
          [local_agentic_interface: queries the portfolio vector database in real-time]
        </p>
      </div>

      <div className="bg-near-black border-2 border-rust rounded-lg overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
        {/* Header bar */}
        <div className="bg-neutral-900 border-b border-rust/35 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rust inline-block" />
            <span className="font-mono text-xs text-paper-warm/65">query_engine_terminal.sh</span>
          </div>
          <span className="font-mono text-[9px] text-glow-teal blink">CONNECTED // RAG_ONLINE</span>
        </div>

        {/* Preset Query Chips */}
        <div className="p-4 bg-neutral-900/60 border-b border-rust/15 flex flex-wrap gap-2">
          {PRESETS.map((preset, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(preset)}
              disabled={isTyping}
              className="text-[10px] md:text-xs font-mono border border-rust/40 text-paper-warm/80 hover:text-glow-teal hover:border-glow-teal/40 px-3 py-1 rounded bg-near-black/50 transition-all active:scale-95 disabled:opacity-50"
            >
              &gt; {preset}
            </button>
          ))}
        </div>

        {/* Chat Window */}
        <div 
          ref={scrollRef}
          className="p-6 h-80 overflow-y-auto font-mono text-xs md:text-sm text-paper-warm/95 flex flex-col space-y-4"
        >
          {messages.map((msg, i) => {
            const isUser = msg.sender === "user";
            
            if (msg.isCitation) {
              return (
                <div key={i} className="text-[10px] text-rust/70 ml-2 border-l border-rust/30 pl-2 -mt-2 italic">
                  {msg.text}
                </div>
              );
            }

            return (
              <div 
                key={i} 
                className={`flex flex-col space-y-1 ${isUser ? "items-end" : "items-start"}`}
              >
                <div className="flex items-center space-x-2 text-[10px] text-paper-warm/40">
                  <span>{isUser ? "[USER]" : "[RAG_BOT]"}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div 
                  className={`px-3 py-2 rounded-lg max-w-[85%] border leading-relaxed ${
                    isUser 
                      ? "bg-rust/10 border-rust text-paper-warm" 
                      : "bg-glow-teal/5 border-glow-teal/30 text-glow-teal"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex flex-col space-y-1 items-start">
              <span className="text-[10px] text-paper-warm/40">[RAG_BOT] indexing...</span>
              <div className="flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-glow-teal/5 border border-glow-teal/30 text-glow-teal">
                <span className="animate-bounce">.</span>
                <span className="animate-bounce delay-100">.</span>
                <span className="animate-bounce delay-200">.</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="border-t border-rust/35 p-3 flex bg-neutral-900"
        >
          <span className="font-mono text-xs md:text-sm text-rust flex items-center px-2 select-none">
            $ ask_bot &gt;
          </span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isTyping}
            placeholder="ask about education, accomplishments, papers..."
            className="flex-1 bg-transparent outline-none font-mono text-xs md:text-sm text-glow-teal placeholder-paper-warm/25 px-2"
            id="rag_input"
          />
          <button
            type="submit"
            disabled={isTyping || !inputValue.trim()}
            className="font-mono text-xs text-glow-teal border border-glow-teal/40 hover:bg-glow-teal/15 px-4 py-1.5 rounded transition-all disabled:opacity-40"
          >
            [query]
          </button>
        </form>
      </div>
    </section>
  );
}
