import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import './Home.css';

function Home() {
    const [products, setProducts] = useState([]);
    const [status, setStatus] = useState('loading');
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('featured');
    const [limit, setLimit] = useState(8);
    const navigate = useNavigate();

    const load = useCallback(() => {
        setStatus('loading');
        axios.get('https://perfume-shope.onrender.com/products')
            .then(res => { setProducts(res.data); setStatus('ready'); })
            .catch(() => setStatus('error'));
    }, []);

    useEffect(load, [load]);

    const found = products.filter(p =>
        (p.name || '').toLowerCase().includes(search.trim().toLowerCase())
    );
    if (sort === 'low') found.sort((a, b) => a.price - b.price);
    if (sort === 'high') found.sort((a, b) => b.price - a.price);

    return (
        <div className="home">
            <Banner onShop={() => navigate('/shop')} />

            <section className="home-section">
                <header className="home-head">
                    <p>The edit</p>
                    <h2>Our collection</h2>
                </header>

                <div className="home-tools">
                    <input
                        type="search"
                        placeholder="Search products"
                        aria-label="Search products"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
                        <option value="featured">Featured</option>
                        <option value="low">Price: low to high</option>
                        <option value="high">Price: high to low</option>
                    </select>
                </div>

                {status === 'error' && (
                    <p className="home-state">Could not load products. <button onClick={load}>Try again</button></p>
                )}
                {status === 'ready' && found.length === 0 && <p className="home-state">No products found.</p>}

                <div className="product-grid">
                    {status === 'loading'
                        ? [1, 2, 3, 4].map(n => <div key={n} className="skeleton" />)
                        : found.slice(0, limit).map(p => <ProductCard key={p._id} product={p} />)}
                </div>

                {status === 'ready' && found.length > limit && (
                    <button className="home-more" onClick={() => setLimit(limit + 8)}>Show more</button>
                )}
            </section>

            <section className="home-closing">
                <h2>Find your next favourite.</h2>
                <Link to="/shop">Explore the gallery</Link>
            </section>
        </div>
    );
}

export default Home;