import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import LandingPage from './routes/LandingPage';
import Home from './routes/Home';
import Navbar from './components/navbar';
import Marketplace from './routes/Marketplace';
import Footer from './components/footer';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/home",
    element: <><Navbar/><Home /><Footer /></>,
  },
  {
    path: "/marketplace",
    element: <><Navbar/><Marketplace /><Footer /></>,
  },
]);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
