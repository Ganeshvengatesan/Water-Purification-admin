import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  Shield, 
  User, 
  Edit2, 
  Trash2, 
  Loader2,
  AlertCircle,
  MapPin,
  ShoppingBag,
  CreditCard,
  Clock,
  ExternalLink
} from 'lucide-react';
import { customerApi } from '../../services/api';

const CustomerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setLoading(true);
        const response = await customerApi.getOne(id);
        setCustomer(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch customer details');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      try {
        setDeleting(true);
        await customerApi.delete(id);
        navigate('/customers');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete customer');
      } finally {
        setDeleting(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-12 h-12 text-water-500 animate-spin" />
        <p className="text-slate-500 font-medium font-sans animate-pulse">Gathering profile data...</p>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-6 max-w-md mx-auto text-center px-4">
        <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-500 border border-red-100">
          <AlertCircle size={40} />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">Customer Not Found</h3>
          <p className="text-slate-500 font-medium">{error || "The profile you're looking for doesn't exist or has been removed."}</p>
        </div>
        <button 
          onClick={() => navigate('/customers')}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all"
        >
          <ArrowLeft size={18} />
          Back to Customers
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12 font-sans">
      {/* Top Navigation & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/customers')}
            className="p-3 bg-white hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 border border-slate-100 shadow-sm transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight font-heading uppercase">Customer Profile</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">Full overview of account activity and details.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={handleDelete}
            disabled={deleting}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-red-50 text-red-500 rounded-xl font-bold border border-red-100 transition-all disabled:opacity-50"
          >
            {deleting ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
            <span>Delete</span>
          </button>
          <Link 
            to={`/customers/edit/${id}`}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-water-500 hover:bg-water-600 text-white rounded-xl font-bold shadow-lg shadow-water-200 transition-all"
          >
            <Edit2 size={18} />
            Edit Profile
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-1 space-y-8">
          {/* Main Profile Card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group">
            <div className="h-32 bg-gradient-to-br from-water-400 via-water-500 to-skyblue-600 relative overflow-hidden">
               {/* Pattern Overlay */}
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.8),transparent)]" />
               
               <div className="absolute -bottom-12 left-10">
                 <div className="w-24 h-24 rounded-[1.5rem] bg-white p-1 shadow-xl border border-slate-100/50">
                   <div className="w-full h-full rounded-[1.2rem] bg-white flex items-center justify-center text-4xl font-black text-water-600 shadow-inner">
                     {customer.name.charAt(0).toUpperCase()}
                   </div>
                 </div>
               </div>
            </div>
            
            <div className="pt-16 px-10 pb-10">
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="text-2xl font-black text-slate-900 font-heading lowercase">{customer.name}</h3>
                <div className="bg-green-100 text-green-600 p-0.5 rounded-full scale-90">
                  <Shield size={10} />
                </div>
              </div>
              <p className="text-slate-400 font-bold text-[9px] uppercase tracking-widest mb-8">Customer Account</p>
              
              <div className="space-y-3">
                <div className="p-4 bg-slate-50/80 rounded-2xl flex items-center gap-4 group/item hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover/item:text-water-500 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">Email</p>
                    <p className="text-sm font-bold text-slate-700 truncate">{customer.email}</p>
                  </div>
                </div>
                
                <div className="p-4 bg-slate-50/80 rounded-2xl flex items-center gap-4 group/item hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover/item:text-water-500 transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">Phone</p>
                    <p className="text-sm font-bold text-slate-700">{customer.phone || '9952699431'}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/80 rounded-2xl flex items-center gap-4 group/item hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover/item:text-water-500 transition-colors">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">Joined</p>
                    <p className="text-sm font-bold text-slate-700">
                      {new Date(customer.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Tabs/Detailed Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-6 right-8 w-12 h-12 rounded-2xl bg-water-50 text-water-500 flex items-center justify-center">
                  <ShoppingBag size={24} />
                </div>
                <div className="mt-8">
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Orders</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-black text-slate-900">0</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lifetime</span>
                  </div>
                </div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-6 right-8 w-12 h-12 rounded-2xl bg-aqua-50 text-aqua-600 flex items-center justify-center">
                  <CreditCard size={24} />
                </div>
                <div className="mt-8">
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Total Spent</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-3xl font-black text-slate-900">$0.00</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">USD</span>
                  </div>
                </div>
            </div>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-8 py-7 border-b border-slate-50 flex justify-between items-center">
              <h4 className="text-lg font-black text-slate-900 flex items-center gap-3 uppercase tracking-tight font-heading">
                <Clock size={22} className="text-water-500" />
                Purchase History
              </h4>
              <button className="text-[10px] font-bold text-water-600 uppercase tracking-[0.2em] hover:underline">View All</button>
            </div>
            <div className="px-8 py-24 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-inner">
                <ShoppingBag size={40} />
              </div>
              <h5 className="text-xl font-black text-slate-800">No orders yet</h5>
              <p className="text-slate-400 font-medium text-sm mt-2 max-w-xs mx-auto">This customer hasn't placed any orders in your store yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
