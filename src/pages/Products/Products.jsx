import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { productsData } from '../../data/productsData';
import './Products.css';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(productsData);
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState('all');

  const categories = [
    { value: 'all', label: 'Barcha kategoriyalar' },
    { value: 'konditsioner', label: 'Konditsionerlar' },
    { value: 'sovutgich', label: 'Sovutgichlar' },
    { value: 'kir-yuvish', label: 'Kir yuvish mashinalari' },
    { value: 'televizor', label: 'Televizorlar' },
    { value: 'boshqa', label: 'Boshqa texnikalar' }
  ];

  const priceRanges = [
    { value: 'all', label: 'Barcha narxlar' },
    { value: '0-1000000', label: '1 mln so\'m gacha' },
    { value: '1000000-3000000', label: '1-3 mln so\'m' },
    { value: '3000000-5000000', label: '3-5 mln so\'m' },
    { value: '5000000-999999999', label: '5 mln so\'m dan yuqori' }
  ];

  useEffect(() => {
    filterProducts();
  }, [searchTerm, selectedCategory, priceRange]);

  const filterProducts = () => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Price filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(product => {
        const price = product.price;
        return price >= min && price <= max;
      });
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('uz-UZ').format(price) + ' so\'m';
  };

  const calculateDiscountedPrice = (price, discountPercent) => {
    return price - (price * discountPercent / 100);
  };

  return (
    <div className="products fade-in">
      <div className="container">
        <div className="products-header">
          <h1>Mahsulotlar</h1>
          <p>Bizning keng assortimentimizdan o'zingizga mos mahsulotni toping</p>
        </div>

        {/* Filters */}
        <div className="filters">
          {/* Search Bar */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Mahsulot nomi bo'yicha qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <i className="fas fa-search search-icon"></i>
          </div>

          {/* Category Filter */}
          <div className="filter-group">
            <label>Kategoriya:</label>
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div className="filter-group">
            <label>Narx oralig'i:</label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="filter-select"
            >
              {priceRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>{filteredProducts.length} ta mahsulot topildi</p>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card slide-in">
                <Link to={`/products/${product.id}`} className="product-link">
                  <div className="product-image">
                    <img src={product.imageUrl || "/placeholder.svg"} alt={product.name} />
                    {product.discountPercent > 0 && (
                      <div className="discount-badge">
                        -{product.discountPercent}%
                      </div>
                    )}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-price">
                      {product.discountPercent > 0 ? (
                        <>
                          <span className="original-price">
                            {formatPrice(product.price)}
                          </span>
                          <span className="discounted-price">
                            {formatPrice(calculateDiscountedPrice(product.price, product.discountPercent))}
                          </span>
                        </>
                      ) : (
                        <span className="current-price">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
                <div className="product-actions">
                  <button className="btn btn-primary add-to-cart-btn">
                    <i className="fas fa-shopping-cart"></i>
                    Savatga qo'shish
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-products">
              <i className="fas fa-search"></i>
              <h3>Mahsulot topilmadi</h3>
              <p>Qidiruv shartlaringizni o'zgartirib ko'ring</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
