"use client";

import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/common/header";
import { Sidebar } from "@/components/common/sidebar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LibraryTable } from "@/components/library/library-table";
import { ActivityPanel } from "@/components/library/activity-panel";

interface LibraryDoc {
  id: string;
  name: string;
  size: string;
  createdDate: string;
  type: "PDF" | "DOCX" | "TXT";
  status: "AI Analyzed" | "Draft" | "Review Required";
}

export default function DocumentLibraryPage() {
  const [searchValue, setSearchValue] = useState("");
  const [activeSubTab, setActiveSubTab] = useState<"documents" | "shared" | "trash">("documents");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [docs, setDocs] = useState<LibraryDoc[]>([
    {
      id: "lib1",
      name: "Q3 Research Synthesis.pdf",
      size: "1.4 MB",
      createdDate: "Oct 24, 2023",
      type: "PDF",
      status: "AI Analyzed",
    },
    {
      id: "lib2",
      name: "Product Roadmap 2024.docx",
      size: "856 KB",
      createdDate: "Oct 22, 2023",
      type: "DOCX",
      status: "Draft",
    },
    {
      id: "lib3",
      name: "Annual Competitive Audit.pdf",
      size: "4.2 MB",
      createdDate: "Oct 19, 2023",
      type: "PDF",
      status: "AI Analyzed",
    },
    {
      id: "lib4",
      name: "Technical Spec - GetHired V2.docx",
      size: "210 KB",
      createdDate: "Oct 15, 2023",
      type: "DOCX",
      status: "Review Required",
    },
  ]);

  const handleDeleteDoc = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocs((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-surface-container-lowest text-on-surface">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="ml-0 lg:ml-sidebar-width flex-1 flex flex-col min-h-screen relative overflow-hidden xl:pr-panel-width transition-all duration-300">
        <Header onMenuClick={() => setSidebarOpen(true)} searchValue={searchValue} onSearchChange={setSearchValue} />

        {/* Page Content & Filter Bar */}
        <div className="p-4 md:p-6 lg:p-8 max-w-max-content-width w-full mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-on-surface tracking-tight mb-1">Document Library</h2>
              <p className="text-on-surface-variant opacity-85 text-xs">
                Manage and access your intelligent workspace documents.
              </p>
            </div>
            
            <div className="flex items-center gap-2.5">
              <div className="flex bg-surface-container p-0.5 rounded-lg border border-outline-variant/30">
                <button className="p-1 bg-primary/20 text-primary rounded shadow-sm border border-primary/25 cursor-pointer flex items-center justify-center">
                  <span className="material-symbols-outlined text-base">list</span>
                </button>
                <button className="p-1 hover:bg-surface-container-high transition-colors text-on-surface-variant rounded cursor-pointer flex items-center justify-center">
                  <span className="material-symbols-outlined text-base">grid_view</span>
                </button>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 border border-outline rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-base">filter_list</span>
                Filter
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <Tabs
            value={activeSubTab}
            onValueChange={(val) => setActiveSubTab(val as "documents" | "shared" | "trash")}
            className="mb-4"
          >
            <TabsList className="bg-surface-container/50 border border-outline-variant/30 p-0.5 rounded-lg flex w-fit">
              <TabsTrigger
                value="documents"
                className="px-4 py-1.5 text-xs font-bold rounded-md data-[state=active]:bg-primary data-[state=active]:text-on-primary text-on-surface-variant transition-all cursor-pointer"
              >
                Documents
              </TabsTrigger>
              <TabsTrigger
                value="shared"
                className="px-4 py-1.5 text-xs font-bold rounded-md data-[state=active]:bg-primary data-[state=active]:text-on-primary text-on-surface-variant transition-all cursor-pointer"
              >
                Shared
              </TabsTrigger>
              <TabsTrigger
                value="trash"
                className="px-4 py-1.5 text-xs font-bold rounded-md data-[state=active]:bg-primary data-[state=active]:text-on-primary text-on-surface-variant transition-all cursor-pointer"
              >
                Trash
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <LibraryTable
            docs={docs}
            activeSubTab={activeSubTab}
            searchValue={searchValue}
            onDeleteDoc={handleDeleteDoc}
          />
        </div>
      </main>

      <ActivityPanel onUpgradeClick={() => setUpgradeOpen(true)} />

      {/* Floating Action Button */}
      <Link href="/dashboard-v2">
        <button className="fixed bottom-4 right-4 xl:right-[calc(var(--panel-width)+16px)] w-12 h-12 bg-primary text-on-primary rounded-xl shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 z-50 group cursor-pointer">
          <span className="material-symbols-outlined text-xl">add</span>
        </button>
      </Link>

      {/* Upgrade Storage Success Modal using Shadcn Dialog */}
      <Dialog open={upgradeOpen} onOpenChange={setUpgradeOpen}>
        <DialogContent className="bg-surface border border-outline max-w-sm p-5 rounded-lg shadow-2xl text-on-surface text-center">
          <DialogHeader>
            <DialogTitle className="hidden">Upgrade Success</DialogTitle>
          </DialogHeader>
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto mb-3 animate-bounce">
            <span className="material-symbols-outlined text-[24px]">workspace_premium</span>
          </div>
          <h2 className="text-base font-bold mb-1.5">Upgrade Initiated</h2>
          <p className="text-on-surface-variant text-xs mb-5 leading-relaxed">
            Congratulations! GetHired is configuring your 100 GB encrypted storage vault. Enjoy unlimited document synthesis.
          </p>
          <button
            onClick={() => setUpgradeOpen(false)}
            className="bg-primary text-on-primary px-5 py-2 rounded-lg text-xs font-semibold w-full cursor-pointer hover:brightness-110 active:scale-95 transition-all"
          >
            Continue analyzing
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
