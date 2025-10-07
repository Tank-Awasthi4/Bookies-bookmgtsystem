# Borrow-Related Debugging and Fixing Plan

## Backend Components

### 1. Borrowing Model (server/models/Borrowing.js)
- [ ] Verify schema fields: user, book, borrowDate, dueDate, returnDate, borrowFee, lateFee, status, transactionId
- [ ] Check calculateLateFee method logic
- [ ] Verify pre-save hook for late fee calculation and status updates
- [ ] Ensure unique constraint on transactionId

### 2. Borrowing Repository (server/repositories/borrowingRepository.js)
- [ ] Validate create, findById, findByTransactionId methods
- [ ] Check findByUser, findActiveBorrowingsByUser, findAllActive
- [ ] Verify markAsReturned method and its error handling
- [ ] Ensure proper population of user and book in queries

### 3. Borrowing Service (server/services/borrowingService.js)
- [ ] Check borrowBook method: validation, transactionId generation, book copy decrement, user update
- [ ] Verify returnBook method: finding by transactionId, status check, copy increment, user update
- [ ] Validate getUserBorrowings and other getter methods
- [ ] Ensure error handling for book/user not found, insufficient copies, etc.

### 4. Borrowing Controller (server/controllers/borrowingController.js)
- [ ] Review borrowBook, returnBook, getMyBorrowings endpoints
- [ ] Check admin methods: getAllBorrowings, getBorrowingById, updateBorrowing, deleteBorrowing
- [ ] Verify error responses and status codes
- [ ] Ensure req.user.id is used correctly

### 5. Borrowing Routes (server/routes/borrowingRoutes.js)
- [ ] Confirm route definitions and middleware (protect, role)
- [ ] Check if routes are registered in server.js

### 6. Stripe Controller (server/controllers/stripeController.js)
- [ ] Validate createCheckoutSession: bookId, borrowFee, metadata
- [ ] Review webhookHandler: event verification, borrowing creation, book copy decrement
- [ ] Ensure transactionId is set to session.id
- [ ] Check error handling in webhook

### 7. Dependent Repositories
- [ ] Check bookRepository.updateCopies method
- [ ] Verify userRepository.addBorrowedBook and updateBorrowedBook methods
- [ ] Confirm user.canBorrow method exists

### 8. Models
- [ ] Check Book model for borrowFee and availableCopies fields
- [ ] Verify User model for borrowedBooks array and canBorrow method

## Frontend Components

### 9. Borrowing Service (client/src/services/borrowingService.js)
- [ ] Validate getUserBorrowings API call
- [ ] Check returnBook API call with transactionId
- [ ] Ensure error handling and message extraction

### 10. MyBorrowings Page (client/src/pages/User/MyBorrowings.jsx)
- [ ] Verify fetchBorrowings on mount and refresh
- [ ] Check table display: title, dates, status, lateFee
- [ ] Validate return book action: confirmation, loading state, success/error alerts
- [ ] Ensure status display distinguishes 'active', 'overdue', 'returned'

### 11. BorrowingRefreshContext (client/src/context/BorrowingRefreshContext.jsx)
- [ ] Confirm triggerRefresh toggles flag
- [ ] Check usage in StripeSuccess and MyBorrowings

### 12. StripeSuccess Page (client/src/pages/StripeSuccess.jsx)
- [ ] Verify triggerRefresh on mount
- [ ] Check redirect to /my-borrowings

## Integration and Testing

### 13. End-to-End Flow Testing
- [ ] Test borrow flow: checkout -> payment -> webhook -> borrowing created
- [ ] Test return flow: return button -> API call -> status update
- [ ] Verify UI updates after actions
- [ ] Check error scenarios: insufficient copies, invalid transactionId, etc.

### 14. Bug Fixes and Improvements
- [ ] Fix any identified issues from checks
- [ ] Add missing validations or error handling
- [ ] Improve UI/UX if needed
- [ ] Ensure consistency between webhook and service methods
