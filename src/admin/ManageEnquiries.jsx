import React, { useState, useEffect } from 'react';
import { db, rtdb } from '../firebase';
import { 
  collection, 
  getDocs, 
  deleteDoc, 
  doc, 
  query,
  orderBy,
  updateDoc 
} from 'firebase/firestore';
import { 
  ref as rtdbRef, 
  onValue, 
  remove, 
  update as rtdbUpdate 
} from 'firebase/database';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Trash2, 
  Mail, 
  Phone, 
  User, 
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';

const ManageEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [liveLeads, setLiveLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // 1. Listen for Submitted Enquiries in RTDB
    const enquiriesRef = rtdbRef(rtdb, 'enquiries/submitted');
    const unsubscribeEnquiries = onValue(enquiriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.keys(data).map(key => ({
          id: key,
          ...data[key],
          source: 'rtdb'
        }));
        // Sort by timestamp desc
        items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        setEnquiries(items);
      } else {
        setEnquiries([]);
      }
      setLoading(false);
    });

    // 2. Listen for Live Leads (users filling form)
    const leadsRef = rtdbRef(rtdb, 'enquiries/leads');
    const unsubscribeLeads = onValue(leadsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setLiveLeads(items);
      } else {
        setLiveLeads([]);
      }
    });

    return () => {
      unsubscribeEnquiries();
      unsubscribeLeads();
    };
  }, []);

  const handleDelete = async (enquiry) => {
    if (window.confirm('Remove this enquiry?')) {
      try {
        if (enquiry.source === 'rtdb') {
          await remove(rtdbRef(rtdb, `enquiries/submitted/${enquiry.id}`));
        } else {
          await deleteDoc(doc(db, 'enquiries', enquiry.id));
          // Refresh if it was from firestore (though we are moving to RTDB)
          setEnquiries(prev => prev.filter(e => e.id !== enquiry.id));
        }
      } catch (error) {
        console.error("Error deleting enquiry:", error);
      }
    }
  };

  const toggleStatus = async (enquiry) => {
    try {
      if (enquiry.source === 'rtdb') {
        await rtdbUpdate(rtdbRef(rtdb, `enquiries/submitted/${enquiry.id}`), {
          status: enquiry.status === 'read' ? 'unread' : 'read'
        });
      } else {
        await updateDoc(doc(db, 'enquiries', enquiry.id), {
          status: enquiry.status === 'read' ? 'unread' : 'read'
        });
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredEnquiries = enquiries.filter(e => 
    e.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-black text-slate-900">Enquiries</h1>
          <p className="text-slate-500 font-medium mt-1">Review and manage customer messages and leads.</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, email or subject..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-primary/20 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-32 bg-white rounded-3xl animate-pulse border border-slate-100"></div>
          ))
        ) : filteredEnquiries.length > 0 ? (
          <AnimatePresence>
            {filteredEnquiries.map((enquiry) => (
              <motion.div 
                key={enquiry.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`bg-white rounded-[2rem] p-6 border transition-all duration-300 ${enquiry.status === 'unread' ? 'border-primary shadow-lg shadow-primary/5' : 'border-slate-100 shadow-sm'}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Status Indicator */}
                  <div className="flex items-center gap-4 lg:w-1/4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${enquiry.status === 'unread' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'}`}>
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{enquiry.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                        <Calendar size={12} />
                        {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : 'N/A'}
                      </div>
                    </div>
                  </div>

                  {/* Message Preview */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest ${enquiry.status === 'unread' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {enquiry.status === 'unread' ? 'New' : 'Reviewed'}
                      </span>
                      <h4 className="font-bold text-slate-800 line-clamp-1">{enquiry.subject}</h4>
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {enquiry.message}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 lg:w-1/4 lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-50">
                    <div className="flex flex-col text-right mr-4 hidden xl:block">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact</p>
                      <p className="text-xs font-bold text-slate-900 truncate max-w-[150px]">{enquiry.email || enquiry.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => toggleStatus(enquiry)}
                        className={`p-3 rounded-xl transition-all ${enquiry.status === 'unread' ? 'bg-green-50 text-green-500 hover:bg-green-500 hover:text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-200'}`}
                        title="Mark as Read"
                      >
                        <CheckCircle2 size={18} />
                      </button>
                      {enquiry.email && (
                        <a 
                          href={`mailto:${enquiry.email}`}
                          className="p-3 bg-slate-50 text-slate-500 rounded-xl hover:bg-primary hover:text-white transition-all"
                          title="Reply via Email"
                        >
                          <Mail size={18} />
                        </a>
                      )}
                      <button 
                        onClick={() => handleDelete(enquiry)}
                        className="p-3 bg-slate-50 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="py-20 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
              <MessageSquare size={40} />
            </div>
            <h3 className="text-xl font-display font-black text-slate-900">No enquiries yet</h3>
            <p className="text-slate-500 font-medium max-w-xs mt-2">When customers contact you through the website, their messages will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageEnquiries;
