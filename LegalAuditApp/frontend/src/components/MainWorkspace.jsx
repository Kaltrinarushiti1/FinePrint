import React from 'react';
import AuditConsole from './AuditConsole';
import DocumentInspector from './DocumentInspector';
import RiskAgentsGrid from './RiskAgentsGrid';
import RiskBarChart from './RiskBarChart';

export default function MainWorkspace({ 
  documentName, setDocumentName, setSelectedFile, handleRunFileAudit, loading,
  activeAudit, highlightedPhrase, setHighlightedPhrase 
}) {
  return (
    <main className="flex-1 p-6 overflow-y-auto max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
      <AuditConsole 
        documentName={documentName}
        setDocumentName={setDocumentName}
        setSelectedFile={setSelectedFile}
        handleRunFileAudit={handleRunFileAudit}
        loading={loading}
      />

      <section className="lg:col-span-2 space-y-4">
        {activeAudit ? (
          <div className="space-y-4">
            {/* Clean Minimalist Header: File Name + Full-Width Bar */}
            <div className="bg-[#111827] border border-[#1f2937] rounded-xl p-5 space-y-3 shadow-md">
              <h2 className="text-base font-bold text-white">{activeAudit.documentName}</h2>
              <RiskBarChart activeAudit={activeAudit} />
            </div>

            <DocumentInspector 
              activeAudit={activeAudit}
              highlightedPhrase={highlightedPhrase}
              setHighlightedPhrase={setHighlightedPhrase}
            />

            <RiskAgentsGrid 
              activeAudit={activeAudit}
              setHighlightedPhrase={setHighlightedPhrase}
            />
          </div>
        ) : (
          <div className="h-64 border border-dashed border-[#1f2937] rounded-xl flex flex-col items-center justify-center text-center p-6 bg-[#111827]/40 shadow-inner">
            <div className="text-2xl text-[#4b5563] mb-2"></div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9ca3af]">Awaiting Execution Pipeline</h3>
            <p className="text-[11px] text-[#4b5563] mt-1 max-w-xs">Select a contract or create a brand-new run identifier to launch the multi-agent privacy-sanitized risk audit boardroom engine.</p>
          </div>
        )}
      </section>
    </main>
  );
}
