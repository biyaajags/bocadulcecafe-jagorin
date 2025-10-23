import React from 'react';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <a href="/" style={{ color: '#8B4513', textDecoration: 'none' }}>Go back to Home</a>
    </div>
  );
};

export default NotFound;