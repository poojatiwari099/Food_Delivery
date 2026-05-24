import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { url, addToCart, food_list } = useContext(StoreContext);
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Customization states
    const [size, setSize] = useState('small');
    const [quantity, setQuantity] = useState(1);
    const [spicyLevel, setSpicyLevel] = useState('Medium');
    const [toppings, setToppings] = useState([]);
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

    const toppingList = ['Extra Cheese', 'Mushrooms', 'Olives', 'Onions', 'Bell Peppers'];

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`${url}/api/food/${id}`);
                if (response.data.success) {
                    setProduct(response.data.data);
                    fetchRelated(response.data.data.category);
                }
            } catch (error) {
                console.error("Error fetching product", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchRelated = async (category) => {
            try {
                const response = await axios.get(`${url}/api/food/category?category=${category}`);
                if (response.data.success) {
                    setRelatedProducts(response.data.data.filter(item => item._id !== id));
                }
            } catch (error) {
                console.error("Error fetching related products", error);
            }
        };

        fetchProduct();
        window.scrollTo(0, 0);
    }, [id, url]);

    const handleToppingChange = (topping) => {
        if (toppings.includes(topping)) {
            setToppings(toppings.filter(t => t !== topping));
        } else {
            setToppings([...toppings, topping]);
        }
    };

    const handleAddReview = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${url}/api/food/review`, {
                productId: id,
                userName: "Guest User", // In real app, get from auth
                rating: newReview.rating,
                comment: newReview.comment
            });
            if (response.data.success) {
                setProduct(response.data.data);
                setNewReview({ rating: 5, comment: '' });
                alert("Review added successfully!");
            }
        } catch (error) {
            console.error("Error adding review", error);
        }
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product._id, size, toppings);
        }
        alert(`${product.name} added to cart!`);
    };

    if (loading) return <div className="loader">Loading...</div>;
    if (!product) return <div className="error">Product not found</div>;

    const currentPrice = product.sizes ? (product.sizes[size] || product.price) : product.price;
    const toppingsPrice = toppings.length * 10;
    const totalPrice = (currentPrice + toppingsPrice) * quantity;

    return (
        <div className='product-details'>
            <div className="breadcrumb">
                {/* <span onClick={() => navigate('/')}>Home</span> / <span>{product.category}</span> / <span>{product.name}</span> */}
            </div>

            <div className="product-display">
                <div className="product-display-left">
                    {/* <div className="badge">BESTSELLER</div> */}
                    <img src={`${url}/images/${product.image}`} alt={product.name} />
                </div>
                <div className="product-display-right">
                    <h1>{product.name}</h1>
                    <div className="product-rating">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < Math.round(product.ratings || 0) ? "star filled" : "star"}>★</span>
                        ))}
                        <span className="rating-count">({product.ratings?.toFixed(1) || 0} Ratings)</span>
                    </div>
                    <div className="product-price-container">
                        <p className="product-price">₹{currentPrice}</p>
                        <span className="total-label">Total Incl. addons: ₹{totalPrice}</span>
                    </div>
                    <p className="product-desc">{product.description}</p>

                    <div className="customization-section">
                        <div className="option-group">
                            <h3>Select Size</h3>
                            <div className="size-options">
                                {['small', 'medium', 'large'].map(s => (
                                    <button 
                                        key={s} 
                                        className={size === s ? 'active' : ''} 
                                        onClick={() => setSize(s)}
                                    >
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                        <div style={{fontSize: '11px', opacity: 0.8}}>₹{product.sizes?.[s] || product.price}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="option-group">
                            <h3>Spicy Level</h3>
                            <select className="spicy-selector" value={spicyLevel} onChange={(e) => setSpicyLevel(e.target.value)}>
                                <option>Mild</option>
                                <option>Medium</option>
                                <option>Hot</option>
                                <option>Extra Hot</option>
                            </select>
                        </div>

                        <div className="option-group">
                            <h3>Extra Toppings <span style={{fontSize: '12px', color: '#ff4c24'}}>(+₹10/each)</span></h3>
                            <div className="toppings-grid">
                                {toppingList.map(t => (
                                    <label key={t} className="topping-item">
                                        <input 
                                            type="checkbox" 
                                            checked={toppings.includes(t)}
                                            onChange={() => handleToppingChange(t)}
                                        />
                                        <span>{t}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="quantity-cart">
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(q => q + 1)}>+</button>
                            </div>
                            <button className="add-to-cart-btn" onClick={handleAddToCart}>ADD TO CART</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="reviews-section">
                <h2>Customer Reviews</h2>
                <div className="reviews-list">
                    {product.reviews?.length > 0 ? (
                        product.reviews.map((rev, index) => (
                            <div key={index} className="review-card">
                                <div className="review-header">
                                    <strong>{rev.userName}</strong>
                                    <span className="review-stars">{"★".repeat(rev.rating)}</span>
                                </div>
                                <p>{rev.comment}</p>
                                <small>{new Date(rev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</small>
                            </div>
                        ))
                    ) : (
                        <p style={{textAlign: 'center', color: '#999'}}>No reviews yet. Be the first to share your experience!</p>
                    )}
                </div>

                <form className="add-review-form" onSubmit={handleAddReview}>
                    <h3>Leave a Review</h3>
                    <div className="form-grid">
                        <div className="form-group">
                            <label style={{display: 'block', marginBottom: '10px', fontWeight: 600}}>Rating</label>
                            <select 
                                className="spicy-selector"
                                value={newReview.rating} 
                                onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value)})}
                            >
                                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                            </select>
                        </div>
                        <div className="form-group" style={{display: 'flex', alignItems: 'flex-end'}}>
                             <p style={{fontSize: '13px', color: '#666'}}>Your review helps others choose the best food!</p>
                        </div>
                    </div>
                    <div className="form-group">
                        <label style={{display: 'block', marginBottom: '10px', fontWeight: 600}}>Your Feedback</label>
                        <textarea 
                            required
                            value={newReview.comment} 
                            onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                            placeholder="Tell us what you loved about this dish..."
                        />
                    </div>
                    <button type="submit" className="submit-review-btn">Submit My Review</button>
                </form>
            </div>

            <div className="related-products">
                <h2>You Might Also Like</h2>
                <div className="related-grid">
                    {relatedProducts.slice(0, 4).map(item => (
                        <div key={item._id} className="related-card" onClick={() => navigate(`/product/${item._id}`)}>
                            <img src={`${url}/images/${item.image}`} alt={item.name} />
                            <h4>{item.name}</h4>
                            <p>₹{item.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
