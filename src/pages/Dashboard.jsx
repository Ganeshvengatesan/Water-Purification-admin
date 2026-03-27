import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const Dashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: '$124,563', icon: Wallet, trend: '+12.5%', isUp: true, color: 'text-water-600', bg: 'bg-water-50' },
    { label: 'Total Orders', value: '1,482', icon: ShoppingCart, trend: '+8.2%', isUp: true, color: 'text-aqua-600', bg: 'bg-aqua-50' },
    { label: 'Total Customers', value: '842', icon: Users, trend: '-3.1%', isUp: false, color: 'text-ocean-600', bg: 'bg-ocean-50' },
    { label: 'Avg Order Value', value: '$84.12', icon: TrendingUp, trend: '+5.4%', isUp: true, color: 'text-water-600', bg: 'bg-water-50' },
  ];

  const chartData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  const recentOrders = [
    { id: '#ORD-5521', customer: 'John Doe', product: 'Premium Purifier', amount: '$120.00', status: 'Delivered' },
    { id: '#ORD-5522', customer: 'Sarah Smith', product: 'Carbon Filter', amount: '$45.00', status: 'Pending' },
    { id: '#ORD-5523', customer: 'Mike Johnson', product: 'UV Lamp', amount: '$32.50', status: 'Processing' },
    { id: '#ORD-5524', customer: 'Emma Wilson', product: 'Full Service Kit', amount: '$180.00', status: 'Delivered' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h2>
        <p className="text-slate-500 font-medium">Welcome back, here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, idx) => (
          <motion.div 
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:shadow-xl hover:shadow-water-100/50 transition-all duration-500"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`${item.bg} ${item.color} p-3.5 rounded-2xl transition-transform group-hover:scale-110 duration-500`}>
                <item.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${item.isUp ? 'bg-ocean-50 text-ocean-600' : 'bg-red-50 text-red-600'}`}>
                {item.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {item.trend}
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
              <h3 className="text-2xl font-black text-slate-800">{item.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-slate-800">Sales Analytics</h3>
            <button className="p-2 hover:bg-slate-50 rounded-lg"><MoreVertical size={20} className="text-slate-400" /></button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  cursor={{stroke: '#0ea5e9', strokeWidth: 2}}
                />
                <Area type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Recent Orders</h3>
          <div className="space-y-6">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-water-50 group-hover:text-water-600 transition-colors">
                    <ShoppingCart size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{order.customer}</p>
                    <p className="text-xs text-slate-400 font-medium">{order.product}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-800">{order.amount}</p>
                  <p className={`text-[10px] font-bold uppercase tracking-widest ${
                    order.status === 'Delivered' ? 'text-ocean-600' : 'text-amber-500'
                  }`}>{order.status}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 px-6 rounded-2xl bg-slate-50 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all">
            View All Transaction
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
