# TODO: Implement Admin Logics for CRUD on Books, Review Management, and Cover Uploads

## Tasks
- [x] Update src/services/adminService.js: Add getAllBooks (GET /admin/books), deleteBook (DELETE /admin/books/:id), getPendingReviews (GET /admin/reviews/pending), approveReview (PUT /admin/reviews/:id/approve), deleteReview (DELETE /admin/reviews/:id).
- [x] Update src/pages/AdminBookManagement.jsx: Integrate adminService for listing books (with search/filter), add buttons for create/edit/delete, use Bookform modal for create/edit with file upload for covers.
- [x] Update src/components/admin/Bookform.jsx: Add file input for cover upload (FormData), handle preview of uploaded image.
- [x] Create src/pages/AdminReviewManagement.jsx: List pending/all reviews, approve/delete buttons, integrate adminService.
- [x] Update src/App.jsx: Add route for /admin/reviews (protected ADMIN).
- [ ] Test admin login, book CRUD (create with upload, edit, delete), review management (approve pending, delete), ensure file uploads work and images display.
