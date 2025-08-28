import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsData } from '../../data/productsData';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundProduct = productsData.find(p => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  if (!product) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Mahsulot yuklanmoqda...</p>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
  };

  const calculateDiscountedPrice = (price, discountPercent) => {
    return price - (price * discountPercent / 100);
  };

  const handleAddToCart = () => {
    // Bu yerda savatga qo'shish funksiyasi bo'ladi (backend bilan ishlash uchun)
    alert(`${product.name} savatga qo'shildi! Miqdor: ${quantity}`);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  // Tegishli mahsulotlar (bir xil kategoriyadan)
  const relatedProducts = productsData
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-details fade-in">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Bosh sahifa</Link>
          <span>/</span>
          <Link to="/products">Mahsulotlar</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-details-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image">
              <img 
                src={product.imageUrl || "/placeholder.svg"} 
                alt={product.name}
                className="main-product-image"
              />
              {product.discountPercent > 0 && (
                <div className="discount-badge">
                  -{product.discountPercent}%
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
              <span className="rating-text">(4.5) 127 ta sharh</span>
            </div>

            <div className="product-price">
              {product.discountPercent > 0 ? (
                <>
                  <span className="original-price">
                    {formatPrice(product.price)}
                  </span>
                  <span className="discounted-price">
                    {formatPrice(calculateDiscountedPrice(product.price, product.discountPercent))}
                  </span>
                  <span className="savings">
                    {formatPrice(product.price - calculateDiscountedPrice(product.price, product.discountPercent))} tejash
                  </span>
                </>
              ) : (
                <span className="current-price">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <div className="product-description">
              <h3>Mahsulot haqida</h3>
              <p>{product.description}</p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="purchase-section">
              <div className="quantity-selector">
                <label>Miqdor:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                className="btn btn-primary add-to-cart-btn"
              >
                <i className="fas fa-shopping-cart"></i>
                Savatga qo'shish
              </button>
            </div>

            {/* Product Features */}
            <div className="product-features">
              <div className="feature">
                <i className="fas fa-truck"></i>
                <span>Bepul yetkazib berish</span>
              </div>
              <div className="feature">
                <i className="fas fa-shield-alt"></i>
                <span>Rasmiy kafolat</span>
              </div>
              <div className="feature">
                <i className="fas fa-tools"></i>
                <span>Bepul o'rnatish</span>
              </div>
              <div className="feature">
                <i className="fas fa-headset"></i>
                <span>24/7 qo'llab-quvvatlash</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="technical-specs">
          <h2>Texnik xususiyatlari</h2>
          <div className="specs-grid">
            {Object.entries(product.technicalSpecs).map(([key, value]) => (
              <div key={key} className="spec-item">
                <span className="spec-label">{key}:</span>
                <span className="spec-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>O'xshash mahsulotlar</h2>
            <div className="related-products-grid">
              {relatedProducts.map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/products/${relatedProduct.id}`}
                  className="related-product-card"
                >
                  <div className="related-product-image">
                    <img src={relatedProduct.imageUrl || "/placeholder.svg"} alt={relatedProduct.name} />
                    {relatedProduct.discountPercent > 0 && (
                      <div className="discount-badge">
                        -{relatedProduct.discountPercent}%
                      </div>
                    )}
                  </div>
                  <div className="related-product-info">
                    <h4>{relatedProduct.name}</h4>
                    <div className="related-product-price">
                      {relatedProduct.discountPercent > 0 ? (
                        <>
                          <span className="original-price">
                            {formatPrice(relatedProduct.price)}
                          </span>
                          <span className="discounted-price">
                            {formatPrice(calculateDiscountedPrice(relatedProduct.price, relatedProduct.discountPercent))}
                          </span>
                        </>
                      ) : (
                        <span className="current-price">
                          {formatPrice(relatedProduct.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
