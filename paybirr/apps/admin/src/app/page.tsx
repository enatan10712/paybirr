"use client";

import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  LayoutDashboard,
  CreditCard,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000, users: 2400 },
  { name: 'Tue', revenue: 3000, users: 1398 },
  { name: 'Wed', revenue: 2000, users: 9800 },
  { name: 'Thu', revenue: 2780, users: 3908 },
  { name: 'Fri', revenue: 1890, users: 4800 },
  { name: 'Sat', revenue: 2390, users: 3800 },
  { name: 'Sun', revenue: 3490, users: 4300 },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col p-6">
        <div className="text-2xl font-bold text-emerald-500 mb-10">PayBirr <span className="text-xs text-white/50">Admin</span></div>

        <nav className="flex-grow space-y-2">
          {[
            { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
            { id: 'users', icon: <Users size={20} />, label: 'Users' },
            { id: 'transactions', icon: <CreditCard size={20} />, label: 'Transactions' },
            { id: 'kyc', icon: <ShieldCheck size={20} />, label: 'KYC Verifications' },
            { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
            { id: 'settings', icon: <Settings size={20} />, label: 'Settings' },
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
      <main className="flex-grow p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
            <p className="text-gray-400">Welcome back, Super Admin</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                placeholder="Search everything..."
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-emerald-500 transition"
              />
            </div>
            <button className="relative p-2 rounded-full hover:bg-white/5">
              <Bell size={22} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full" />
            </button>
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">SA</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue', value: 'ETB 12.4M', trend: '+12%', up: true },
            { label: 'Active Users', value: '142,394', trend: '+5%', up: true },
            { label: 'Transaction Volume', value: '45.2K', trend: '-2%', up: false },
            { label: 'Pending KYC', value: '1,204', trend: '+24', up: true },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <div className="text-2xl font-bold mb-2">{stat.value}</div>
              <div className={`text-xs flex items-center gap-1 ${stat.up ? 'text-emerald-500' : 'text-red-500'}`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend} from last month
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 glass-card p-8">
            <h3 className="text-xl font-bold mb-6">Revenue Growth</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6">Recent Activities</h3>
            <div className="space-y-6">
              {[
                { user: 'Abebe Bikila', action: 'KYC Approved', time: '2m ago' },
                { user: 'Chaltu Dejene', action: 'Large Transfer', time: '15m ago' },
                { user: 'Elias Tadesse', action: 'Merchant Signup', time: '1h ago' },
                { user: 'Sara Girma', action: 'KYC Rejected', time: '3h ago' },
              ].map((activity, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">{activity.user}</div>
                    <div className="text-gray-400">{activity.action}</div>
                  </div>
                  <div className="text-xs text-gray-500">{activity.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
