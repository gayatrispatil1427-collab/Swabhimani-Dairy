import React, { useState, useEffect } from 'react';
import { rtdb } from '../firebase';
import { ref, onValue, remove, update } from 'firebase/database';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  Trash2, 
  User, 
  Phone, 
  MapPin, 
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  ShoppingCart,
  CreditCard,
  Truck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { language } = useLanguage();

  useEffect(() => {
    const ordersRef = ref(rtdb, 'orders');
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        // Sort by timestamp desc
        items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        setOrders(items);
      } else {
        setOrders([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (orderId) => {
    if (window.confirm('Delete this order?')) {
      try {
        await remove(ref(rtdb, `orders/${orderId}`));
      } catch (error) {
        console.error("Error deleting order:", error);
      }
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await update(ref(rtdb, `orders/${orderId}`), {
        status: newStatus
      });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.customer?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer?.phone?.includes(searchTerm) ||
    o.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-black text-slate-900">
            {language === 'EN' ? 'Order Management' : 'ऑर्डर व्यवस्थापन'}
          </h1>
          <p className="text-slate-500 font-medium mt-1">Manage customer orders and delivery status.</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by customer name, phone or Order ID..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-primary/20 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-48 bg-white rounded-3xl animate-pulse border border-slate-100"></div>
          ))
        ) : filteredOrders.length > 0 ? (
          <AnimatePresence>
            {filteredOrders.map((order) => (
              <motion.div 
                key={order.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white rounded-[2.5rem] p-8 border transition-all duration-500 ${order.status === 'pending' ? 'border-primary shadow-xl shadow-primary/5' : 'border-slate-100 shadow-sm'}`}
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Order Info */}
                  <div className="lg:w-1/4 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${order.status === 'pending' ? 'bg-primary/10 text-primary' : 'bg-green-50 text-green-500'}`}>
                        <Package size={28} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Order ID</p>
                        <h3 className="font-bold text-slate-900 truncate w-32">#{order.id.slice(-6).toUpperCase()}</h3>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                      <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <User size={16} className="text-primary" />
                        {order.customer.name}
                      </div>
                      <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                        <Phone size={16} className="text-primary" />
                        {order.customer.phone}
                      </div>
                      <div className="flex items-start gap-3 text-sm font-medium text-slate-500">
                        <MapPin size={16} className="text-primary mt-1 shrink-0" />
                        <span className="line-clamp-2">{order.customer.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                      <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest flex items-center gap-2">
                        <ShoppingCart size={14} /> Items ({order.items.length})
                      </h4>
                      <div className="flex items-center gap-2 text-primary font-black">
                        <CreditCard size={14} />
                        <span className="text-xs uppercase">{order.paymentMethod}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-50">
                          <img src={item.image} className="w-10 h-10 rounded-lg object-cover bg-white" alt="" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.quantity} × ₹{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 bg-slate-50/50 p-4 rounded-2xl mt-auto">
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-bold uppercase tracking-widest">
                        <Calendar size={14} />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Total Amount</p>
                        <p className="text-2xl font-display font-black text-primary">₹{order.total}</p>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="lg:w-1/5 flex flex-col gap-3 justify-center border-t lg:border-t-0 lg:border-l border-slate-100 pt-6 lg:pt-0 lg:pl-8">
                    <div className="space-y-3">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">Order Status</p>
                      
                      <button 
                        onClick={() => updateStatus(order.id, 'pending')}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${order.status === 'pending' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                      >
                        <Clock size={16} /> Pending
                      </button>
                      
                      <button 
                        onClick={() => updateStatus(order.id, 'delivered')}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${order.status === 'delivered' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                      >
                        <CheckCircle2 size={16} /> Delivered
                      </button>
                      
                      <button 
                        onClick={() => updateStatus(order.id, 'cancelled')}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${order.status === 'cancelled' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                      >
                        <Trash2 size={16} /> Cancelled
                      </button>
                    </div>

                    <button 
                      onClick={() => handleDelete(order.id)}
                      className="mt-4 p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 text-xs font-bold"
                    >
                      <Trash2 size={16} /> Delete Record
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
              <Package size={40} />
            </div>
            <h3 className="text-xl font-display font-black text-slate-900">No orders found</h3>
            <p className="text-slate-500 font-medium max-w-xs mt-2">New customer orders will appear here for processing.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOrders;
