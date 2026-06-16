import React from 'react';

function About() {
  return (
    <section className="about-section" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>About Little Lemon</h1>
      <h2>A Chicago Tradition</h2>
      <p style={{ lineHeight: '1.6' }}>
        Based in the heart of Chicago, Little Lemon is a family-owned Mediterranean restaurant focused on traditional recipes served with a modern twist. 
      </p>
      <p style={{ lineHeight: '1.6' }}>
        Chefs Mario and Adrian source all seasonal ingredients locally to ensure each recipe stays true to its authentic origins while pushing creative boundaries.
      </p>
      <img 
        src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&auto=format&fit=crop&q=60" 
        alt="Little Lemon Chefs Mario and Adrian" 
        style={{ width: '100%', borderRadius: '8px', marginTop: '1rem' }} 
      />
    </section>
  );
}

export default About;