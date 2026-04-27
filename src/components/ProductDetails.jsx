import ProductCard from './ProductCard';

const ProductDetails = ({ product, relatedProducts, onBack }) => {
  if (!product) return null;

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-500 hover:text-pink-600 transition-colors mb-12 group"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-black uppercase tracking-widest text-xs">Back to Collection</span>
        </button>

        {/* Main Product Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
          {/* Image Column */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-pink-50 rounded-[4rem] group-hover:bg-pink-100 transition-colors duration-700"></div>
            <img 
              src={product.image} 
              alt={product.name} 
              className="relative z-10 w-full rounded-[3rem] shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>

          {/* Details Column */}
          <div className="flex flex-col justify-center">
            <span className="text-pink-600 font-['Outfit'] font-black uppercase tracking-[0.3em] text-xs mb-4">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-['Outfit'] font-black text-gray-900 uppercase tracking-tighter mb-6 leading-none">
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-3xl font-black text-gray-900">{product.price}</span>
              <div className="h-6 w-px bg-gray-200"></div>
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-2 text-gray-400 text-sm font-bold">(24 Reviews)</span>
              </div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed font-medium mb-12">
              Our signature masterpiece, handcrafted with the finest organic ingredients and a touch of artisanal magic. Perfect for making your most cherished moments truly unforgettable.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-bold text-gray-700">Available for Next Day Delivery</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <span className="font-bold text-gray-700">Customizable Message & Flavors</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="flex-1 bg-pink-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-900 transition-all shadow-xl shadow-pink-200">
                Add to Cart
              </button>
              <button className="flex-1 border-2 border-gray-100 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:border-pink-600 hover:text-pink-600 transition-all">
                Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-32">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-3xl font-['Outfit'] font-black text-gray-900 uppercase tracking-tight">Customer Reviews</h2>
            <button className="text-pink-600 font-black uppercase tracking-widest text-xs border-b-2 border-pink-600 pb-1">Write a Review</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: 'Emily R.', date: '2 days ago', text: 'Simply the best cake I have ever ordered! The texture was perfect and it looked stunning.' },
              { name: 'Michael T.', date: '1 week ago', text: 'Carlos never disappoints. The attention to detail is world-class. My daughter loved her birthday cake!' }
            ].map((review, i) => (
              <div key={i} className="p-10 bg-gray-50 rounded-[2.5rem] border border-transparent hover:border-pink-100 transition-all">
                <div className="flex items-center space-x-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 font-medium mb-6 leading-relaxed italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-black text-gray-900 text-sm uppercase">{review.name}</span>
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products Section */}
        <div>
          <h2 className="text-3xl font-['Outfit'] font-black text-gray-900 uppercase tracking-tight mb-16">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
