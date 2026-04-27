const menuCategories = [
  {
    name: 'Signature Cakes',
    items: [
      { name: 'Red Velvet Royale', price: '$55', desc: 'Cream cheese frosting & cocoa' },
      { name: 'Midnight Truffle', price: '$65', desc: '70% Dark chocolate ganache' },
      { name: 'Vanilla Bean Dream', price: '$48', desc: 'Madagascar vanilla & berries' }
    ]
  },
  {
    name: 'Gourmet Cupcakes',
    items: [
      { name: 'Salted Caramel', price: '$4.50', desc: 'Dulce de leche center' },
      { name: 'Lemon Meringue', price: '$4.50', desc: 'Zesty curd & toasted fluff' },
      { name: 'Pistachio Rose', price: '$5.00', desc: 'Crushed nuts & floral notes' }
    ]
  },
  {
    name: 'Tea Time Treats',
    items: [
      { name: 'Almond Croissant', price: '$6.00', desc: 'Double baked & flaky' },
      { name: 'Classic Macarons', price: '$12.00', desc: 'Box of 6 assorted flavors' }
    ]
  }
];

const Menu = () => {
  return (
    <section className="py-24 bg-white min-h-screen pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-pink-600 font-['Outfit'] font-black uppercase tracking-[0.2em] text-sm mb-4">The Collection</h2>
          <h3 className="text-4xl md:text-6xl font-['Outfit'] font-black text-gray-900 uppercase tracking-tighter">Our Sweet Menu</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {menuCategories.map((cat) => (
            <div key={cat.name}>
              <h4 className="text-2xl font-['Outfit'] font-black text-pink-600 mb-8 uppercase border-b-2 border-pink-50 pb-2">
                {cat.name}
              </h4>
              <div className="space-y-8">
                {cat.items.map((item) => (
                  <div key={item.name} className="group cursor-pointer">
                    <div className="flex justify-between items-baseline mb-1">
                      <h5 className="text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors">
                        {item.name}
                      </h5>
                      <span className="text-lg font-black text-gray-900">{item.price}</span>
                    </div>
                    <p className="text-gray-500 text-sm font-medium">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-pink-50 rounded-[3rem] text-center">
          <h4 className="text-2xl font-['Outfit'] font-black text-gray-900 mb-4 uppercase">Looking for something unique?</h4>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">We specialize in custom creations for weddings, birthdays, and special events.</p>
          <button className="bg-pink-600 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-900 transition-all shadow-lg shadow-pink-200">
            Request Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
