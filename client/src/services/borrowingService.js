import api from "./api";

const getUserBorrowings = async () => {
  try {
    const response = await api.get("/api/borrowings/my-borrowings");
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message || "Failed to fetch borrowing history.";
    throw new Error(message);
  }
};

const returnBook = async (transactionId) => {
  try {
    const response = await api.post("/api/borrowings/return", { transactionId });
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message || "Failed to process return.";
    throw new Error(message);
  }
};

const borrowBook = async (userId, bookId, title, borrowFee) => {
  try {
    const response = await api.post("/api/stripe/create-checkout-session", {
      userId,
      bookId,
      title,
      borrowFee,
    });
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message || "Failed to create borrow session.";
    throw new Error(message);
  }
};

export default {
  getUserBorrowings,
  returnBook,
  borrowBook,
};
