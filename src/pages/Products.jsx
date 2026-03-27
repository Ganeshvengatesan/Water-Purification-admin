import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  Eye,
  ArrowUpDown
} from 'lucide-react';

const Products = () => {
  const products = [
    { id: 1, name: 'Premium Water Purifier', category: 'Systems', price: '$420.00', stock: 24, status: 'Active', image: 'https://images.unsplash.com/photo-1585706590038-735c947dccdf?w=100&h=100&fit=crop' },
    { id: 2, name: 'Carbon Replacement Filter', category: 'Filters', price: '$45.00', stock: 156, status: 'Active', image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=100&h=100&fit=crop' },
    { id: 3, name: 'UV Lamp Module', category: 'Parts', price: '$85.00', stock: 12, status: 'Low Stock', image: 'https://images.unsplash.com/photo-1510443905870-fb080927c32b?w=100&h=100&fit=crop' },
    { id: 4, name: 'Installation Kit', category: 'Accessories', price: '$25.00', stock: 89, status: 'Active', image: 'https://images.unsplash.com/photo-1517646272486-a1c99de56b42?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Products Management</h2>
          <p className="text-slate-500 font-medium">Manage your product catalog, inventory and prices.</p>
        </div>
        <button className="bg-water-500 hover:bg-water-600 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-water-200 group">
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filters & Actions */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search products..."
            className="w-full bg-slate-50 border-none rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-water-500/20 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-3 px-6 rounded-2xl transition-all border border-slate-100">
            <Filter size={18} />
            <span>Filters</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold py-3 px-6 rounded-2xl transition-all border border-slate-100">
            <ArrowUpDown size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest">Product</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Category</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Price</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Stock</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product, idx) => (
                <motion.tr 
                  key={product.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group hover:bg-slate-50/50 transition-all duration-300"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform duration-500"
                      />
                      <div>
                        <p className="font-bold text-slate-800 text-base">{product.name}</p>
                        <p className="text-xs text-slate-400 font-medium tracking-tight">SKU: PROD-00{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center font-black text-slate-800">{product.price}</td>
                  <td className="px-8 py-5 text-center font-bold text-slate-600 underline decoration-water-200 underline-offset-4">{product.stock}</td>
                  <td className="px-8 py-5 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${
                      product.status === 'Active' ? 'bg-ocean-50 text-ocean-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${product.status === 'Active' ? 'bg-ocean-500' : 'bg-amber-500'}`}></span>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2.5 text-slate-400 hover:text-water-500 hover:bg-water-50 rounded-xl transition-all">
                        <Eye size={18} />
                      </button>
                      <button className="p-2.5 text-slate-400 hover:text-aqua-500 hover:bg-aqua-50 rounded-xl transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50/50 p-6 flex justify-between items-center px-8 border-t border-slate-50">
          <p className="text-sm font-bold text-slate-400">Showing <span className="text-slate-800">1 to 4</span> of 24 products</p>
          <div className="flex gap-2">
            <button className="px-5 py-2 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:text-slate-800 transition-all disabled:opacity-50" disabled>Previous</button>
            <button className="px-5 py-2 rounded-xl bg-water-500 text-white font-bold text-sm hover:bg-water-600 transition-all shadow-md shadow-water-100">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
