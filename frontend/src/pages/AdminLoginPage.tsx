import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Loader2, Shield } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const AdminLoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(username, password);
      toast.success('Welcome back, Admin!');
      navigate('/admin/dashboard');
    } catch {
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="card w-full max-w-md p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
              Portal Access
            </h1>
            <p className="text-sm text-[var(--on-surface-variant)] mt-2">Enter your administrative credentials to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[var(--on-surface)] mb-2">Username</label>
              <input className="input-field" placeholder="admin.secure" value={username} onChange={e => setUsername(e.target.value)} required autoComplete="username" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[var(--on-surface)] mb-2">Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="w-4 h-4 rounded accent-[var(--primary)]" />
                <span className="text-sm text-[var(--on-surface-variant)]">Remember device</span>
              </label>
              <button type="button" className="text-sm text-[var(--primary)] font-semibold hover:underline">Reset credentials</button>
            </div>

            <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center py-4 text-base gap-2">
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
              {isLoading ? 'Logging in…' : 'Login'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[var(--surface-low)] text-center">
            <p className="text-xs text-[var(--on-surface-variant)]">Authorized access only. All interactions are encrypted and monitored for security compliance.</p>
            <div className="flex items-center justify-center gap-2 mt-3 text-[var(--primary)]">
              <Shield size={13} />
              <span className="text-xs font-bold uppercase tracking-widest">AES-256 Protocol</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminLoginPage;
