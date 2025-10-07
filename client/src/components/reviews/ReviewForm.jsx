import React, { useState } from "react";
import { Button, Form, Card } from "react-bootstrap";
import reviewService from "../../services/reviewService";

/**
 * @description Review form component for adding or updating book reviews
 * @param {Object} props - Component props
 * @param {string} props.bookId - ID of the book being reviewed
 * @param {Function} props.onReviewSubmitted - Callback function after review submission
 * @param {Object} props.existingReview - Existing review object for editing (optional)
 * @returns {JSX.Element} The ReviewForm component
 */
const ReviewForm = ({ bookId, onReviewSubmitted, existingReview }) => {
  const [rating, setRating] = useState(existingReview?.rating || 5);
  const [comment, setComment] = useState(existingReview?.comment || "");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return alert("Please write a comment.");
    setLoading(true);
    try {
      if (existingReview) {
        const updated = await reviewService.updateReview(existingReview._id, {
          rating,
          comment,
        });
        onReviewSubmitted(updated, true); 
      } else {
        const newReview = await reviewService.addReview(bookId, {
          rating,
          comment,
        });
        onReviewSubmitted(newReview, false);
      }
      setComment("");
      setRating(5);
    } catch (err) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm">
      <Form.Group className="mb-3" controlId="reviewRating">
        <Form.Label>Rating</Form.Label>
        <Form.Select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          required
        >
          <option value={5}>★★★★★ (Excellent)</option>
          <option value={4}>★★★★☆ (Good)</option>
          <option value={3}>★★★☆☆ (Average)</option>
          <option value={2}>★★☆☆☆ (Poor)</option>
          <option value={1}>★☆☆☆☆ (Very Bad)</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className="mb-3" controlId="reviewComment">
        <Form.Label>Comment</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </Form.Group>
      <Button type="submit" disabled={loading}>
        {loading
          ? "Submitting..."
          : existingReview
          ? "Update Review"
          : "Submit Review"}
      </Button>
    </Form>
  );
};
export default ReviewForm;
