import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const menuItems = [
    // Hot Drinks
    { id: 1, name: 'Cappuccino', price: 120, image: '/images/cappucino.jpg', description: 'A classic cappuccino made with espresso, steamed milk, and topped with frothy milk foam.', category: 'hot' },
    { id: 2, name: 'Mocha', price: 150, image: '/images/hot-mocha.jpg', description: 'A rich mocha made with espresso, steamed milk, and chocolate syrup, topped with whipped cream.', category: 'hot' },
    { id: 3, name: 'Espresso', price: 100, image: '/images/espresso.jpg', description: 'A strong shot of espresso made from finely ground coffee beans, perfect for a quick pick-me-up.', category: 'hot' },
    { id: 4, name: 'Hot Chocolate', price: 110, image: '/images/hot-chocolate.jpg', description: 'A rich and creamy hot chocolate made with the finest cocoa and milk.', category: 'hot' },
    // Cold Drinks
    { id: 5, name: 'Iced Latte', price: 130, image: '/images/iced-latte.jpg', description: 'Chilled espresso and cold milk served over ice, perfect for a hot day.', category: 'cold' },
    { id: 6, name: 'Iced Mocha', price: 140, image: '/images/iced-mocha.jpg', description: 'A delicious mix of espresso, chocolate, and milk served over ice.', category: 'cold' },
    { id: 7, name: 'Cold Brew', price: 125, image: '/images/cold-brew.jpg', description: 'Smooth, cold brewed coffee served chilled over ice.', category: 'cold' },
    // Desserts
    { id: 8, name: 'Macarons', price: 60, image: '/images/macaroon.jpg', description: 'Delicate, colorful macarons with a crispy shell and soft filling.', category: 'dessert' },
    { id: 9, name: 'Chocolate Cake', price: 180, image: '/images/chocolate-cake.jpg', description: 'Rich, moist chocolate cake layered with creamy chocolate frosting.', category: 'dessert' },
    { id: 10, name: 'Cheesecake', price: 170, image: '/images/cheesecake.jpg', description: 'Classic creamy cheesecake on a graham cracker crust, topped with fresh fruit.', category: 'dessert' },
    // Snacks
    { id: 11, name: 'Croissant', price: 75, image: '/images/croissant.jpg', description: 'Buttery, flaky croissant perfect for breakfast or as a snack.', category: 'snack' },
    { id: 12, name: 'Muffin', price: 65, image: '/images/muffin.jpg', description: 'Soft and fluffy muffin with your choice of blueberry or chocolate chip.', category: 'snack' },
    { id: 13, name: 'Sandwich', price: 150, image: '/images/sandwich.jpg', description: 'A hearty sandwich with fresh ingredients, perfect for a light meal.', category: 'snack' },
  ];

  const openModal = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const proceedToCheckout = () => {
    setCheckoutItem(selectedItem);
    setSelectedItem(null);
  };

  const closeCheckout = () => {
    setCheckoutItem(null);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    // Here you can handle the order submission, e.g., send to API
    alert('Order submitted successfully!');
    closeCheckout();
  };

  const categories = ['hot', 'cold', 'dessert', 'snack'];
  const categoryTitles = {
    hot: 'Hot Drinks',
    cold: 'Cold Drinks',
    dessert: 'Desserts',
    snack: 'Snacks'
  };

  return (
    <div className="menu-page">
      <h1>Our Menu</h1>

      {categories.map(category => (
        <div key={category}>
          <h2>{categoryTitles[category]}</h2>
          <div className="menu-items">
            {menuItems.filter(item => item.category === category).map(item => (
              <div key={item.id} className="menu-card" onClick={() => openModal(item)}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p className="price">₱{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Modal */}
      {selectedItem && (
        <div className="modal" style={{ display: 'block' }} onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>&times;</span>
            <div className="modal-container">
              <div className="modal-left">
                <img src={selectedItem.image} alt={selectedItem.name} />
              </div>
              <div className="modal-right">
                <h2>{selectedItem.name}</h2>
                <p>{selectedItem.description}</p>
                <p>₱{selectedItem.price}</p>
                <button onClick={proceedToCheckout}>Proceed to Checkout</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutItem && (
        <div className="modal" style={{ display: 'block' }} onClick={closeCheckout}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeCheckout}>&times;</span>
            <h2 className="checkout-title">Checkout Form</h2>
            <br />
            <form onSubmit={handleOrderSubmit}>
              <div className="form-group">
                <label htmlFor="customer-name">Name:</label>
                <input type="text" id="customer-name" name="customer-name" required />
              </div>
              <div className="form-group">
                <label htmlFor="customer-email">Email:</label>
                <input type="email" id="customer-email" name="customer-email" required />
              </div>
              <div className="form-group">
                <label htmlFor="customer-address">Address:</label>
                <textarea id="customer-address" name="customer-address" rows="3" required></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="quantity">Quantity:</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>
              <input type="hidden" name="item" value={checkoutItem.name} />
              <input type="hidden" name="total_price" value={(quantity * checkoutItem.price).toFixed(2)} />
              <div className="form-group">
                <strong>Total Price: ₱{(quantity * checkoutItem.price).toFixed(2)}</strong>
              </div>
              <div className="form-buttons">
                <button type="submit">Submit Order</button>
                <button type="button" onClick={closeCheckout}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer>
        <p>© 2025 Boca Dulce Coffee Shop | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Menu;