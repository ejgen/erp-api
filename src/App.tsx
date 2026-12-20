import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Building2, Users, CreditCard, LogOut, Plus, Shield } from 'lucide-react';

const API_BASE = 'http://localhost:3001/api/admin';

export default function App() {
  const [token, setToken] = useState<string>(localStorage.getItem('admin_token') || '');
  const [email, setEmail] = useState('admin@erp.com');
  const [password, setPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'tenants' | 'billing'>('tenants');

  // Tenants state
  const [tenants, setTenants] = useState<any[]>([]);
  const [loadingTenants, setLoadingTenants] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTenant, setNewTenant] = useState({ name: '', subdomain: '', email: '', password: '', baseCurrency: 'USD', businessType: 'bakery' });
  const [createError, setCreateError] = useState('');

  // Billing state
  const [plans, setPlans] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [selectedTenantForPayment, setSelectedTenantForPayment] = useState<string>('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentDescription, setPaymentDescription] = useState('');
  const [paymentMessage, setPaymentMessage] = useState('');

  useEffect(() => {
    if (token) {
      localStorage.setItem('admin_token', token);
      fetchTenants();
      fetchPlans();
      fetchDashboard();
    } else {
      localStorage.removeItem('admin_token');
    }
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
      setToken(res.data.token);
    } catch (err: any) {
      setLoginError(err.response?.data?.error || 'Login failed');
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('admin_token');
  };

  const fetchTenants = async () => {
    setLoadingTenants(true);
    try {
      const res = await axios.get(`${API_BASE}/tenants`, { headers: { Authorization: `Bearer ${token}` } });
      setTenants(res.data.tenants || []);
    } catch (err) {
      console.error('Failed to fetch tenants', err);
    } finally {
      setLoadingTenants(false);
    }
  };

  const fetchPlans = async () => {
    try {
      const res = await axios.get(`${API_BASE}/billing/plans`, { headers: { Authorization: `Bearer ${token}` } });
      setPlans(res.data.plans || []);
    } catch (err) {
      console.error('Failed to fetch plans', err);
    }
  };

  const fetchDashboard = async () => {
    try {
      const res = await axios.get(`${API_BASE}/billing/dashboard`, { headers: { Authorization: `Bearer ${token}` } });
      setDashboard(res.data);
    } catch (err) {
      console.error('Failed to fetch dashboard', err);
    }
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError('');
    try {
      await axios.post(`${API_BASE}/tenants`, newTenant, { headers: { Authorization: `Bearer ${token}` } });
      setShowCreateModal(false);
      setNewTenant({ name: '', subdomain: '', email: '', password: '', baseCurrency: 'USD', businessType: 'bakery' });
      fetchTenants();
      fetchDashboard();
    } catch (err: any) {
      setCreateError(err.response?.data?.error || 'Failed to create tenant');
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentMessage('');
    try {
      await axios.post(`${API_BASE}/billing/tenants/${selectedTenantForPayment}/payments`, {
        amount: parseFloat(paymentAmount),
        description: paymentDescription
      }, { headers: { Authorization: `Bearer ${token}` } });
      setPaymentMessage('Payment recorded successfully!');
      setPaymentAmount('');
      setPaymentDescription('');
      fetchDashboard();
    } catch (err: any) {
      setPaymentMessage(err.response?.data?.error || 'Failed to record payment');
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 rounded-xl shadow-2xl p-8 border border-slate-700">
          <div className="text-center mb-8">
            <Shield className="w-12 h-12 text-indigo-500 mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-white">SaaS Admin Portal</h1>
            <p className="text-slate-400 text-sm mt-1">Sign in to manage tenants and billing</p>
          </div>
          {loginError && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-4">
              {loginError}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 rounded-lg transition duration-200 text-sm shadow-lg shadow-indigo-600/30"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <Building2 className="w-8 h-8 text-indigo-500" />
          <span className="font-bold text-lg text-white">Bakery ERP Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('tenants')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'tenants' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Tenants</span>
          </button>
          <button
            onClick={() => setActiveTab('billing')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'billing' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span>Billing & Revenue</span>
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-slate-900 border-b border-slate-800 px-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white capitalize">{activeTab} Management</h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-400">{email}</span>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {dashboard && (
            <div className="grid grid-cols-4 gap-6 mb-8">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <p className="text-xs font-medium text-slate-400 uppercase">Total Revenue</p>
                <p className="text-2xl font-bold text-emerald-400 mt-2">${dashboard.totalRevenue}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <p className="text-xs font-medium text-slate-400 uppercase">Total Tenants</p>
                <p className="text-2xl font-bold text-indigo-400 mt-2">{dashboard.totalTenants}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <p className="text-xs font-medium text-slate-400 uppercase">Active Tenants</p>
                <p className="text-2xl font-bold text-blue-400 mt-2">{dashboard.activeTenants}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <p className="text-xs font-medium text-slate-400 uppercase">Pending Payments</p>
                <p className="text-2xl font-bold text-amber-400 mt-2">${dashboard.pendingPayments}</p>
              </div>
            </div>
          )}

          {activeTab === 'tenants' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Registered Tenants</h3>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-2 transition shadow-lg shadow-indigo-600/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Tenant</span>
                </button>
              </div>

              {loadingTenants ? (
                <p className="text-slate-400">Loading tenants...</p>
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-850 text-xs font-semibold text-slate-400 uppercase">
                        <th className="p-4">Name</th>
                        <th className="p-4">Subdomain</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Currency</th>
                        <th className="p-4">Business Type</th>
                        <th className="p-4">Created</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-sm">
                      {tenants.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-6 text-center text-slate-500">No tenants found. Click "Add Tenant" to create one.</td>
                        </tr>
                      ) : (
                        tenants.map((t) => (
                          <tr key={t.id} className="hover:bg-slate-850/50 transition">
                            <td className="p-4 font-medium text-white">{t.name}</td>
                            <td className="p-4 text-slate-400">{t.subdomain}</td>
                            <td className="p-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                t.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              }`}>
                                {t.status}
                              </span>
                            </td>
                            <td className="p-4 text-slate-400">{t.baseCurrency}</td>
                            <td className="p-4 text-slate-400 capitalize">{t.businessType}</td>
                            <td className="p-4 text-slate-500">{new Date(t.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-8">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
                <h3 className="text-lg font-semibold text-white mb-4">Record Cash Payment</h3>
                {paymentMessage && (
                  <div className="bg-indigo-500/10 border border-indigo-500/50 text-indigo-400 p-3 rounded-lg text-sm mb-4">
                    {paymentMessage}
                  </div>
                )}
                <form onSubmit={handleRecordPayment} className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Select Tenant</label>
                    <select
                      value={selectedTenantForPayment}
                      onChange={(e) => setSelectedTenantForPayment(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                      required
                    >
                      <option value="">-- Choose Tenant --</option>
                      {tenants.map(t => (
                        <option key={t.id} value={t.id}>{t.name} ({t.subdomain})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Amount ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="150.00"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Description</label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={paymentDescription}
                        onChange={(e) => setPaymentDescription(e.target.value)}
                        placeholder="Monthly Subscription Payment"
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                      />
                      <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg text-sm font-medium transition shadow-lg shadow-indigo-600/20"
                      >
                        Record
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
                <h3 className="text-lg font-semibold text-white mb-4">Subscription Plans</h3>
                <div className="grid grid-cols-3 gap-6">
                  {plans.length === 0 ? (
                    <p className="text-slate-500 col-span-3">No plans configured in the system.</p>
                  ) : (
                    plans.map(p => (
                      <div key={p.id} className="bg-slate-950 border border-slate-800 rounded-lg p-5">
                        <h4 className="font-bold text-white text-base">{p.name}</h4>
                        <p className="text-xs text-indigo-400 mt-1 uppercase font-mono">{p.code}</p>
                        <span className="inline-block mt-4 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-medium">
                          Active Plan
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Create Tenant Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Create New Tenant</h3>
            {createError && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-4">
                {createError}
              </div>
            )}
            <form onSubmit={handleCreateTenant} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Company / Bakery Name</label>
                <input
                  type="text"
                  value={newTenant.name}
                  onChange={(e) => setNewTenant({ ...newTenant, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Subdomain</label>
                  <input
                    type="text"
                    value={newTenant.subdomain}
                    onChange={(e) => setNewTenant({ ...newTenant, subdomain: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Base Currency</label>
                  <select
                    value={newTenant.baseCurrency}
                    onChange={(e) => setNewTenant({ ...newTenant, baseCurrency: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="LKR">LKR (Rs)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Admin Email</label>
                <input
                  type="email"
                  value={newTenant.email}
                  onChange={(e) => setNewTenant({ ...newTenant, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 uppercase mb-1">Admin Password</label>
                <input
                  type="password"
                  value={newTenant.password}
                  onChange={(e) => setNewTenant({ ...newTenant, password: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition shadow-lg shadow-indigo-600/20"
                >
                  Create Tenant
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
