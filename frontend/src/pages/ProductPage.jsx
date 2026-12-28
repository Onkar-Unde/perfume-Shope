import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaShoppingCart, FaFacebook, FaTwitter, FaWhatsapp, FaLinkedin, FaLink, FaHeart } from 'react-icons/fa';
import ReviewForm from '../components/ReviewForm';
import ImageGallery from '../components/ImageGallery';
import './ProductPage.css';

const API = 'https://perfume-shope.onrender.com';

function Stars({ value }) {
    return (
        <span className="pp-stars" aria-label={`${value} out of 5`}>
            {[1, 2, 3, 4, 5].map(n => (
                <FaStar key={n} className={n <= Math.round(value) ? 'on' : ''} />
            ))}
        </span>
    );
}

function ProductPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [size, setSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');
    const [failed, setFailed] = useState(false);
    const [filter, setFilter] = useState(0);
    const [wishlist, setWishlist] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('wishlist')) || [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        setProduct(null);
        setReviews([]);
        setSize('');
        setQuantity(1);
        setMessage('');
        setFailed(false);
        setFilter(0);

        axios.get(`${API}/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(() => setFailed(true));

        axios.get(`${API}/reviews/${id}`)
            .then(res => setReviews(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (failed) return <p className="pp-state">Could not load this product. Please try again.</p>;
    if (!product) return <p className="pp-state">Loading...</p>;

    const sizes = product.sizes || [];
    const average = reviews.length
        ? reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length
        : 0;

    const liked = wishlist.includes(id);
    const toggleWishlist = () => {
        const next = liked ? wishlist.filter(item => item !== id) : [...wishlist, id];
        setWishlist(next);
        localStorage.setItem('wishlist', JSON.stringify(next));
    };
    const shown = filter ? reviews.filter(r => Number(r.rating) === filter) : reviews;

    const addToCart = () => {
        if (sizes.length && !size) {
            setMessage('Please select a size first.');
            return;
        }
        const chosen = size || 'Free Size';
        let cart = [];
        try {
            cart = JSON.parse(localStorage.getItem('cart')) || [];
        } catch {
            cart = [];
        }
        const existing = cart.find(item => item.name === product.name && item.size === chosen);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({
                id: product._id || product.id,
                name: product.name,
                price: Number(product.price),
                size: chosen,
                image: product.images?.[0],
                quantity
            });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        navigate('/cart');
    };

    const url = window.location.href;
    const link = encodeURIComponent(url);
    const text = encodeURIComponent(`Check out this product: ${product.name}`);
    const shares = [
        ['WhatsApp', `https://api.whatsapp.com/send?text=${text}%20${link}`, FaWhatsapp],
        ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${link}`, FaFacebook],
        ['Twitter', `https://twitter.com/intent/tweet?text=${text}&url=${link}`, FaTwitter],
        ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${link}`, FaLinkedin],
    ];

    const copyLink = () => {
        navigator.clipboard?.writeText(url)
            .then(() => setMessage('Link copied.'))
            .catch(() => setMessage('Could not copy the link.'));
    };

    return (
        <main className="pp">
            <div className="pp-main">
                <div className="pp-gallery">
                    <ImageGallery key={id} images={product.images || []} />
                </div>

                <div className="pp-info">
                    <div className="pp-head">
                        <h1>{product.name}</h1>
                        <button
                            className={`pp-like ${liked ? 'on' : ''}`}
                            onClick={toggleWishlist}
                            aria-pressed={liked}
                            aria-label="Wishlist"
                        >
                            <FaHeart />
                        </button>
                    </div>
                    {reviews.length > 0 && (
                        <a href="#reviews" className="pp-rating">
                            <Stars value={average} /> {average.toFixed(1)} ({reviews.length})
                        </a>
                    )}
                    <p className="pp-price">₹{Number(product.price).toLocaleString('en-IN')}</p>
                    <p className="pp-desc">{product.description}</p>

                    {sizes.length > 0 && (
                        <>
                            <h3>Select size</h3>
                            <div className="pp-sizes">
                                {sizes.map(s => (
                                    <button
                                        key={s}
                                        className={s === size ? 'active' : ''}
                                        aria-pressed={s === size}
                                        onClick={() => { setSize(s); setMessage(''); }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    <div className="pp-buy">
                        <div className="pp-qty">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)} aria-label="Increase quantity">+</button>
                        </div>
                        <button className="pp-add" onClick={addToCart}>
                            <FaShoppingCart /> Add to cart
                        </button>
                    </div>
                    <p className="pp-message" role="status">{message}</p>

                    <div className="pp-share">
                        <span>Share</span>
                        {shares.map(([label, href, Icon]) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                                <Icon />
                            </a>
                        ))}
                        <button onClick={copyLink} aria-label="Copy link"><FaLink /></button>
                    </div>
                </div>
            </div>

            <section id="reviews" className="pp-reviews">
                <h2>Reviews</h2>
                {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}
                {reviews.length > 0 && (
                    <div className="pp-summary">
                        <div>
                            <b>{average.toFixed(1)}</b>
                            <Stars value={average} />
                        </div>
                        <div className="pp-bars">
                            {[5, 4, 3, 2, 1].map(n => {
                                const count = reviews.filter(r => Number(r.rating) === n).length;
                                return (
                                    <button key={n} aria-pressed={filter === n} onClick={() => setFilter(filter === n ? 0 : n)}>
                                        {n} ★
                                        <span><i style={{ width: `${(count / reviews.length) * 100}%` }} /></span>
                                        {count}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
                <div className="pp-review-grid">
                    {shown.map((review, i) => (
                        <article key={review._id || i} className="pp-review">
                            <Stars value={Number(review.rating)} />
                            <p>{review.comment}</p>
                            <strong>{review.reviewer}</strong>
                        </article>
                    ))}
                </div>
                <ReviewForm productId={id} />
            </section>

            <div className="pp-mobilebar">
                <strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>
                <button className="pp-add" onClick={() => {
                    if (sizes.length && !size) {
                        document.querySelector('.pp-sizes')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    addToCart();
                }}>
                    Add to cart
                </button>
            </div>
        </main>
    );
}

export default ProductPage;