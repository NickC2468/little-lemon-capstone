import React, { useState } from 'react';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('Lunch');
  const categories = ["Lunch", "Mains", "Desserts", "A La Carte", "Specials"];

  const menuItems = [
    {
      title: "Greek Salad",
      description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago-style dressing.",
      price: "$12.99",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&auto=format&fit=crop&q=60" // Placeholder food image
    },
    {
      title: "Brushetta",
      description: "Our Bruschetta is made from grilled bread that has been smeared with garlic, seasoned with salt and olive oil.",
      price: "$7.99",
      image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&auto=format&fit=crop&q=60"
    },
    {
      title: "Steak",
      description: "Premium grilled ribeye steak seasoned with house herbs and served with garlic butter.",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <section className="menu-section">
      <h3>OUR MENU</h3>
      
      <div className="categories-container">
        {categories.map((cat) => (
          <button 
            key={cat} 
            className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <hr className="divider" />

      <div className="menu-list">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-card">
            <div className="menu-card-text">
              <h4>{item.title}</h4>
              <p className="menu-desc">{item.description}</p>
              <p className="menu-price">{item.price}</p>
            </div>
            <img src={item.image} alt={item.title} className="menu-card-img" aria-label={item.title} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;