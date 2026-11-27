import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Award, 
  Building2, 
  Calendar, 
  IndianRupee, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  LogOut, 
  Lock, 
  User, 
  Briefcase, 
  TrendingUp, 
  ArrowLeft 
} from 'lucide-react';

const INITIAL_TENDERS = [
  {
    id: 'TEN-2026-001',
    title: '11kV Feeder Bifurcation & Pole Line Augmentation',
    authority: 'PVVNL (EDC Loni Division)',
    refNo: 'PVVNL/LONI/2026/W-104',
    value: 1480000,
    emd: 29600,
    deadline: '2026-12-15',
    status: 'Bid Submitted',
    progress: 60,
    category: 'High Tension (HT)',
    notes: 'Technical bid submitted on etender.up.nic.in. Awaiting financial bid opening.',
  },
  {
    id: 'TEN-2026-002',
    title: '33/11kV Substation Earthing & 250kVA Transformer Overhaul',
    authority: 'UPPCL (Ghaziabad Zone-II)',
    refNo: 'UPPCL/GZB/ET-449',
    value: 2250000,
    emd: 45000,
    deadline: '2026-11-20',
    status: 'Won / Awarded',
    progress: 100,
    category: 'Substation',
    notes: 'Work order received. Letter of Intent (LOI) accepted. Mobilization underway.',
  },
  {
    id: 'TEN-2026-003',
    title: 'HT Cable Laying & Main Distribution Panel Setup',
    authority: 'GeM Portal (Industrial Area Ghaziabad)',
    refNo: 'GEM/2026/B/891204',
    value: 820000,
    emd: 0,
    deadline: '2026-12-28',
    status: 'Open / Preparing',
    progress: 25,
    category: 'Industrial',
    notes: 'EMD exempt under Udyam MSME NIC 43211. BOQ evaluation in progress.',
  },
  {
    id: 'TEN-2026-004',
    title: 'Commercial Complex Street Light Automation & Wiring',
    authority: 'UP PWD / Municipal Loni',
    refNo: 'PWD-LONI-EL-2026-19',
    value: 650000,
    emd: 13000,
    deadline: '2026-10-14',
    status: 'Completed',
    progress: 100,
    category: 'Distribution',
    notes: 'Execution complete. Final testing report approved and settlement credited.',
  },
];

const INITIAL_INVOICES = [
  {
    id: 'INV-2026-089',
    client: 'Modern Polyplast Pvt Ltd',
    work: '250 kVA Transformer Installation & Testing',
    amount: 145000,
    date: '2026-11-18',
    status: 'Paid',
    paymentMode: 'NEFT / Bank',
  },
  {
    id: 'INV-2026-090',
    client: 'Shanti Steel Rolling Mills',
    work: 'HT Circuit Breaker & Metering Cubicle Servicing',
    amount: 85000,
    date: '2026-11-22',
    status: 'Paid',
    paymentMode: 'RTGS',
  },
  {
    id: 'INV-2026-091',
    client: 'Galaxy Heights RWA, Loni',
    work: 'Dual DG Sync Panel Wiring & Chemical Earthing Pit (4 Nos)',
    amount: 62000,
    date: '2026-11-25',
    status: 'Pending',
    paymentMode: 'Cheque',
  },
];

export default function AdminPortal({ onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('tenders'); // 'tenders' | 'compliance' | 'invoices'
  const [tenders, setTenders] = useState(INITIAL_TENDERS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // New Tender Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTender, setNewTender] = useState({
    title: '',
    authority: 'PVVNL (EDC Loni Division)',
    refNo: '',
    value: '',
    emd: '',
    deadline: '',
    status: 'Open / Preparing',
    category: 'High Tension (HT)',
    notes: '',
  });

  // Check session storage
  useEffect(() => {
    const saved = sessionStorage.getItem('va_admin_auth');
    if (saved === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Default PIN: 1264 (matches License GD00001264) or 'admin'
    if (pin === '1264' || pin.toLowerCase() === 'admin' || pin === '2026') {
      setIsAuthenticated(true);
      sessionStorage.setItem('va_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid PIN. Use default: 1264');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('va_admin_auth');
  };

  const handleCreateTender = (e) => {
    e.preventDefault();
    if (!newTender.title || !newTender.refNo) return;

    const tenderObj = {
      id: `TEN-2026-00${tenders.length + 1}`,
      title: newTender.title,
      authority: newTender.authority,
      refNo: newTender.refNo,
      value: Number(newTender.value) || 0,
      emd: Number(newTender.emd) || 0,
      deadline: newTender.deadline || new Date().toISOString().split('T')[0],
      status: newTender.status,
      progress: newTender.status === 'Won / Awarded' ? 100 : newTender.status === 'Bid Submitted' ? 60 : 25,
      category: newTender.category,
      notes: newTender.notes || 'Logged via Admin Portal.',
    };

    setTenders([tenderObj, ...tenders]);
    setShowAddModal(false);
    setNewTender({
      title: '',
      authority: 'PVVNL (EDC Loni Division)',
      refNo: '',
      value: '',
      emd: '',
      deadline: '',
      status: 'Open / Preparing',
      category: 'High Tension (HT)',
      notes: '',
    });
  };

  const filteredTenders = tenders.filter((t) => {
    const matchesFilter = filterStatus === 'ALL' || t.status === filterStatus;
    const matchesSearch = 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.authority.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.refNo.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPortfolioValue = tenders.reduce((acc, t) => acc + t.value, 0);
  const activeBidsCount = tenders.filter((t) => t.status === 'Bid Submitted' || t.status === 'Open / Preparing').length;
  const wonTendersValue = tenders.filter((t) => t.status === 'Won / Awarded' || t.status === 'Completed').reduce((acc, t) => acc + t.value, 0);

  // ----------------------------------------------------
  // LOGIN SCREEN
  // ----------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 font-sans">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border-t-4 border-[#990000] shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#003366] text-white p-6 text-center">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-[#FF9933]" />
            </div>
            <h2 className="text-xl font-extrabold uppercase tracking-wide">
              Versha Associates
            </h2>
            <p className="text-xs text-blue-200 mt-1 uppercase font-semibold">
              Tender & Internal Administration Portal
            </p>
            <div className="mt-2 text-[11px] bg-black/30 py-1 px-3 rounded inline-block text-gray-300">
              License: GD00001264 | GSTIN: 09AFFPC7695R1ZI
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">
                Authorized Personnel
              </label>
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 text-sm font-semibold text-gray-800 dark:text-gray-200">
                <User className="w-4 h-4 text-gray-500" />
                <span>Moolchand (Proprietor) / Team SecureX</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 uppercase mb-1">
                Security PIN / Access Key
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter 4-digit PIN (Default: 1264)"
                className="w-full px-3 py-2 text-center text-lg font-mono tracking-widest bg-white dark:bg-slate-950 border border-gray-400 dark:border-slate-700 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] text-gray-900 dark:text-white"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-600 dark:text-red-400 font-bold text-center">
                ⚠️ {loginError}
              </p>
            )}

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="submit"
                className="w-full py-2.5 bg-[#990000] hover:bg-[#7a0000] text-white font-bold uppercase tracking-wider text-sm transition-colors cursor-pointer"
              >
                Access Dashboard
              </button>

              <button
                type="button"
                onClick={() => setPin('1264')}
                className="text-xs text-[#003366] dark:text-blue-400 hover:underline text-center cursor-pointer py-1"
              >
                Demo: Fill Default PIN (1264)
              </button>
            </div>

            <div className="border-t border-gray-200 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 bg-gray-200 dark:bg-slate-800 hover:bg-gray-300 dark:hover:bg-slate-700 text-gray-800 dark:text-gray-200 font-bold text-xs uppercase flex items-center justify-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Return to Public Website
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // MAIN ADMIN DASHBOARD
  // ----------------------------------------------------
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-gray-900 dark:text-gray-100 font-sans pb-16">
      
      {/* Top Banner (Govt Style) */}
      <header className="bg-[#003366] text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#990000] p-2 text-white font-bold">
              <ShieldCheck className="w-6 h-6 text-[#FF9933]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black uppercase tracking-wider">
                  VERSHA ASSOCIATES
                </h1>
                <span className="hidden sm:inline-block bg-green-500/20 text-green-300 border border-green-500/40 text-[10px] px-2 py-0.5 font-bold uppercase rounded">
                  ● Portal Active
                </span>
              </div>
              <p className="text-xs text-blue-200 font-medium">
                Internal Tender & Compliance Management System • UP A-Class License #GD00001264
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase flex items-center gap-1.5 transition-colors border border-white/20 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Public Website
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-[#990000] hover:bg-red-800 text-white text-xs font-bold uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#002244] border-t border-blue-900/60 px-4 sm:px-8 flex gap-2 sm:gap-6 overflow-x-auto text-xs uppercase font-bold tracking-wider">
          <button
            onClick={() => setActiveTab('tenders')}
            className={`py-3 px-3 border-b-2 flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === 'tenders'
                ? 'border-[#FF9933] text-[#FF9933]'
                : 'border-transparent text-gray-300 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" /> 1. Tender / Bid Tracker ({tenders.length})
          </button>
          <button
            onClick={() => setActiveTab('compliance')}
            className={`py-3 px-3 border-b-2 flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === 'compliance'
                ? 'border-[#FF9933] text-[#FF9933]'
                : 'border-transparent text-gray-300 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" /> 2. License & Compliance Vault
          </button>
          <button
            onClick={() => setActiveTab('invoices')}
            className={`py-3 px-3 border-b-2 flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === 'invoices'
                ? 'border-[#FF9933] text-[#FF9933]'
                : 'border-transparent text-gray-300 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> 3. Digital Invoices & Jobs ({invoices.length})
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {/* Executive Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-900 border-l-4 border-[#003366] p-4 shadow-sm border border-gray-200 dark:border-slate-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">Total Tender Pipeline</p>
                <h3 className="text-2xl font-black mt-1 text-[#003366] dark:text-blue-300">
                  ₹{(totalPortfolioValue / 100000).toFixed(2)} Lakhs
                </h3>
              </div>
              <div className="bg-blue-100 dark:bg-blue-950 p-2 text-[#003366] dark:text-blue-300">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[11px] font-semibold text-gray-500 mt-2">
              Across {tenders.length} tracked government bids
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border-l-4 border-[#FF9933] p-4 shadow-sm border border-gray-200 dark:border-slate-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">Active Bids in Process</p>
                <h3 className="text-2xl font-black mt-1 text-[#FF9933]">
                  {activeBidsCount} Active
                </h3>
              </div>
              <div className="bg-orange-100 dark:bg-orange-950 p-2 text-[#FF9933]">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[11px] font-semibold text-gray-500 mt-2">
              PVVNL, UPPCL & GeM e-tenders
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border-l-4 border-green-600 p-4 shadow-sm border border-gray-200 dark:border-slate-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">Awarded & Completed</p>
                <h3 className="text-2xl font-black mt-1 text-green-600 dark:text-green-400">
                  ₹{(wonTendersValue / 100000).toFixed(2)} Lakhs
                </h3>
              </div>
              <div className="bg-green-100 dark:bg-green-950 p-2 text-green-600 dark:text-green-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[11px] font-semibold text-gray-500 mt-2">
              Successfully executed electrical contracts
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border-l-4 border-[#990000] p-4 shadow-sm border border-gray-200 dark:border-slate-800">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">Compliance Status</p>
                <h3 className="text-2xl font-black mt-1 text-[#990000] dark:text-red-400">
                  100% Valid
                </h3>
              </div>
              <div className="bg-red-100 dark:bg-red-950 p-2 text-[#990000] dark:text-red-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[11px] font-semibold text-gray-500 mt-2">
              A-Class License & GST Regular
            </p>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* TAB 1: TENDER / BID TRACKER */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'tenders' && (
          <div className="space-y-4">
            
            {/* Action Bar */}
            <div className="bg-white dark:bg-slate-900 p-4 border border-gray-300 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search tender title, authority, ref..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-3 py-1.5 text-xs bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700 w-64 focus:outline-none focus:border-[#003366]"
                  />
                </div>

                <div className="flex items-center gap-1 text-xs">
                  <span className="font-bold text-gray-500 dark:text-gray-400 uppercase text-[10px] mr-1">Status:</span>
                  {['ALL', 'Open / Preparing', 'Bid Submitted', 'Won / Awarded', 'Completed'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setFilterStatus(st)}
                      className={`px-2.5 py-1 text-xs font-bold uppercase transition-colors cursor-pointer ${
                        filterStatus === st
                          ? 'bg-[#003366] text-white'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-[#990000] hover:bg-[#7a0000] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add New Tender Entry
              </button>
            </div>

            {/* Tenders Table */}
            <div className="bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-800 shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#003366] text-white uppercase text-[11px] tracking-wider">
                    <th className="p-3 border-r border-blue-900">ID / Ref No.</th>
                    <th className="p-3 border-r border-blue-900">Tender Title & Scope</th>
                    <th className="p-3 border-r border-blue-900">Issuing Authority</th>
                    <th className="p-3 border-r border-blue-900 text-right">Value (₹)</th>
                    <th className="p-3 border-r border-blue-900 text-right">EMD (₹)</th>
                    <th className="p-3 border-r border-blue-900">Due Date</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-800 font-medium">
                  {filteredTenders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-gray-500">
                        No tenders found matching criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredTenders.map((t) => (
                      <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-3 font-mono font-bold text-gray-900 dark:text-gray-100 whitespace-nowrap">
                          {t.id}
                          <div className="text-[10px] text-gray-500 font-sans">{t.refNo}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-gray-900 dark:text-gray-100">{t.title}</div>
                          <div className="text-[11px] text-gray-500 mt-0.5">{t.notes}</div>
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className="bg-blue-50 dark:bg-blue-950/60 text-[#003366] dark:text-blue-300 font-bold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900">
                            {t.authority}
                          </span>
                        </td>
                        <td className="p-3 text-right font-bold text-gray-900 dark:text-gray-100 whitespace-nowrap">
                          ₹{t.value.toLocaleString('en-IN')}
                        </td>
                        <td className="p-3 text-right text-gray-600 dark:text-gray-400 whitespace-nowrap">
                          {t.emd === 0 ? (
                            <span className="text-green-600 font-bold">Exempt (MSME)</span>
                          ) : (
                            `₹${t.emd.toLocaleString('en-IN')}`
                          )}
                        </td>
                        <td className="p-3 whitespace-nowrap text-gray-700 dark:text-gray-300">
                          <div className="flex items-center gap-1 font-mono">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {t.deadline}
                          </div>
                        </td>
                        <td className="p-3 text-center whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded ${
                              t.status === 'Won / Awarded'
                                ? 'bg-green-100 text-green-800 border border-green-300 dark:bg-green-950 dark:text-green-300'
                                : t.status === 'Bid Submitted'
                                ? 'bg-orange-100 text-orange-800 border border-orange-300 dark:bg-orange-950 dark:text-orange-300'
                                : t.status === 'Completed'
                                ? 'bg-blue-100 text-blue-800 border border-blue-300 dark:bg-blue-950 dark:text-blue-300'
                                : 'bg-gray-200 text-gray-800 border border-gray-300 dark:bg-slate-800 dark:text-gray-300'
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 2: COMPLIANCE & LICENSE VAULT */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'compliance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* A-Class License Card */}
            <div className="bg-white dark:bg-slate-900 border-2 border-[#003366] shadow-sm p-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-[#990000]" />
                  <h3 className="font-extrabold uppercase text-[#003366] dark:text-blue-200">
                    A-Class Electrical Contractor License
                  </h3>
                </div>
                <span className="bg-green-100 text-green-800 font-bold text-xs px-2.5 py-0.5 rounded border border-green-400">
                  ACTIVE
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">License Number:</span>
                  <span className="font-mono font-bold text-sm text-[#990000] dark:text-red-400">GD00001264</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">Issuing Authority:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">Directorate of Electrical Safety, Govt. of UP</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">License Category:</span>
                  <span className="font-bold text-[#003366] dark:text-blue-300">Class 'A' (Highest Tier)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">Authorized Voltage Scope:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">LT (415V), HT (11kV & 33kV Substations)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500 uppercase font-semibold">Tendering Eligibility:</span>
                  <span className="font-bold text-green-600">Eligible for PVVNL, UPPCL, PWD & GeM Tenders</span>
                </div>
              </div>
            </div>

            {/* GST Registration Card */}
            <div className="bg-white dark:bg-slate-900 border-2 border-[#003366] shadow-sm p-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-[#003366] dark:text-blue-300" />
                  <h3 className="font-extrabold uppercase text-[#003366] dark:text-blue-200">
                    Goods & Services Tax (GST)
                  </h3>
                </div>
                <span className="bg-green-100 text-green-800 font-bold text-xs px-2.5 py-0.5 rounded border border-green-400">
                  REGULAR ACTIVE
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">GSTIN:</span>
                  <span className="font-mono font-bold text-sm text-[#003366] dark:text-blue-300">09AFFPC7695R1ZI</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">Legal Name:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">VERSHA ASSOCIATES</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">Proprietor:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">Moolchand</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                  <span className="text-gray-500 uppercase font-semibold">Registration Date:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">01/07/2017 (Since GST inception)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-500 uppercase font-semibold">Registered Ward / Circle:</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">Sector-4, Commercial Tax Loni, Ghaziabad</span>
                </div>
              </div>
            </div>

            {/* Udyam MSME Card */}
            <div className="bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold uppercase text-gray-900 dark:text-white">
                    Udyam MSME Registration
                  </h3>
                </div>
                <span className="bg-blue-100 text-blue-800 font-bold text-xs px-2 py-0.5 rounded">
                  NIC 43211
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                Classification: <strong>Micro Enterprise (Services)</strong>. Primary activity code: 43211 (Electrical wiring, fittings, transformer and industrial substation works).
              </p>
              <div className="text-[11px] bg-green-50 dark:bg-green-950/40 p-2.5 border border-green-200 dark:border-green-900 text-green-800 dark:text-green-300 font-semibold">
                ✓ Entitled to Earnest Money Deposit (EMD) exemption in Government tenders & GeM platform.
              </div>
            </div>

            {/* Class-3 DSC Card */}
            <div className="bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-800 shadow-sm p-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-[#990000]" />
                  <h3 className="font-bold uppercase text-gray-900 dark:text-white">
                    Class-3 Digital Signature (DSC)
                  </h3>
                </div>
                <span className="bg-green-100 text-green-800 font-bold text-xs px-2 py-0.5 rounded">
                  FIPS Compliant
                </span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-300 mb-3">
                Hardware Token: <strong>ePass2003Auto</strong>. Purpose: Signing electronic bid proposals and financial tenders on <em>etender.up.nic.in</em> and <em>gem.gov.in</em>.
              </p>
              <div className="text-[11px] bg-blue-50 dark:bg-blue-950/40 p-2.5 border border-blue-200 dark:border-blue-900 text-[#003366] dark:text-blue-300 font-semibold">
                ✓ Encrypted Signing & Encryption Certificate pair installed for Moolchand.
              </div>
            </div>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 3: DIGITAL INVOICES & JOBS */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'invoices' && (
          <div className="bg-white dark:bg-slate-900 border border-gray-300 dark:border-slate-800 shadow-sm p-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-slate-800 mb-6">
              <div>
                <h3 className="text-base font-extrabold uppercase text-[#003366] dark:text-blue-200">
                  Digital Work Orders & Invoice Log
                </h3>
                <p className="text-xs text-gray-500">
                  Replaces manual carbon-copy invoice pads with digital business record-keeping.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-100 dark:bg-slate-800 uppercase text-gray-700 dark:text-gray-300 text-[11px]">
                    <th className="p-3">Invoice No</th>
                    <th className="p-3">Client / Organization</th>
                    <th className="p-3">Scope of Electrical Work</th>
                    <th className="p-3 text-right">Amount (₹)</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-800 font-medium">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-[#003366] dark:text-blue-300">{inv.id}</td>
                      <td className="p-3 font-bold">{inv.client}</td>
                      <td className="p-3 text-gray-600 dark:text-gray-300">{inv.work}</td>
                      <td className="p-3 text-right font-bold text-gray-900 dark:text-white">
                        ₹{inv.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="p-3 font-mono text-gray-500">{inv.date}</td>
                      <td className="p-3 text-gray-500">{inv.paymentMode}</td>
                      <td className="p-3 text-center">
                        <span
                          className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                            inv.status === 'Paid'
                              ? 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* ---------------------------------------------------- */}
      {/* MODAL: ADD NEW TENDER ENTRY */}
      {/* ---------------------------------------------------- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 font-sans">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border-t-4 border-[#990000] shadow-2xl p-6">
            <h3 className="text-lg font-extrabold uppercase text-[#003366] dark:text-blue-200 mb-1">
              Add New Tender / Bid Entry
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Enter official bid parameters for UP e-tendering tracking.
            </p>

            <form onSubmit={handleCreateTender} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase mb-1">Tender Title / Scope *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 11kV Substation Line Replacement"
                  value={newTender.title}
                  onChange={(e) => setNewTender({ ...newTender, title: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase mb-1">Authority *</label>
                  <select
                    value={newTender.authority}
                    onChange={(e) => setNewTender({ ...newTender, authority: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  >
                    <option value="PVVNL (EDC Loni Division)">PVVNL (EDC Loni Division)</option>
                    <option value="UPPCL (Ghaziabad Zone)">UPPCL (Ghaziabad Zone)</option>
                    <option value="GeM Portal">GeM Portal</option>
                    <option value="UP PWD / Municipal">UP PWD / Municipal</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Tender Ref No *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., PVVNL/2026/W-108"
                    value={newTender.refNo}
                    onChange={(e) => setNewTender({ ...newTender, refNo: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  >
                  </input>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase mb-1">Estimated Value (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g., 1200000"
                    value={newTender.value}
                    onChange={(e) => setNewTender({ ...newTender, value: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">EMD Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="0 if exempt"
                    value={newTender.emd}
                    onChange={(e) => setNewTender({ ...newTender, emd: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase mb-1">Submission Deadline *</label>
                  <input
                    type="date"
                    required
                    value={newTender.deadline}
                    onChange={(e) => setNewTender({ ...newTender, deadline: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Current Status</label>
                  <select
                    value={newTender.status}
                    onChange={(e) => setNewTender({ ...newTender, status: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700"
                  >
                    <option value="Open / Preparing">Open / Preparing</option>
                    <option value="Bid Submitted">Bid Submitted</option>
                    <option value="Won / Awarded">Won / Awarded</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-200 dark:bg-slate-800 font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#990000] text-white font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
