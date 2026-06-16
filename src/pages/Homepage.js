import React from 'react';
import { Link } from 'react-router-dom';

function Homepage() {
  const specials = [
    {
      title: "Greek salad",
      price: "$12.99",
      description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&auto=format&fit=crop&q=60"
    },
    {
      title: "Bruchetta",
      price: "$ 5.99",
      description: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
      image: "https://images.unsplash.com/photo-1572656631137-7935297eff55?w=500&auto=format&fit=crop&q=60"
    },
    {
      title: "Lemon Dessert",
      price: "$ 5.00",
      description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
      image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=60"
    }
  ];

  return (
    <main className="homepage-container">
      {/* The duplicate hero-banner section has been removed from here */}
      
      {/* Main Specials Content Display */}
      <section className="specials-section">
        <h3>Specials</h3>
        
        <div className="specials-grid">
          {specials.map((item, index) => (
            <article key={index} className="specials-card">
              <div className="card-image-wrapper">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h4>{item.title}</h4>
                  <span className="price">{item.price}</span>
                </div>
                <p className="description">{item.description}</p>
                <div className="card-footer">
                  <Link to="/menu" className="delivery-link">Order a delivery</Link>
                  <span className="delivery-icon">🛵</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Homepage;