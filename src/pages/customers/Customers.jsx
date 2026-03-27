import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Users, 
  Search, 
  UserPlus, 
  Mail, 
  Phone, 
  Calendar,
  Loader2,
  Edit2,
  Trash2,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { customerApi } from '../../services/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerApi.getAll();
      setCustomers(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      try {
        setDeletingId(id);
        await customerApi.delete(id);
        setCustomers(customers.filter(c => c.id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete customer');
      } finally {
        setDeletingId(null);
      }
    }
  };

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (customer.phone && customer.phone.includes(searchQuery))
  );

  if (loading && customers.length === 0) {
    return (
      <div className="h-96 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 text-water-500 animate-spin" />
        <p className="text-slate-500 font-medium font-sans">Loading customers...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight font-heading uppercase">Customers</h2>
          <p className="text-slate-500 font-medium text-sm mt-1 font-sans">Manage and monitor your growing community.</p>
        </div>
        <Link 
          to="/customers/add"
          className="bg-water-500 hover:bg-water-600 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 transition-all shadow-md shadow-water-100 hover:scale-[1.02] active:scale-[0.98] font-sans text-sm"
        >
          <UserPlus size={18} />
          <span>Add New Customer</span>
        </Link>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Customers', value: customers.length, color: 'ocean', trend: 'Registered users' },
          { label: 'Active Now', value: '42', color: 'water', trend: 'Real-time activity' },
          { label: 'New this Week', value: '18', color: 'aqua', trend: 'Onboarding momentum' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-1.5">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
              <span className={`text-${stat.color}-500 text-[10px] font-bold`}>+12%</span>
            </div>
            <p className="text-slate-400 text-[10px] font-medium mt-1">{stat.trend}</p>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative flex-1 w-full">
          <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-water-500/20 transition-all outline-none font-medium"
          />
        </div>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-center gap-4 text-red-600">
          <AlertCircle size={24} />
          <p className="font-bold">{error}</p>
          <button onClick={fetchCustomers} className="ml-auto underline font-bold">Try Again</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCustomers.map((customer, idx) => (
              <motion.div 
                key={customer.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
              >
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-water-50 transition-colors duration-500" />
                
                <div className="relative">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div 
                        onClick={() => navigate(`/customers/view/${customer.id}`)}
                        className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 text-xl font-black group-hover:bg-water-500 group-hover:text-white transition-all duration-300 shadow-inner cursor-pointer"
                      >
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 
                          onClick={() => navigate(`/customers/view/${customer.id}`)}
                          className="text-lg font-black text-slate-900 group-hover:text-water-600 transition-colors uppercase tracking-tight font-heading cursor-pointer"
                        >
                          {customer.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="w-2 h-2 rounded-full bg-green-500" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-sans">
                            Active Account
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                       <button 
                        onClick={() => navigate(`/customers/edit/${customer.id}`)}
                        className="p-2.5 hover:bg-water-50 rounded-xl text-slate-300 hover:text-water-600 transition-all border border-transparent hover:border-water-100"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(customer.id)}
                        disabled={deletingId === customer.id}
                        className="p-2.5 hover:bg-red-50 rounded-xl text-slate-300 hover:text-red-600 transition-all border border-transparent hover:border-red-100 disabled:opacity-50"
                      >
                        {deletingId === customer.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-3 p-3.5 bg-slate-50/50 rounded-2xl group-hover:bg-white border border-transparent group-hover:border-slate-100 transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400">
                        <Mail size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-sans">Email</p>
                        <p className="text-sm font-bold text-slate-700 truncate font-sans">{customer.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3.5 bg-slate-50/50 rounded-2xl group-hover:bg-white border border-transparent group-hover:border-slate-100 transition-all">
                      <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400">
                        <Phone size={16} />
                      </div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-sans">Phone</p>
                        <p className="text-sm font-bold text-slate-700 font-sans">{customer.phone || '--'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-50 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-widest font-sans">
                        Joined {new Date(customer.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <button 
                      onClick={() => navigate(`/customers/view/${customer.id}`)}
                      className="flex items-center gap-2 text-water-600 font-bold text-sm group/btn font-sans"
                    >
                      <span>View Full Profile</span>
                      <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredCustomers.length === 0 && (
            <div className="col-span-full py-28 text-center bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
              <Users size={64} className="mx-auto text-slate-200 mb-6" />
              <h3 className="text-2xl font-black text-slate-900 font-heading">No customers found</h3>
              <p className="text-slate-500 mt-2 font-sans font-medium">Try adjusting your search or add a new customer.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Customers;
