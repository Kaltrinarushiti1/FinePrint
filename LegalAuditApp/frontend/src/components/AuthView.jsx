import React from 'react';

export default function AuthView({ 
  handleAuthSubmit, isRegistering, setIsRegistering, 
  email, setEmail, password, setPassword, errorMsg, successMsg 
}) {
  return (
    <div className="min-h-screen bg-[#090d16] flex items-center justify-center p-4 font-sans text-[#f8fafc]">
      <div className="w-full max-w-sm bg-[#111827] border border-[#1f2937] rounded-xl p-8 shadow-xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">FinePrint AI</h1>
          <p className="text-xs text-[#9ca3af] mt-1">Automated Legal Risk Auditing</p>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1.5">Email Address</label>
            <input 
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#090d16] border border-[#1f2937] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-blue-600 text-[#f8fafc] transition-colors"
              placeholder="name@company.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1.5">Password</label>
            <input 
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#090d16] border border-[#1f2937] rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-blue-600 text-[#f8fafc] transition-colors"
              placeholder="••••••••"
            />
          </div>

          {errorMsg && <div className="p-3 bg-red-950/30 border border-red-900/50 text-red-400 rounded-lg text-xs font-medium">{errorMsg}</div>}
          {successMsg && <div className="p-3 bg-emerald-950/30 border border-emerald-800 text-emerald-400 rounded-lg text-xs font-medium">{successMsg}</div>}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-xs transition-colors shadow-md">
            {isRegistering ? 'Register Account' : 'Sign In to Workspace'}
          </button>
        </form>

        <div className="mt-5 text-center border-t border-[#1f2937] pt-4">
          <button 
            onClick={() => { setIsRegistering(!isRegistering); }}
            className="text-xs text-[#9ca3af] hover:text-blue-400 transition-colors"
          >
            {isRegistering ? 'Already have an account? Sign In' : "Don't have an account? Register here"}
          </button>
        </div>
      </div>
    </div>
  );
}
