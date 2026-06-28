"use client";

import { useState } from "react";
import { cn } from "@/components/common/utils";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  bullets?: string[];
  hasSource?: boolean;
}

interface ChatPanelProps {
  messages: Message[];
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  activePanel: "chat" | "document";
}

export function ChatPanel({ messages, isTyping, onSendMessage, activePanel }: ChatPanelProps) {
  const [inputVal, setInputVal] = useState("");

  const handleSend = () => {
    if (!inputVal.trim()) return;
    onSendMessage(inputVal);
    setInputVal("");
  };

  return (
    <section
      className={cn(
        "w-full lg:w-[360px] xl:w-[400px] flex flex-col glass-panel border-r border-outline-variant/15 z-10 transition-all duration-300 h-full",
        activePanel === "chat" ? "flex" : "hidden lg:flex"
      )}
    >
      <div className="p-4 border-b border-outline-variant/15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary ai-indicator text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          <h2 className="text-sm font-bold text-on-surface tracking-tight">AI Workspace</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] uppercase tracking-widest text-primary/60 font-bold">Encrypted</span>
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
        </div>
      </div>

      {/* Chat Messages scroll area - using flex-col-reverse for automatic bottom scroll alignment */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col-reverse custom-scrollbar">
        {isTyping && (
          <div className="flex gap-3 justify-start self-start">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 animate-pulse">
              <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                smart_toy
              </span>
            </div>
            <div className="bg-surface-container-high/60 backdrop-blur-sm p-3 rounded-xl rounded-tl-none border-outline-variant/20 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/65 animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        {messages.slice().reverse().map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3 w-full",
              msg.sender === "user" ? "justify-end" : "justify-start"
            )}
          >
            {msg.sender === "ai" && (
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                  smart_toy
                </span>
              </div>
            )}
            <div
              className={cn(
                "p-3 rounded-xl max-w-[85%] border shadow-sm text-xs leading-relaxed",
                msg.sender === "user"
                  ? "bg-primary text-on-primary rounded-tr-none border-primary/45"
                  : "bg-surface-container-high/60 backdrop-blur-sm rounded-tl-none border-outline-variant/20 text-on-surface"
              )}
            >
              <p>{msg.text}</p>
              
              {msg.bullets && (
                <ul className="list-disc ml-4 mt-2 space-y-1 text-on-surface-variant text-[11px]">
                  {msg.bullets.map((b, i) => (
                    <li key={i}>
                      <span className="text-primary/95 font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {msg.hasSource && (
                <div className="mt-3 pt-2 border-t border-outline-variant/10">
                  <button className="text-primary text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 hover:text-on-surface transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-sm">link</span> View Source
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-surface-container-low/30 border-t border-outline-variant/15">
        <div className="flex gap-1.5 mb-3 overflow-x-auto custom-scrollbar pb-1.5">
          {["Summarize this", "Check for errors", "Explain chart"].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => onSendMessage(suggestion)}
              className="whitespace-nowrap px-3 py-1 rounded-full border border-outline bg-surface-container-high/40 text-on-surface-variant text-[10px] font-medium hover:border-primary/50 hover:text-primary transition-all cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <div className="relative bg-surface-container-highest/50 border border-outline-variant/30 rounded-xl p-1.5 focus-within:border-primary/50 transition-all">
          <textarea
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="w-full bg-transparent border-none rounded-lg p-2 pr-12 focus:outline-none focus:ring-0 resize-none text-xs placeholder:text-on-surface-variant/40 text-on-surface min-h-[70px] custom-scrollbar"
            placeholder="Type your message..."
          />
          <button
            onClick={handleSend}
            className="absolute bottom-3 right-3 w-8 h-8 bg-primary text-on-primary rounded-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">arrow_upward</span>
          </button>
        </div>
      </div>
    </section>
  );
}
