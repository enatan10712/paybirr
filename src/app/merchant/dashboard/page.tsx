"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Users,
  ArrowUpRight,
  DollarSign,
  LayoutDashboard,
  ShoppingBag,
  Settings,
  MoreVertical
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const data = [
  { name: "Mon", revenue: 4000 },
  { name: "Tue", revenue: 3000 },
  { name: "Wed", revenue: 5000 },
  { name: "Thu", revenue: 2780 },
  { name: "Fri", revenue: 6890 },
  { name: "Sat", revenue: 8390 },
  { name: "Sun", revenue: 7490 },
];

export default function MerchantDashboard() {
  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 border-r border-white/5 p-6 md:block">
        <div className="mb-12 text-xl font-bold text-neon-green tracking-tighter">PAYBIRR <span className="text-white text-[10px] align-top">MERCHANT</span></div>
        <nav className="space-y-6">
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: ShoppingBag, label: "Orders" },
            { icon: Users, label: "Customers" },
            { icon: BarChart3, label: "Analytics" },
            { icon: Settings, label: "Settings" },
          ].map((item, i) => (
            <button key={i} className={`flex w-full items-center space-x-3 text-sm transition-colors ${item.active ? 'text-neon-green' : 'text-silver-dim hover:text-white'}`}>
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="mb-12 flex items-center justify-between">
          <h1 className="text-2xl font-bold metallic-text">Revenue Overview</h1>
          <div className="flex space-x-4">
            <button className="rounded-lg bg-background-tertiary px-4 py-2 text-xs text-silver">Filter</button>
            <button className="neon-button px-4 py-2 text-xs">Export Report</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          {[
            { label: "Net Revenue", value: "$45,231.89", trend: "+12.5%", icon: DollarSign },
            { label: "Total Orders", value: "1,240", trend: "+5.2%", icon: ShoppingBag },
            { label: "Active Customers", value: "892", trend: "+8.1%", icon: Users },
            { label: "Conversion", value: "3.42%", trend: "-0.4%", icon: BarChart3 },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-neon-green" />
                <span className={`text-xs font-bold ${stat.trend.startsWith('+') ? 'text-neon-green' : 'text-red-500'}`}>
                  {stat.trend}
                </span>
              </div>
              <div className="text-xs text-silver-dim">{stat.label}</div>
              <div className="text-xl font-bold text-white">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <div className="glass-card col-span-2 p-6">
            <h3 className="mb-6 font-bold text-silver">Growth Analytics</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00FF00" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00FF00" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#111111" />
                  <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #333', borderRadius: '12px' }}
                    itemStyle={{ color: '#00FF00' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#00FF00" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="mb-6 font-bold text-silver">Recent Transactions</h3>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div>
                    <div className="text-sm font-medium text-white">#PB-9942{i}</div>
                    <div className="text-xs text-silver-dim">Customer ID: 8821{i}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-neon-green">+$450.00</div>
                    <div className="text-[10px] text-silver-dim">Completed</div>
                  </div>
                </div>
              ))}
              <button className="w-full text-center text-xs text-silver-dim hover:text-neon-green">View all orders</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
