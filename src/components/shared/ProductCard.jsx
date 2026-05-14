import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ShoppingCart, Eye, Star, Heart, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { rtdb } from '../../firebase';
import { ref as rtdbRef, update, increment, get } from 'firebase/database';

const ProductCard = ({ product, onQuickView, language, index }) => {
  const { addToCart, favorites, toggleFavorite } = useCart();
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const isLiked = favorites.includes(product.id);

  const handleLike = async () => {
    if (!rtdb || isUpdating) return;
    setIsUpdating(true);
    try {
      const productRef = rtdbRef(rtdb, `products/${product.id}`);
      await update(productRef, {
        likes: increment(1)
      });
      toggleFavorite(product.id);
    } catch (err) {
      console.error("Error updating likes:", err);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRate = async (rating) => {
    if (!rtdb || isUpdating) return;
    setIsUpdating(true);
    setUserRating(rating);
    try {
      const productRef = rtdbRef(rtdb, `products/${product.id}`);

      // We need to fetch current total to calculate new average
      const snapshot = await get(productRef);
      const data = snapshot.val();

      const currentTotal = data.ratingTotal || 0;
      const currentCount = data.ratingCount || 0;

      const newTotal = currentTotal + rating;
      const newCount = currentCount + 1;
      const newAverage = (newTotal / newCount).toFixed(1);

      await update(productRef, {
        ratingTotal: newTotal,
        ratingCount: newCount,
        rating: parseFloat(newAverage)
      });
    } catch (err) {
      console.error("Error updating rating:", err);
    } finally {
      setIsUpdating(false);
    }
  };

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHoverRating(0);
  };

  if (!product) return null;

  return (
    <motion.div
      layout
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { 
          opacity: 1, 
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1]
          }
        }
      }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group relative h-full perspective-1000"
    >
      <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-700 border border-slate-100 h-full flex flex-col relative group/card">
        {/* Interactive Glowing Border */}
        <div className="absolute -inset-[1px] bg-gradient-to-br from-primary/0 via-primary/20 to-secondary/0 opacity-0 group-hover:opacity-100 rounded-[2.5rem] blur-sm transition-opacity duration-700 pointer-events-none"></div>

        {/* Image Container with Dynamic Effects */}
        <div 
          style={{ transform: "translateZ(50px)" }}
          className="relative aspect-[4/5] overflow-hidden bg-slate-50 m-2 rounded-[2rem]"
        >
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />

          {/* Dynamic Shine Overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-in-out"></div>
          </div>

          {/* Quick Action Floating Bar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-30 border border-white/50">
            <button
              onClick={() => onQuickView(product)}
              className="p-2.5 text-slate-700 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
              title="Quick View"
            >
              <Eye size={20} />
            </button>
            <div className="w-px h-6 bg-slate-200"></div>
            <button
              onClick={handleLike}
              disabled={isUpdating}
              className={`p-2.5 rounded-xl transition-all ${isLiked ? 'text-red-500 bg-red-50' : 'text-slate-700 hover:text-secondary hover:bg-secondary/10'}`}
              title={isLiked ? "Already Liked" : "Add Like"}
            >
              <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Dynamic Badge */}
          {product.badge && (
            <div className="absolute top-6 left-6 z-20">
              <motion.span
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                className="bg-primary/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 border border-white/20"
              >
                <Sparkles size={10} className="animate-pulse" />
                {product.badge}
              </motion.span>
            </div>
          )}
        </div>

        {/* Dynamic Content Area */}
        <div 
          style={{ transform: "translateZ(30px)" }}
          className="p-8 pt-4 flex flex-col flex-grow bg-gradient-to-b from-white to-slate-50/50"
        >
          <div className="flex items-center gap-1 text-amber-400 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => handleRate(star)}
                disabled={isUpdating}
                className="cursor-pointer"
              >
                <Star
                  size={14}
                  fill={(hoverRating || userRating || product.rating) >= star ? "currentColor" : "none"}
                  strokeWidth={2}
                  className="transition-colors duration-300"
                />
              </motion.button>
            ))}
            <span className="ml-1 text-[10px] font-black text-slate-400 tracking-widest">
              {userRating || product.rating}
            </span>
          </div>

          <h3 className="text-xl font-display font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-slate-500 text-xs leading-relaxed mb-6 line-clamp-2 font-medium opacity-80">
            {product.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">
                {language === 'EN' ? 'Premium Quality' : 'उत्कृष्ट गुणवत्ता'}
              </span>
              <span className="text-xl font-display font-black text-primary leading-none flex items-center gap-1">
                <span className="text-sm font-bold text-slate-400">₹</span>{product.price}
              </span>
            </div>
            <motion.button
              onClick={() => addToCart(product)}
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-primary transition-all shadow-lg shadow-slate-900/10 group/btn overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-primary translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
              <ShoppingCart size={20} className="relative z-10" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
