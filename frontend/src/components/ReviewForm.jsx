import React, { useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import "./Style/ReviewForm.css";

const EMPTY = { reviewer: "", comment: "", rating: 5 };
const WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function ReviewForm({ productId, onAdded }) {
    const [review, setReview] = useState(EMPTY);
    const [hover, setHover] = useState(0);
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState({ text: "", error: false });

    const handleChange = (e) => setReview({ ...review, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        setStatus({ text: "", error: false });
        try {
            const res = await axios.post("https://perfume-shope.onrender.com/reviews", { ...review, productId });
            onAdded?.({ ...review, ...res.data?.review });
            setReview(EMPTY);
            setStatus({ text: "Thank you! Your review was submitted.", error: false });
        } catch {
            setStatus({ text: "Could not submit. Please try again.", error: true });
        } finally {
            setSending(false);
        }
    };

    const shown = hover || review.rating;

    return (
        <form className="review-form" onSubmit={handleSubmit}>
            <h3>Write a review</h3>

            <div className="star-rating" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                    <button
                        type="button"
                        key={n}
                        className={n <= shown ? "selected" : ""}
                        onClick={() => setReview({ ...review, rating: n })}
                        onMouseEnter={() => setHover(n)}
                        aria-label={`${n} stars`}
                        aria-pressed={review.rating === n}
                    >
                        <FaStar style={{ color: n <= shown ? "#f5a524" : "#d6d8e3", fill: n <= shown ? "#f5a524" : "#d6d8e3" }} />
                    </button>
                ))}
                <span>{WORDS[shown]}</span>
            </div>

            <label>
                Your name
                <input name="reviewer" value={review.reviewer} onChange={handleChange} maxLength={50} required />
            </label>

            <label>
                Your review
                <textarea name="comment" value={review.comment} onChange={handleChange} maxLength={500} required />
                <small>{review.comment.length}/500</small>
            </label>

            <button type="submit" className="review-submit-btn" disabled={sending}>
                {sending ? "Submitting..." : "Submit review"}
            </button>
            <p className={`review-status ${status.error ? "error" : ""}`} role="status">{status.text}</p>
        </form>
    );
}

export default ReviewForm;