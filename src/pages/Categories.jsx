import React from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Plus, 
  Edit3, 
  Trash2, 
  ChevronRight,
  Package,
  ArrowRight
} from 'lucide-react';

const Categories = () => {
  const categories = [
    { id: 1, name: 'Purification Systems', slug: 'systems', products: 24, status: 'Active', color: 'bg-water-500' },
    { id: 2, name: 'Replacement Filters', slug: 'filters', products: 156, status: 'Active', color: 'bg-aqua-500' },
    { id: 3, name: 'UV Lamp Modules', slug: 'lamps', products: 12, status: 'Active', color: 'bg-ocean-500' },
    { id: 4, name: 'Installation Kits', slug: 'kits', products: 89, status: 'Inactive', color: 'bg-slate-400' },
    { id: 5, name: 'Home Accessories', slug: 'accessories', products: 45, status: 'Active', color: 'bg-indigo-500' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Categories</h2>
          <p className="text-slate-500 font-medium">Organize your products into meaningful categories for better browsing.</p>
        </div>
        <button className="bg-water-500 hover:bg-water-600 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-water-200">
          <Plus size={20} />
          <span>New Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, idx) => (
          <motion.div 
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full ${category.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
            
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className={`${category.color} p-4 rounded-2xl text-white shadow-lg shadow-black/5`}>
                <Layers size={24} />
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-water-600 transition-colors">
                  <Edit3 size={18} />
                </button>
                <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <div className="relative z-10">
              <h4 className="text-xl font-black text-slate-800 mb-1">{category.name}</h4>
              <p className="text-slate-400 text-sm font-medium mb-6">/{category.slug}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full">
                  <Package size={14} className="text-slate-400" />
                  <span className="text-xs font-bold text-slate-600">{category.products} Products</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  category.status === 'Active' ? 'bg-ocean-50 text-ocean-600' : 'bg-slate-100 text-slate-400'
                }`}>
                  {category.status}
                </span>
              </div>
            </div>

            <button className="w-full mt-8 py-4 px-6 rounded-2xl border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 hover:text-slate-800 transition-all flex items-center justify-center gap-2 group/btn">
              <span>Manage Products</span>
              <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
