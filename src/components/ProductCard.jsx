const ProductCard = ({ product, onClick, onAddToCart }) => {
  return (
    <div 
      onClick={() => onClick && onClick(product)}
      className="group relative bg-white rounded-[2.5rem] p-4 transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(255,182,193,0.3)] border border-transparent hover:border-pink-50 cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-pink-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transform transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Add to Cart Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart && onAddToCart(product);
          }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-gray-900 px-8 py-3 rounded-2xl font-bold text-sm shadow-xl transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 hover:bg-pink-600 hover:text-white"
        >
          Add to Cart
        </button>

        <div className="absolute top-6 left-6 flex space-x-2">
          {product.category && (
            <span className="bg-white/90 backdrop-blur-md text-pink-600 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
              {product.category}
            </span>
          )}
        </div>
      </div>
      
      <div className="mt-8 px-4 pb-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-['Outfit'] font-bold text-gray-900 group-hover:text-pink-600 transition-colors">
            {product.name}
          </h3>
          <span className="text-xl font-black text-gray-900">{product.price}</span>
        </div>
        <div className="flex items-center space-x-1 text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-gray-400 text-xs ml-2 font-medium">(48 Reviews)</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
