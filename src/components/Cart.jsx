const Cart = ({ isOpen, onClose, items = [], setItems }) => {
  const subtotal = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', '')) || 0;
    return sum + (price * item.quantity);
  }, 0);

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  return (
    <div className={`fixed inset-0 z-[100] transition-all duration-500 ${isOpen ? 'visible' : 'invisible'}`}>
      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col p-8 lg:p-12">
          {/* Header */}
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-['Outfit'] font-black text-gray-900 uppercase tracking-tight">Your Cart</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Items List */}
          <div className="flex-grow overflow-y-auto no-scrollbar -mx-4 px-4">
            {items.length > 0 ? (
              <div className="space-y-8">
                {items.map((item) => (
                  <div key={item.id} className="flex space-x-6 items-center group">
                    <div className="w-24 h-24 bg-pink-50 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-gray-900">{item.name}</h4>
                        <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      <p className="text-pink-600 font-bold text-sm mb-4">{item.price}</p>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border border-gray-100 rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 hover:bg-gray-50 text-gray-400">-</button>
                          <span className="px-3 py-1 font-bold text-sm text-gray-900 border-x border-gray-100">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 hover:bg-gray-50 text-gray-400">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center text-pink-600 mb-2">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 11h14l1 12H4L5 11z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900">Your cart is empty</h4>
                <p className="text-gray-400 text-sm max-w-[200px]">Seems like you haven't added any sweet treats yet.</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="pt-8 mt-auto border-t border-gray-100">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-1">Subtotal</p>
                <p className="text-gray-500 text-xs italic">Shipping & taxes calculated at checkout</p>
              </div>
              <span className="text-3xl font-['Outfit'] font-black text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <button 
              disabled={items.length === 0}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-xl active:scale-95 ${
                items.length > 0 
                ? 'bg-pink-600 text-white hover:bg-gray-900' 
                : 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none'
              }`}
            >
              Checkout Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
