import React from 'react';

export default function DocumentInspector({ activeAudit, highlightedPhrase, setHighlightedPhrase }) {
  if (!highlightedPhrase || !activeAudit) return null;

  return (
    <div className="bg-[#111827] border border-blue-500/50 rounded-xl p-5 shadow-xl space-y-3 transition-all duration-200">
      <div className="flex items-center justify-between border-b border-[#1f2937] pb-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Document Source Cross-Examiner</h4>
        </div>
        <button 
          onClick={() => setHighlightedPhrase(null)}
          className="text-[10px] bg-[#1f2937] hover:bg-[#2d3748] px-2 py-0.5 rounded text-[#9ca3af] transition-colors"
        >
          Dismiss View ✕
        </button>
      </div>
      
      <div className="text-xs leading-relaxed max-h-48 overflow-y-auto font-mono bg-[#090d16] border border-[#1f2937] p-3 rounded-lg text-[#9ca3af] whitespace-pre-wrap">
        {(() => {
          const documentRawContent = activeAudit.rawText || "";
          if (!highlightedPhrase) return documentRawContent;

          const cleanAIWords = highlightedPhrase
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .split(/\s+/)
            .filter(w => w.length > 2);

          if (cleanAIWords.length === 0) return documentRawContent;

          const contractSentences = documentRawContent.split(/(?<=\.)\s+/);
          let bestSentenceIndex = -1;
          let maxMatches = 0;

          contractSentences.forEach((sentence, idx) => {
            const lowerSentence = sentence.toLowerCase();
            let matchCount = 0;
            
            cleanAIWords.forEach(word => {
              if (lowerSentence.includes(word)) {
                matchCount++;
              }
            });

            if (matchCount > maxMatches) {
              maxMatches = matchCount;
              bestSentenceIndex = idx;
            }
          });

          return contractSentences.map((sentence, idx) => {
            if (idx === bestSentenceIndex && maxMatches > 0) {
              return (
                <mark key={idx} className="bg-red-950/60 text-red-500 border border-red-800/40 px-1 py-0.5 font-bold rounded">
                  {sentence}{" "}
                </mark>
              );
            }
            return sentence + " ";
          });
        })()}
      </div>
    </div>
  );
}
