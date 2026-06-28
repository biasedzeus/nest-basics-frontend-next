"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/common/header";
import { Sidebar } from "@/components/common/sidebar";
import { Welcome } from "@/components/dashboard/welcome";
import { DropZone } from "@/components/dashboard/dropzone";
import { DocGrid } from "@/components/dashboard/doc-grid";
import { IntelPanel } from "@/components/dashboard/intel-panel";

interface DocumentItem {
  id: string;
  name: string;
  type: "PDF" | "DOCX" | "TXT";
  updatedAt: string;
  status: "Analyzed" | "Processing" | "Live";
  bgUrl?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [isRightExpanded, setIsRightExpanded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [documents, setDocuments] = useState<DocumentItem[]>([
    {
      id: "doc1",
      name: "Q3 Financial Analysis.pdf",
      type: "PDF",
      updatedAt: "Updated 2 hours ago",
      status: "Analyzed",
    },
    {
      id: "doc2",
      name: "Technical Spec v2.1.docx",
      type: "DOCX",
      updatedAt: "Uploading...",
      status: "Live",
    },
    {
      id: "doc3",
      name: "Researcher Interview Notes.txt",
      type: "TXT",
      updatedAt: "Modified yesterday",
      status: "Analyzed",
      bgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBackbPcEo5TiuoSwhRk-glp5XAQcP03lcx9d4tFfGcW0Sauq8pxpxo1v9asJmrvxij7wXwIi5g3wots1UrZObKDrCdAuijPtRSKardtSt8IXBhWsUtlgh4S3epjI55zJnoD2ylFOR24-bTeZ5EjZTAb7Ndwv3ZOtfGmt69G2lL7nehR0rvUp6-JRZfTMMid8ugZVo_WIS_1dTPdqjlx9rGytB4BbXQd-eIZxbFl6Ii06O58tzdKYDBBXhou2Ao93oJPXM9SaGAP_N1",
    },
  ]);

  const handleIngest = () => {
    // Add mock document after simulation finishes
    setTimeout(() => {
      const newDoc: DocumentItem = {
        id: `new-${Date.now()}`,
        name: `Ingested_Doc_${Date.now().toString().slice(-4)}.pdf`,
        type: "PDF",
        updatedAt: "Just now",
        status: "Analyzed",
      };
      setDocuments((prev) => [newDoc, ...prev]);
    }, 2500);
  };

  const filteredDocs = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-surface-container-lowest text-on-surface">
      {/* Sidebar Component */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Canvas */}
      <main className="ml-0 lg:ml-sidebar-width flex-1 flex flex-col h-screen overflow-y-auto pr-10 sm:pr-14 transition-all duration-300">
        {/* Header Component */}
        <Header onMenuClick={() => setSidebarOpen(true)} searchValue={searchValue} onSearchChange={setSearchValue} />

        {/* Scrollable Area */}
        <div className="p-4 md:p-6 lg:p-8 max-w-max-content-width mx-auto w-full">
          <Welcome name="Bhanu" />
          <DropZone onIngest={handleIngest} />

          {/* Recent Documents Section */}
          <section className="pb-8">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="font-semibold text-base text-on-surface">Recent Documents</h3>
                <p className="text-[11px] text-on-surface-variant opacity-75">
                  Your latest analyzed intelligence
                </p>
              </div>
              <Link href="/library">
                <button className="text-primary text-xs font-semibold hover:underline underline-offset-4 cursor-pointer">
                  View History
                </button>
              </Link>
            </div>

            <DocGrid documents={filteredDocs} onDocClick={() => router.push("/chat")} />

            {filteredDocs.length === 0 && (
              <div className="py-12 text-center text-xs text-on-surface-variant bg-surface/25 border border-dashed border-outline-variant rounded-xl">
                 No documents found matching &ldquo;{searchValue}&rdquo;
              </div>
            )}
          </section>
        </div>

        {/* Floating Assistant Trigger */}
        <Link href="/chat">
          <button className="fixed bottom-4 right-14 w-12 h-12 bg-primary text-on-primary rounded-xl shadow-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer group overflow-hidden z-30">
            <span className="material-symbols-outlined text-[24px] group-hover:rotate-[15deg] transition-transform duration-300">
              smart_toy
            </span>
          </button>
        </Link>
      </main>

      {/* Contextual Intelligence Sidebar */}
      <IntelPanel isExpanded={isRightExpanded} onToggle={setIsRightExpanded} />
    </div>
  );
}
