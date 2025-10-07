import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { BorrowingRefreshProvider } from "./context/BorrowingRefreshContext";
import AppNavbar from "./components/common/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminReviewManagement from "./pages/AdminReviewManagement";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUserManagement from "./pages/AdminUserManagement";
import AdminBorrowings from "./pages/AdminBorrowings";
import BookList from "./components/books/BookList";
import BookDetails from "./components/books/BookDetails";
import ProtectedRoute from "./components/common/ProtectedRoute";
import MyBorrowings from "./pages/User/MyBorrowings";
import Profile from "./pages/User/Profile";
import AdminBookManagement from "./pages/AdminBookManagement";
import StripeSuccess from './pages/StripeSuccess';
import StripeCancel from './pages/StripeCancel';


import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <BorrowingRefreshProvider>
            <div className="App d-flex flex-column min-vh-100">
              <AppNavbar />
              <main className="flex-grow-1">
                <Routes>
                  {/* === PUBLIC ROUTES === */}
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/books" element={<BookList />} />
                  <Route path="/books/:id" element={<BookDetails />} />
                  {/* === PROTECTED USER ROUTES (PHASE 3) === */}
                  <Route element={<ProtectedRoute requiredRole="user" />}>
                    <Route path="/my-borrowings" element={<MyBorrowings />} />
                    <Route path="/profile" element={<Profile />} />
                  </Route>
                  {/* === PROTECTED ADMIN ROUTES (PHASE 5) === */}
                  <Route element={<ProtectedRoute requiredRole="admin" />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/books" element={<AdminBookManagement />} />
                    <Route path="/admin/reviews" element={<AdminReviewManagement />} />
                    <Route path="/admin/users" element={<AdminUserManagement />} />
                    <Route path="/admin/borrowings" element={<AdminBorrowings />} />
                  </Route>
                  {/* Stripe payment success and cancel routes */}
                  <Route path="/stripe-success" element={<StripeSuccess />} />
                  <Route path="/stripe-cancel" element={<StripeCancel />} />
                  {/* === FALLBACK ROUTE === */}
                  <Route path="*" element={<h1 className="text-center mt-5">404 - Page Not Found</h1>} />
                </Routes>
              </main>
              {/* Footer */}
              <footer className="bg-light p-3 text-center border-top">
                <p className="mb-0 text-muted">© 2024 Bookies Library Management</p>
              </footer>
            </div>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
          </BorrowingRefreshProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
};
export default App;
