"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Settings,
  CreditCard,
  Search,
  Bell,
  ArrowUpRight,
  Code,
  Key,
  Globe,
  Plus,
  Copy,
  Check
} from "lucide-react";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

export default function MerchantDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col p-6">
        <div className="text-2xl font-bold text-emerald-500 mb-10">PayBirr <span className="text-xs text-white/50">Merchant</span></div>

        <nav className="flex-grow space-y-2">
          {[
            { id: 'overview', icon: <BarChart3 size={20} />, label: 'Sales Overview' },
            { id: 'payments', icon: <CreditCard size={20} />, label: 'Payments' },
            { id: 'api', icon: <Code size={20} />, label: 'API & Developers' },
            { id: 'settlements', icon: <Globe size={20} />, label: 'Settlements' },
            { id: 'settings', icon: <Settings size={20} />, label: 'Store Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === item.id ? 'bg-emerald-500/10 text-emerald-500' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-gray-400">Coffee Bloom Specialty Store</p>
          </div>

          <div className="flex items-center gap-4">
             <button className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition text-sm">
                <Plus size={18} /> Create Payment Link
             </button>
            <button className="p-2 rounded-full hover:bg-white/5 border border-white/10">
              <Bell size={20} />
            </button>
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold">CB</div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { label: 'Today\'s Sales', value: 'ETB 14,500.00', trend: '+8%' },
                { label: 'Pending Settlement', value: 'ETB 42,300.00', trend: 'Due in 2 days' },
                { label: 'Successful Payments', value: '124', trend: '+12' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-6">
                  <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-emerald-500 flex items-center gap-1">
                    <ArrowUpRight size={14} /> {stat.trend}
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card p-8 mb-8">
               <h3 className="text-xl font-bold mb-6">Sales Performance</h3>
               <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                        <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
               </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'api' && (
           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="glass-card p-8">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-xl font-bold">API Keys</h3>
                        <p className="text-gray-400 text-sm">Use these keys to authenticate your API requests.</p>
                    </div>
                    <button className="text-emerald-500 hover:underline text-sm font-medium">Regenerate Keys</button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Public Key</label>
                        <div className="flex gap-2">
                            <input readOnly value="pb_live_4920394029402940294" className="flex-grow bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm" />
                            <button onClick={copyToClipboard} className="bg-white/5 border border-white/10 p-3 rounded-lg hover:bg-white/10 transition">
                                {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Secret Key</label>
                        <div className="flex gap-2">
                            <input readOnly type="password" value="sk_live_••••••••••••••••••••" className="flex-grow bg-white/5 border border-white/10 rounded-lg px-4 py-3 font-mono text-sm" />
                            <button className="bg-white/5 border border-white/10 p-3 rounded-lg hover:bg-white/10 transition">
                                <Key size={18} />
                            </button>
                        </div>
                    </div>
                </div>
              </div>

              <div className="glass-card p-8">
                <h3 className="text-xl font-bold mb-4">Webhooks</h3>
                <p className="text-gray-400 text-sm mb-6">Configure endpoints to receive real-time notifications about events.</p>
                <button className="border border-white/10 bg-white/5 px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition">
                    Add Webhook Endpoint
                </button>
              </div>
           </motion.div>
        )}
      </main>
    </div>
  );
}
