import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { db, rtdb, storage } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  updateDoc,
  query,
  orderBy 
} from 'firebase/firestore';
import { 
  ref as rtdbRef, 
  set, 
  push, 
  onValue, 
  remove, 
  update 
} from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  X, 
  Upload, 
  Loader2, 
  Check,
  AlertCircle,
  CheckCircle,
  ShoppingBag
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ManageProducts = () => {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([
    { id: 'm1', name: 'Milk' },
    { id: 'g1', name: 'Ghee' },
    { id: 'b1', name: 'Butter' },
    { id: 's1', name: 'Sweets' },
    { id: 'f1', name: 'Flavoured Products' },
    { id: 'v1', name: 'Vegetables' },
    { id: 't1', name: 'Traditional Products' },
    { id: 'sn1', name: 'Spicy Snacks' },
    { id: 'y1', name: 'Yogurt' }
  ]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formLoading, setFormLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [dbConnected, setDbConnected] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Milk',
    description: '',
    price: '',
    badge: 'Pure Milk',
    inStock: true
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const location = useLocation();

  useEffect(() => {
    if (!rtdb) return;
    
    // Check connection
    const connectedRef = rtdbRef(rtdb, '.info/connected');
    onValue(connectedRef, (snap) => {
      setDbConnected(snap.val() === true);
    });

    // Set up Realtime Database listener
    const productsRef = rtdbRef(rtdb, 'products');
    const unsubscribe = onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      console.log("RTDB Data Received:", data);
      
      if (data) {
        // Handle both object and array formats
        const items = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        
        // Sort by category manually
        items.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        setProducts(items);
      } else {
        setProducts([]);
      }
    }, (err) => {
      console.error("RTDB Listener Error:", err);
      setError(true);
    });

    fetchCategories();
    if (location.state?.openAddModal) {
      setIsModalOpen(true);
    }

    return () => unsubscribe();
  }, [location]);

  const fetchCategories = async () => {
    try {
      if (!db) return;
      const categoriesRef = collection(db, 'categories');
      const q = query(categoriesRef, orderBy('name'));
      const querySnapshot = await getDocs(q);
      let items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      const defaultCategories = [
        'Milk', 'Ghee', 'Butter', 'Sweets', 'Flavoured Products', 
        'Vegetables', 'Traditional Products', 'Spicy Snacks', 'Yogurt'
      ];

      let needsRefresh = false;
      for (const catName of defaultCategories) {
        // Check if category exists (case-insensitive)
        const exists = items.some(item => item.name.toLowerCase() === catName.toLowerCase());
        if (!exists) {
          console.log(`Seeding category: ${catName}`);
          await addDoc(categoriesRef, {
            name: catName,
            slug: catName.toLowerCase().replace(/\s+/g, '-'),
            createdAt: new Date().toISOString()
          });
          needsRefresh = true;
        }
      }

      if (needsRefresh) {
        const refreshedSnapshot = await getDocs(q);
        items = refreshedSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      }
      
      setCategories(items);
      // Auto-set the first category if none selected
      if (items.length > 0 && !formData.category) {
        setFormData(prev => ({ ...prev, category: items[0].name }));
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // fetchProducts is now handled by the listener in useEffect

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result); // This is the Base64 string
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const compressImage = (base64Str) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError(false);
    try {
      // Use the Base64 string from imageFile state if a new image was selected
      let imageUrl = imageFile || editingProduct?.image || '';

      // Aggressive compression for RTDB Base64 storage
      if (imageFile && typeof imageFile === 'string' && imageFile.startsWith('data:image')) {
        imageUrl = await compressImage(imageFile);
      }

      const productData = {
        ...formData,
        image: imageUrl,
        updatedAt: new Date().toISOString()
      };

      if (editingProduct) {
        await update(rtdbRef(rtdb, `products/${editingProduct.id}`), productData);
      } else {
        const newProductRef = push(rtdbRef(rtdb, 'products'));
        await set(newProductRef, {
          ...productData,
          createdAt: new Date().toISOString()
        });
      }

      setIsModalOpen(false);
      resetForm();
      // fetchProducts is now a listener, so no need to call it manually
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error saving product:", err);
      setError(true);
      setTimeout(() => setError(false), 4000);
    } finally {
      setFormLoading(false);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId || !rtdb) return;
    
    setIsDeleteModalOpen(false);
    setFormLoading(true);
    try {
      await remove(rtdbRef(rtdb, `products/${deleteId}`));
      
      // Optimistic update
      setProducts(prev => prev.filter(p => p.id !== deleteId));
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Error deleting product:", err);
      setError(true);
      setTimeout(() => setError(false), 4000);
    } finally {
      setFormLoading(false);
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: categories.length > 0 ? categories[0].name : '',
      description: '',
      price: '',
      badge: 'Pure Milk',
      inStock: true
    });
    setImageFile(null);
    setImagePreview(null);
    setEditingProduct(null);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      badge: product.badge || 'Pure Milk',
      inStock: product.inStock
    });
    setImagePreview(product.image);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      await addDoc(collection(db, 'categories'), {
        name: newCategoryName.trim(),
        slug: newCategoryName.trim().toLowerCase().replace(/\s+/g, '-'),
        createdAt: new Date().toISOString()
      });
      setNewCategoryName('');
      fetchCategories();
    } catch (error) {
      console.error("Error adding category:", error);
    }
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Delete this category?')) {
      try {
        await deleteDoc(doc(db, 'categories', id));
        fetchCategories();
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-slate-900">{t('products.title')}</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-slate-500 font-medium">{t('products.subtitle')}</p>
            <div className={`w-2 h-2 rounded-full ${dbConnected ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} title={dbConnected ? 'Database Connected' : 'Database Disconnected'}></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 py-3 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center gap-4 group"
          >
            <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <ShoppingBag size={20} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                {language === 'EN' ? 'Total' : 'एकूण'}
              </p>
              <p className="text-lg font-display font-black text-slate-900 leading-none">
                {products.length}
              </p>
            </div>
          </motion.div>
          <button 
            onClick={() => { resetForm(); setIsModalOpen(true); }}
            className="btn-primary !py-4 px-8 flex items-center justify-center gap-2 shadow-xl shadow-primary/20"
          >
            <Plus size={20} />
            <span>{t('products.addProduct')}</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border border-slate-100">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder={t('products.searchPlaceholder')}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-primary/20 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('products.table.image')}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('products.table.name')}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('products.table.price')}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('products.table.rating')}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('products.table.likes')}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">{t('products.table.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <motion.tr 
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50/30 transition-colors group"
                  >
                    <td className="px-8 py-4">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <div>
                        <h4 className="font-display font-bold text-slate-900 text-base">{product.name}</h4>
                        <span className="text-[10px] bg-primary/5 text-primary px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">
                          {product.category ? t(`analytics.categories.${product.category.toLowerCase().replace(/\s+/g, '')}`) : ''}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-center">
                      <div className="flex flex-col">
                        <span className="text-base font-display font-black text-slate-900">₹{product.price}</span>
                        <span className="text-[10px] text-primary font-bold uppercase tracking-widest">{product.badge || 'Pure Milk'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-center">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1 text-amber-400">
                          <span className="text-sm font-black">{product.rating || '0.0'}</span>
                          <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">{product.ratingCount || '0'} {t('products.table.reviews')}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-rose-500">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M10 18.35l-1.45-1.32C3.4 12.36 1 10.28 1 7.5 1 5.22 2.78 3.5 5 3.5c1.24 0 2.43.58 3.2 1.5C9 4.08 10.16 3.5 11.4 3.5c2.22 0 4 1.72 4 4 0 2.78-2.4 4.86-7.55 9.54L10 18.35z"/></svg>
                        <span className="text-sm font-black">{product.likes || '0'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => openEditModal(product)}
                          className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold text-xs hover:bg-primary hover:text-white transition-all shadow-sm"
                        >
                          {t('products.table.edit')}
                        </button>
                        <button 
                          onClick={() => confirmDelete(product.id)}
                          className="px-4 py-2 bg-red-50 text-red-500 rounded-xl font-bold text-xs hover:bg-red-500 hover:text-white transition-all shadow-sm"
                        >
                          {t('products.table.delete')}
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-24 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                        <ShoppingBag size={40} />
                      </div>
                      <h3 className="text-xl font-display font-black text-slate-900">{t('products.table.noProducts')}</h3>
                      <p className="text-slate-500 font-medium max-w-xs mt-2">{t('products.table.startAdding')}</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h2 className="text-2xl font-display font-black text-slate-900">{editingProduct ? t('products.modal.editTitle') : t('products.modal.addTitle')}</h2>
                  <p className="text-slate-500 text-sm font-medium">{t('products.modal.fillDetails')}</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.name')}</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-medium"
                      placeholder={t('products.modal.namePlaceholder')}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  {/* Category */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.category')}</label>
                    <div className="relative">
                      <select 
                        required
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-medium appearance-none"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      >
                        <option value="" disabled>{t('products.modal.selectCategory')}</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.name}>
                            {t(`analytics.categories.${cat.name.toLowerCase().replace(/\s+/g, '')}`)}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.description')}</label>
                  <textarea 
                    rows="3"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-medium resize-none"
                    placeholder={t('products.modal.descPlaceholder')}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {/* Price */}
                   <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.price')}</label>
                    <input 
                      required
                      type="number" 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-medium"
                      placeholder="0.00"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                    />
                  </div>
                  {/* Badge */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Badge</label>
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-primary/20 transition-all font-medium appearance-none"
                      value={formData.badge}
                      onChange={(e) => setFormData({...formData, badge: e.target.value})}
                    >
                      <option value="Pure Milk">Pure Milk</option>
                      <option value="Best Seller">Best Seller</option>
                      <option value="Traditional">Traditional</option>
                      <option value="Spicy">Spicy</option>
                      <option value="Refreshing">Refreshing</option>
                      <option value="Premium">Premium</option>
                      <option value="Sweet Delight">Sweet Delight</option>
                      <option value="Organic">Organic</option>
                      <option value="Fresh">Fresh</option>
                    </select>
                  </div>
                  {/* Stock Status */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.stockStatus')}</label>
                    <div 
                      onClick={() => setFormData({...formData, inStock: !formData.inStock})}
                      className={`w-full px-5 py-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all font-bold ${formData.inStock ? 'bg-green-50 border-green-100 text-green-600' : 'bg-red-50 border-red-100 text-red-600'}`}
                    >
                      <span>{formData.inStock ? t('products.modal.inStock') : t('products.modal.outOfStock')}</span>
                      {formData.inStock ? <Check size={18} /> : <AlertCircle size={18} />}
                    </div>
                  </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{t('products.modal.image')}</label>
                  <div className="relative group">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div className="p-8 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center text-center group-hover:border-primary/30 group-hover:bg-primary/5 transition-all">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-2xl shadow-lg mb-4" />
                      ) : (
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4 group-hover:text-primary transition-colors">
                          <Upload size={32} />
                        </div>
                      )}
                      <p className="text-sm font-bold text-slate-600">{t('products.modal.uploadClick')}</p>
                      <p className="text-xs text-slate-400 mt-1">{t('products.modal.uploadLimits')}</p>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4 flex gap-4">
                   <button 
                    type="submit" 
                    disabled={formLoading}
                    className="flex-1 btn-primary !py-4 flex items-center justify-center gap-3 disabled:opacity-70"
                   >
                     {formLoading ? <Loader2 className="animate-spin" size={20} /> : <><Plus size={20} /> <span>{editingProduct ? t('products.modal.updateProduct') : t('products.modal.saveProduct')}</span></>}
                   </button>
                   <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                   >
                     {t('products.modal.cancel')}
                   </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category Management Modal */}
      <AnimatePresence>
        {isCategoryModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCategoryModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h2 className="text-xl font-display font-black text-slate-900">{t('products.categoriesModal.title')}</h2>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mt-1">{t('products.categoriesModal.subtitle')}</p>
                </div>
                <button onClick={() => setIsCategoryModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 space-y-6">
                <form onSubmit={handleAddCategory} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={t('products.categoriesModal.placeholder')}
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-primary/20 transition-all font-medium"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                  />
                  <button type="submit" className="p-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all">
                    <Plus size={20} />
                  </button>
                </form>

                <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                  {categories.map(cat => (
                    <div key={cat.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-100 transition-all">
                      <span className="font-bold text-slate-700">{cat.name}</span>
                      <button 
                        onClick={() => deleteCategory(cat.id)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-0 left-1/2 z-[200] bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-xl"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
              <CheckCircle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm">{t('products.success.saved')} - Done!</p>
              <p className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-0.5">{t('products.success.updated')}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDeleteModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden p-8 text-center"
            >
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 size={40} />
              </div>
              <h3 className="text-xl font-display font-black text-slate-900 mb-2">{t('products.deleteConfirm')}</h3>
              <p className="text-slate-500 text-sm font-medium mb-8">This action cannot be undone. The product will be permanently removed from your catalog.</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  {t('products.modal.cancel')}
                </button>
                <button 
                  onClick={handleDelete}
                  className="flex-1 py-4 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
                >
                  {t('products.table.delete')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-0 left-1/2 z-[200] bg-red-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-xl"
          >
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white">
              <AlertCircle size={18} />
            </div>
            <div>
              <p className="font-bold text-sm">Action Failed</p>
              <p className="text-[10px] text-white/70 font-black uppercase tracking-widest mt-0.5">Something went wrong. Please try again.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageProducts;
