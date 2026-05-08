import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home/Home";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import BookService from "../pages/BookService/BookService";
import PrivateRoute from "./PrivateRoute";
import Bookings from "../pages/Bookings/Bookings";
import ErrorPage from "../ErrorPage";
import ServiceDetails from "../pages/ServiceDetails/ServiceDetails";

import Main from "../Layout/Main";
import DashboardLayout from "../Layout/DashboardLayout";
import AdminRoute from "./AdminRoute";

import AdminHome from "../pages/Dashboard/AdminHome";
import ManageServices from "../pages/Dashboard/ManageServices";
import AddService from "../pages/Dashboard/AddService";
import ManageBookings from "../pages/Dashboard/ManageBookings";
import AddReview from "../pages/AddReview/AddReview";
import ManageReviews from "../pages/Dashboard/ManageReviews";
import Profile from "../pages/Profile/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/service/:id",
        element: <ServiceDetails />,
        loader: ({ params }) =>
          fetch(`${import.meta.env.VITE_API_URL}/services/${params.id}`),
      },
      {
        path: "/book/:id",
        element: (
          <PrivateRoute>
            <BookService />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`${import.meta.env.VITE_API_URL}/services/${params.id}`),
      },

      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },

      {
        path: "/addReview",
        element: (
          <PrivateRoute>
            <AddReview />
          </PrivateRoute>
        ),
      },
      {
        path: "/bookings",
        element: (
          <PrivateRoute>
            <Bookings />
          </PrivateRoute>
        ),
      },
    ],
  },

  // dashboard route
  {
    path: "/dashboard",
    element: (
      <AdminRoute>
        <DashboardLayout />
      </AdminRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <AdminHome />,
      },
      {
        path: "manageServices",
        element: <ManageServices />,
      },
      {
        path: "addService",
        element: <AddService />,
      },
      {
        path: "manageBookings",
        element: <ManageBookings />,
      },
      {
        path: "manageReviews",
        element: <ManageReviews />,
      },
    ],
  },
]);

export default router;
