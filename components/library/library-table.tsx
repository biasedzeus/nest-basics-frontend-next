"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/components/common/utils";

interface LibraryDoc {
  id: string;
  name: string;
  size: string;
  createdDate: string;
  type: "PDF" | "DOCX" | "TXT";
  status: "AI Analyzed" | "Draft" | "Review Required";
}

interface LibraryTableProps {
  docs: LibraryDoc[];
  activeSubTab: "documents" | "shared" | "trash";
  searchValue: string;
  onDeleteDoc: (id: string, e: React.MouseEvent) => void;
}

export function LibraryTable({ docs, activeSubTab, searchValue, onDeleteDoc }: LibraryTableProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDocs = docs.filter((doc) =>
    doc.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="glass-panel rounded-xl overflow-hidden border border-outline-variant/30 w-full overflow-x-auto custom-scrollbar">
      <table className="w-full text-left border-collapse min-w-[640px]">
        <thead>
          <tr className="bg-surface-container/40 border-b border-outline-variant/20">
            <th className="px-5 py-3 text-[10px] font-bold text-on-surface-variant opacity-70 uppercase tracking-wider">Name</th>
            <th className="px-5 py-3 text-[10px] font-bold text-on-surface-variant opacity-70 uppercase tracking-wider">Date Created</th>
            <th className="px-5 py-3 text-[10px] font-bold text-on-surface-variant opacity-70 uppercase tracking-wider">Type</th>
            <th className="px-5 py-3 text-[10px] font-bold text-on-surface-variant opacity-70 uppercase tracking-wider">Status</th>
            <th className="px-5 py-3 text-[10px] font-bold text-on-surface-variant opacity-70 uppercase tracking-wider text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-xs text-on-surface">
          {activeSubTab === "documents" ? (
            filteredDocs.map((doc) => (
              <tr
                key={doc.id}
                onClick={() => router.push("/chat")}
                className="border-b border-outline-variant/15 hover:bg-primary/5 transition-all duration-200 group cursor-pointer"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0",
                        doc.type === "PDF"
                          ? "bg-red-500/10 text-red-400 border-red-500/20"
                          : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                      )}
                    >
                      <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                        {doc.type === "PDF" ? "picture_as_pdf" : "description"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-on-surface group-hover:text-primary transition-colors truncate">
                        {doc.name}
                      </div>
                      <div className="text-[10px] text-on-surface-variant opacity-70 mt-0.5">{doc.size}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-on-surface-variant/80">{doc.createdDate}</td>
                <td className="px-5 py-3">
                  <span className="px-1.5 py-0.5 rounded bg-surface border border-outline text-on-surface-variant text-[9px] font-bold uppercase">
                    {doc.type}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-semibold border flex items-center w-fit gap-1",
                      doc.status === "AI Analyzed"
                        ? "bg-primary/10 text-primary border-primary/20"
                        : doc.status === "Draft"
                        ? "bg-surface-container text-on-surface-variant border-outline-variant/30"
                        : "bg-tertiary-container/30 text-tertiary-container border-tertiary-container/40"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1 h-1 rounded-full",
                        doc.status === "AI Analyzed"
                          ? "bg-primary animate-pulse"
                          : doc.status === "Draft"
                          ? "bg-on-surface-variant"
                          : "bg-tertiary"
                      )}
                    />
                    {doc.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push("/chat");
                      }}
                      className="p-1.5 hover:bg-primary/20 hover:text-primary rounded transition-colors cursor-pointer flex items-center"
                      title="View"
                    >
                      <span className="material-symbols-outlined text-base">visibility</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteDoc(doc.id, e);
                      }}
                      className="p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded transition-colors cursor-pointer flex items-center"
                      title="Delete"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-on-surface-variant bg-surface/20">
                Folder is empty.
              </td>
            </tr>
          )}

          {activeSubTab === "documents" && filteredDocs.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-10 text-center text-on-surface-variant bg-surface/20">
                No documents matching &ldquo;{searchValue}&rdquo;
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Footer */}
      {activeSubTab === "documents" && filteredDocs.length > 0 && (
        <div className="px-5 py-3 bg-surface-container/20 border-t border-outline-variant/20 flex items-center justify-between">
          <span className="text-[11px] text-on-surface-variant/60 font-medium">
            Showing 1 to {filteredDocs.length} of {filteredDocs.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-surface-container disabled:opacity-30 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">chevron_left</span>
            </button>
            <button
              onClick={() => setCurrentPage(1)}
              className={cn(
                "w-7 h-7 rounded text-[11px] font-bold cursor-pointer",
                currentPage === 1 ? "bg-primary text-on-primary shadow-sm" : "hover:bg-surface-container text-on-surface"
              )}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
              disabled={currentPage === 3}
              className="p-1 rounded hover:bg-surface-container disabled:opacity-30 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
