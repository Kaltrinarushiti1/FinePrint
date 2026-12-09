import React from 'react';

export default function AuditConsole({
  documentName,
  setDocumentName,
  setSelectedFile,
  handleRunFileAudit,
  loading
}) {
  return (
    <section className="lg:col-span-1 bg-[#111827] border border-[#1f2937] rounded-xl p-5 shadow-lg h-fit space-y-4">
      <h2 className="text-sm font-bold text-white tracking-wide uppercase border-b border-[#1f2937] pb-2">
        Audit Control Console
      </h2>

      <form onSubmit={handleRunFileAudit} className="space-y-4">
        <div className="w-full">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1.5">
            Document Identifier
          </label>
          <input
            type="text"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
            className="w-full bg-[#090d16] border border-[#1f2937] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-600 text-white"
            placeholder="e.g. Agreement_1"
          />
        </div>
        <div className="w-full">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1.5">
            Source Contract File
          </label>
          <input
            id="contract-file-field"
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            className="w-full bg-[#090d16] border border-[#1f2937] rounded-lg px-3 py-1.5 text-xs text-[#9ca3af] file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />
        </div>

        {loading && (
          <div className="text-[10px] p-3 bg-blue-950/20 border border-blue-900/40 rounded-lg text-blue-400 font-mono animate-pulse">
            Loading
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-[#1f2937] disabled:text-[#4b5563] text-white font-semibold py-2 rounded-lg text-xs transition-colors shadow-md"
        >
          {loading ? 'Executing Multi-Agent Inference Engine...' : 'Analyze'}
        </button>
      </form>
    </section>
  );
}
