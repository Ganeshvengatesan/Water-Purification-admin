import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Eye, 
  Download,
  Calendar,
  Package,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';

const Orders = () => {
  const orders = [
    { id: '#ORD-5521', customer: 'John Doe', date: 'Oct 18, 2023', total: '$120.00', status: 'Delivered', items: 3 },
    { id: '#ORD-5522', customer: 'Sarah Smith', date: 'Oct 17, 2023', total: '$45.00', status: 'Pending', items: 1 },
    { id: '#ORD-5523', customer: 'Mike Johnson', date: 'Oct 17, 2023', total: '$32.50', status: 'Processing', items: 2 },
    { id: '#ORD-5524', customer: 'Emma Wilson', date: 'Oct 16, 2023', total: '$180.00', status: 'Delivered', items: 4 },
    { id: '#ORD-5525', customer: 'Robert Brown', date: 'Oct 16, 2023', total: '$65.00', status: 'Cancelled', items: 1 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Orders Management</h2>
          <p className="text-slate-500 font-medium">Track and manage customer orders and fulfillment.</p>
        </div>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 px-6 rounded-2xl flex items-center gap-2 transition-all">
          <Download size={18} />
          <span>Export Orders</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by order ID, customer..."
            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-water-500/20 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-3 px-6 rounded-2xl transition-all">
            <Calendar size={18} />
            <span>Date Range</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-3 px-6 rounded-2xl transition-all">
            <Filter size={18} />
            <span>Status</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">Order ID</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Customer</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Date</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Total</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((order, idx) => (
                <motion.tr 
                  key={order.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-slate-50/50 transition-all cursor-pointer"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-white transition-colors">
                        <Package size={16} className="text-slate-400 group-hover:text-water-500" />
                      </div>
                      <span className="font-bold text-slate-800">{order.id}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center font-bold text-slate-700">{order.customer}</td>
                  <td className="px-8 py-5 text-center text-slate-500 font-medium">{order.date}</td>
                  <td className="px-8 py-5 text-center font-black text-slate-800">{order.total}</td>
                  <td className="px-8 py-5 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${
                      order.status === 'Delivered' ? 'bg-ocean-50 text-ocean-600' :
                      order.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                      order.status === 'Processing' ? 'bg-water-50 text-water-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {order.status === 'Delivered' ? <CheckCircle2 size={12} /> :
                       order.status === 'Pending' ? <Clock size={12} /> :
                       order.status === 'Processing' ? <AlertCircle size={12} /> :
                       <AlertCircle size={12} />}
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2.5 text-slate-400 hover:text-water-500 hover:bg-water-50 rounded-xl transition-all">
                      <Eye size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
