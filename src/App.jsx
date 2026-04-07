import { useState } from 'react';
import './App.css';

function App() {
  // Sample products data
  const [products] = useState([
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Chuột', price: 29.99 },
    { id: 3, name: 'Bàn phím', price: 79.99 },
    { id: 4, name: 'Monitor', price: 349.99 },
    { id: 5, name: 'Headphone', price: 199.99 },
  ]);

  const [cart, setCart] = useState([]);
  const [view, setView] = useState('products'); // 'products' or 'cart'

  // Add product to cart
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      // If product already in cart, increase quantity
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // If new product, add with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increase product quantity
  const increaseQuantity = (productId) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  // Decrease product quantity
  const decreaseQuantity = (productId) => {
    setCart(cart.map(item =>
      item.id === productId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0));
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Calculate total price using reduce
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Calculate total quantity
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <header className="header">
        <h1>🛒 Giỏ Hàng Đơn Giản</h1>
        <div className="nav-buttons">
          <button
            className={`nav-btn ${view === 'products' ? 'active' : ''}`}
            onClick={() => setView('products')}
          >
            Danh Sách Sản Phẩm
          </button>
          <button
            className={`nav-btn ${view === 'cart' ? 'active' : ''}`}
            onClick={() => setView('cart')}
          >
            Giỏ Hàng ({totalQuantity})
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Products View */}
        {view === 'products' && (
          <section className="products-section">
            <h2>Danh Sách Sản Phẩm</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <h3>{product.name}</h3>
                  <p className="price">${product.price.toFixed(2)}</p>
                  <button
                    className="add-btn"
                    onClick={() => addToCart(product)}
                  >
                    Thêm vào giỏ
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cart View */}
        {view === 'cart' && (
          <section className="cart-section">
            <h2>Giỏ Hàng</h2>
            {cart.length === 0 ? (
              <p className="empty-cart">Giỏ hàng trống</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="item-info">
                        <h3>{item.name}</h3>
                        <p className="item-price">
                          ${item.price.toFixed(2)} × {item.quantity}
                        </p>
                      </div>
                      <div className="item-controls">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          −
                        </button>
                        <span className="qty-display">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>
                      <div className="item-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Tổng số mặt hàng:</span>
                    <strong>{totalQuantity}</strong>
                  </div>
                  <div className="summary-row total">
                    <span>Tổng tiền:</span>
                    <strong>${totalPrice.toFixed(2)}</strong>
                  </div>
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
