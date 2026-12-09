import React from 'react';

export default function AdminDashboard({ adminLoading, adminUsers, fetchAdminUsers, handleDeleteUser }) {
  return (
    <div className="flex-1 p-6 md:p-10 overflow-y-auto bg-[#090d16]">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#1f2937] pb-5 mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">System Administrator Registry</h2>
          <p className="text-xs text-[#9ca3af] mt-1">Cross-platform user account controls and live document audit metrics.</p>
        </div>
        <button 
          onClick={fetchAdminUsers}
          className="mt-4 md:mt-0 bg-[#111827] border border-[#1f2937] hover:border-gray-500 text-[#f8fafc] text-xs font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Refresh Registry Data
        </button>
      </div>

      {adminLoading ? (
        <div className="text-center py-20 text-xs text-[#9ca3af] tracking-widest animate-pulse">
          Syncing system infrastructure registries...
        </div>
      ) : (
        <div className="bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1f2937] bg-[#090d16]/60">
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">User Identity</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">Registration Date</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">Audit Usage</th>
                  <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af] text-right">System Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1f2937]">
                {adminUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-xs text-[#9ca3af]">No active user accounts found inside database clusters.</td>
                  </tr>
                ) : (
                  adminUsers.map((account) => (
                    <tr key={account._id} className="hover:bg-[#1f2937]/40 transition-colors">
                      <td className="p-4">
                        <div className="text-sm font-medium text-white">{account.email}</div>
                        <div className="text-[10px] text-[#6b7280] mt-0.5 font-mono">UUID: {account._id}</div>
                      </td>
                      <td className="p-4 text-xs text-[#d1d5db]">
                        {account.createdAt ? new Date(account.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="p-4">
                        <span className="text-xs font-semibold text-blue-400 bg-blue-950/40 px-2 py-0.5 rounded border border-blue-900/40">
                          {account.totalFilesUploaded || 0} Files Audited
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {account.role === 'admin' ? (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-950/40 px-2 py-1 rounded border border-amber-900/40 uppercase tracking-wider">Master Admin</span>
                        ) : (
                          <button
                            onClick={() => handleDeleteUser(account._id)}
                            className="bg-red-950/20 border border-red-900/40 hover:bg-red-600 hover:text-white hover:border-red-600 text-red-400 text-[11px] font-medium py-1 px-3 rounded-md transition-all"
                          >
                            Terminate Account
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
