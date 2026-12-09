import React, { useState, useEffect } from 'react';
import AuthView from './components/AuthView';
import AdminDashboard from './components/AdminDashboard';
import AuditHistory from './components/AuditHistory';
import MainWorkspace from './components/MainWorkspace';

export default function App() {
  const [token, setToken] = useState(sessionStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(sessionStorage.getItem('user')) || null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);

  const [documentName, setDocumentName] = useState('');
  const [audits, setAudits] = useState([]);
  const [activeAudit, setActiveAudit] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showRawText, setShowRawText] = useState(false); 
  const [highlightedPhrase, setHighlightedPhrase] = useState(null); 
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (token) {
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('user', JSON.stringify(user));
      fetchAudits();
      fetchAnalytics();
    } else {
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');
      setAudits([]);
      setAnalytics(null);
      setActiveAudit(null);
      setHighlightedPhrase(null);
    }
  }, [token, user]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(''); setSuccessMsg('');
    const endpoint = isRegistering ? 'http://localhost:5000/api/auth/register' : 'http://localhost:5000/api/auth/login';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Authentication failed.');
      if (isRegistering) {
        setSuccessMsg('Registration successful. Please log in.');
        setIsRegistering(false); setPassword('');
      } else {
        setToken(data.token); 
        setUser(data.user);
        setEmail(''); setPassword('');
      }
    } catch (err) { setErrorMsg(err.message); }
  };

  const handleLogOut = () => { setToken(null); setUser(null); setIsAdminView(false); };

  const fetchAudits = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/audits', { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (response.ok) setAudits(data);
    } catch (err) { console.error(err); }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/audits/analytics', { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (response.ok) setAnalytics(data);
    } catch (err) { console.error(err); }
  };

  const handleRunFileAudit = async (e) => {
    e.preventDefault();
    if (!documentName.trim() || !selectedFile) return setErrorMsg('Please provide identity and file.');
    setLoading(true); setErrorMsg('');
    const formData = new FormData();
    formData.append('documentName', documentName.trim());
    formData.append('contractFile', selectedFile);
    try {
      const response = await fetch('http://localhost:5000/api/audit/file', { 
        method: 'POST', 
        headers: { 'Authorization': `Bearer ${token}` }, 
        body: formData 
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Analysis failed.');
      
      setActiveAudit(data); 
      setDocumentName(''); 
      setSelectedFile(null); 
      setHighlightedPhrase(null);
      
      const fileInput = document.getElementById('contract-file-field'); 
      if (fileInput) fileInput.value = '';
      
      fetchAudits(); 
      fetchAnalytics();
      if (isAdminView) fetchAdminUsers(); 
    } catch (err) { 
      setErrorMsg(err.message); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleDeleteAudit = async (id, e) => {
    e.stopPropagation();
    try {
      const response = await fetch(`http://localhost:5000/api/audits/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (response.ok) { if (activeAudit?._id === id) setActiveAudit(null); fetchAudits(); fetchAnalytics(); }
    } catch (err) { console.error(err); }
  };

  const fetchAdminUsers = async () => {
    setAdminLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/admin/users', { headers: { 'Authorization': `Bearer ${token}` } });
      const data = await response.json();
      if (response.ok) setAdminUsers(data);
    } catch (err) { console.error(err); } finally { setAdminLoading(false); }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` } });
      if (response.ok) setAdminUsers(adminUsers.filter(u => u._id !== userId));
    } catch (err) { console.error(err); }
  };

  useEffect(() => { if (isAdminView && token) fetchAdminUsers(); }, [isAdminView]);

  if (!token) {
    return <AuthView handleAuthSubmit={handleAuthSubmit} isRegistering={isRegistering} setIsRegistering={setIsRegistering} email={email} setEmail={setEmail} password={password} setPassword={setPassword} errorMsg={errorMsg} successMsg={successMsg} />;
  }

  return (
    <div className="min-h-screen bg-[#090d16] flex flex-col md:flex-row text-[#f8fafc] font-sans antialiased">
      <aside className="w-full md:w-64 bg-[#111827] border-r border-[#1f2937] flex flex-col justify-between shrink-0 p-5">
        <div className="flex flex-col overflow-hidden h-full">
          <div className="flex items-center justify-between mb-6">
            <span className="text-md font-bold tracking-wider text-white">FinePrint Workspace</span>
            <button onClick={handleLogOut} className="text-[10px] bg-[#1f2937] hover:bg-red-950/40 text-[#9ca3af] hover:text-red-400 px-2 py-1 rounded transition-colors">Exit</button>
          </div>

          {(user?.role === 'admin' || user?.email === 'admin@gmail.com') && (
            <button 
              onClick={() => setIsAdminView(!isAdminView)}
              className={`w-full text-left font-medium py-2 px-3 rounded-lg text-xs transition-all mb-4 flex items-center justify-between shadow-sm ${isAdminView ? 'bg-red-600 text-white' : 'bg-amber-600/10 text-amber-400 border border-amber-500/20'}`}
            >
              <span>{isAdminView ? '← Back to Workspace' : 'Admin Control Panel'}</span>
            </button>
          )}

          <AuditHistory audits={audits} activeAudit={activeAudit} setActiveAudit={setActiveAudit} handleDeleteAudit={handleDeleteAudit} isAdminView={isAdminView} analytics={analytics} />
        </div>
      </aside>

      {isAdminView ? (
        <AdminDashboard adminLoading={adminLoading} adminUsers={adminUsers} fetchAdminUsers={fetchAdminUsers} handleDeleteUser={handleDeleteUser} />
      ) : (
        <MainWorkspace documentName={documentName} setDocumentName={setDocumentName} setSelectedFile={setSelectedFile} handleRunFileAudit={handleRunFileAudit} loading={loading} activeAudit={activeAudit} highlightedPhrase={highlightedPhrase} setHighlightedPhrase={setHighlightedPhrase} />
      )}
    </div>
  );
}
