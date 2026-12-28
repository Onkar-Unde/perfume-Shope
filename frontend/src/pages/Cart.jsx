import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import './Cart.css';

const money = n => `₹${Number(n).toLocaleString('en-IN')}`;
const same = (a, b) => a.name === b.name && a.size === b.size;

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem('cart')) || [];
    } catch {
        return [];
    }
}

function Cart() {
    const [cart, setCart] = useState(loadCart);
    const [removed, setRemoved] = useState(null);
    const navigate = useNavigate();

    const updateCart = next => {
        setCart(next);
        localStorage.setItem('cart', JSON.stringify(next));
    };

    const changeQuantity = (target, step) =>
        updateCart(cart.map(item =>
            same(item, target) ? { ...item, quantity: Math.max(1, item.quantity + step) } : item
        ));

    const removeItem = target => {
        setRemoved(target);
        updateCart(cart.filter(item => !same(item, target)));
    };

    const undo = () => {
        updateCart([...cart.filter(item => !same(item, removed)), removed]);
        setRemoved(null);
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <main className="cart-page">
            <h1>Your bag <sup>{count}</sup></h1>

            {removed && (
                <p className="cart-undo" role="status">
                    {removed.name} removed. <button onClick={undo}>Undo</button>
                </p>
            )}

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty</p>
                    <Link to="/shop">Start shopping</Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <ul className="cart-list">
                        {cart.map(item => (
                            <li key={`${item.name}-${item.size}`} className="cart-item">
                                <img src={item.image} alt={item.name} />
                                <div className="cart-details">
                                    <h3>{item.name}</h3>
                                    <span className="cart-size">Size {item.size}</span>
                                    <p>{money(item.price)}</p>
                                    <div className="cart-actions">
                                        <button onClick={() => changeQuantity(item, -1)} disabled={item.quantity === 1} aria-label="Decrease quantity"><FaMinus /></button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => changeQuantity(item, 1)} aria-label="Increase quantity"><FaPlus /></button>
                                    </div>
                                </div>
                                <button className="remove-btn" onClick={() => removeItem(item)} aria-label={`Remove ${item.name}`}><FaTrash /></button>
                                <strong className="cart-subtotal">{money(item.price * item.quantity)}</strong>
                            </li>
                        ))}
                    </ul>

                    <aside className="receipt">
                        <h2>Order bill</h2>
                        {cart.map(item => (
                            <p key={`${item.name}-${item.size}`}>
                                <span>{item.quantity} × {item.name} ({item.size})</span>
                                <span>{money(item.price * item.quantity)}</span>
                            </p>
                        ))}
                        <p className="receipt-total"><span>Total</span><span>{money(total)}</span></p>
                        <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
                        <Link to="/shop">Continue shopping</Link>
                    </aside>
                </div>
            )}
        </main>
    );
}

export default Cart;