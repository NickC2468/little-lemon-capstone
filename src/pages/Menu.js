import React from 'react';

function Menu() {
  const fullMenu = [
    { title: "Greek Salad", price: "$12.99", desc: "Crispy lettuce, peppers, olives, and feta cheese." },
    { title: "Bruschetta", price: "$5.99", desc: "Grilled bread smeared with garlic, tomatoes, and olive oil." },
    { title: "Lemon Dessert", price: "$5.00", desc: "Fresh from grandma's recipe book, authentic and sweet." },
    { title: "Grilled Steak", price: "$24.99", desc: "Premium ribeye seasoned with house herbs." }
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ color: '#495E57', borderBottom: '2px solid #F4CE14', paddingBottom: '0.5rem' }}>Our Menu</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
        {fullMenu.map((item, index) => (
          <div key={index} style={{ background: '#EDEFEE', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <h4>{item.title}</h4>
              <span style={{ color: '#EE9972' }}>{item.price}</span>
            </div>
            <p style={{ margin: '0.5rem 0 0 0', color: '#495E57', fontSize: '0.95rem' }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;