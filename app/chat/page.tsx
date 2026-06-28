"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Sidebar } from "@/components/common/sidebar";
import { ChatPanel } from "@/components/chat/chat-panel";
import { PDFViewer } from "@/components/chat/pdf-viewer";
import { cn } from "@/components/common/utils";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  bullets?: string[];
  hasSource?: boolean;
}

export default function ChatEditorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<"chat" | "document">("chat");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "msg1",
      sender: "ai",
      text: "Hello! I've loaded your market analysis document. How can I help you today?",
    },
    {
      id: "msg2",
      sender: "user",
      text: "Can you summarize the main findings from the revenue section on page 4?",
    },
    {
      id: "msg3",
      sender: "ai",
      text: "Based on page 4, the primary revenue drivers for Q3 2024 were:",
      bullets: [
        "Cloud services expansion (up 22% YoY)",
        "Enterprise partnerships in the APAC region",
        "Subscription tier restructuring which increased ARPU by $4.50",
      ],
      hasSource: true,
    },
  ]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
    };

    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let replyText = `I have analyzed the document regarding "${textToSend}". Here is the synthesis:`;
      let bullets: string[] = [];

      const query = textToSend.toLowerCase();
      if (query.includes("summarize") || query.includes("summary")) {
        replyText = "Here is a brief summary of the current document page details:";
        bullets = [
          "Overall growth remains steady at 5.4% quarter-over-quarter.",
          "Operating margin improved by 120 basis points due to consolidation.",
          "R&D investments were prioritized for NLP and document reasoning systems.",
        ];
      } else if (query.includes("error") || query.includes("check")) {
        replyText = "I found 2 potential structural warnings in the document table formats:";
        bullets = [
          "Missing footnote definitions on the Q3 revenue spreadsheet cell D12.",
          "Discrepancy in YoY cloud expansion percentage (22% vs 21.8% in appendix).",
        ];
      } else {
        bullets = [
          "The requested metric falls within expected bounds.",
          "Corresponding source references can be found in Sections 2 and 4.",
          "Further detail is accessible via the cloud database catalog.",
        ];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: replyText,
          bullets,
          hasSource: true,
        },
      ]);
    }, 1500);
  };

  return (
    <div className="bg-background text-on-surface font-sans h-screen flex flex-col overflow-hidden selection:bg-primary/30">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Header: Glacier Navigation */}
      <header className="glass-surface sticky top-0 z-50 flex justify-between items-center px-4 md:px-6 h-14 border-b border-outline-variant/30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40 rounded-lg cursor-pointer flex items-center"
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>
          
          <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-primary-container flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-on-primary text-base">work</span>
            </div>
            <span className="font-bold text-base tracking-tight text-on-surface hover:text-primary transition-colors hidden sm:inline">
              GetHired
            </span>
          </Link>
          <div className="hidden sm:block h-5 w-px bg-outline-variant/30 mx-1" />
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high/50 rounded-full border border-outline-variant/20 max-w-[150px] sm:max-w-xs truncate">
            <span className="material-symbols-outlined text-primary text-xs">description</span>
            <span className="text-[11px] sm:text-xs font-medium text-on-surface-variant truncate">
              Annual_Market_Analysis_2024.pdf
            </span>
          </div>
        </div>

        {/* Panel Switcher for Mobile */}
        <div className="flex lg:hidden bg-surface-container border border-outline-variant/30 rounded-lg p-0.5 my-1">
          <button
            onClick={() => setActivePanel("chat")}
            className={cn(
              "px-3 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-all",
              activePanel === "chat" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant"
            )}
          >
            Chat
          </button>
          <button
            onClick={() => setActivePanel("document")}
            className={cn(
              "px-3 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-all",
              activePanel === "document" ? "bg-primary text-on-primary shadow-sm" : "text-on-surface-variant"
            )}
          >
            Document
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <div className="w-8 h-8 rounded-full ring-1 ring-primary/25 p-0.5 overflow-hidden flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="User Profile"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS09A5WnYlyak-0OMFF-i_a-KfHDg-J9Zd2Yqkg4r8vM7CgOMm9ePt1-s6LzVMSfqr2kW9SHqJOX-Fv4INjtkdW3fKinm_GZ2v3Cj2X5EUK0qfcClHcJRsONXrzTw0jo9UnEj6TvB1__KIcySlSvKPCUCXG1xdol25Yc1XTNgou3pqU7SDNdKBhoMq4xc2IO7Yu5fxMziZ97XYVWafHCxhSwgXK2wEq48R0XnEnKAatKE75_z_r5e4sRqQwO71ThXdHowh-JBgL2G5"
            />
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 flex overflow-hidden ml-0 lg:ml-sidebar-width transition-all duration-300">
        <ChatPanel
          messages={messages}
          isTyping={isTyping}
          onSendMessage={handleSendMessage}
          activePanel={activePanel}
        />
        <PDFViewer activePanel={activePanel} />
      </main>
    </div>
  );
}
