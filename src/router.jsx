
import { createBrowserRouter } from 'react-router';
import MainLayout from './layouts/MainLayout';
import Home from './pages/home/Home';
import Products from './pages/products/Products';
import Cart from './pages/cart/Cart';
import Profile from './pages/profile/Profile';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/login/Login';
import Register from './pages/register/Register';

const router = createBrowserRouter([
    {
        path:"/",
        element: <MainLayout />,
        children: [
            {
                index:true,
                element: <Home />
            },
            {
                path:"products",
                element: <Products />
            },
            {
                path:"cart",
                element: <Cart />
            },
            {
                path:"profile",
                element: <Profile />
            }
        ]
    },
    {
        element: <AuthLayout />,
        children: [
            {
                path: "login",
                element: <Login />
            },
            {
                path: "register",
                element: <Register />
            }
        ]
    }
]);

export default router;