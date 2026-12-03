import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import ModuleGate from './components/ModuleGate';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import Account from './pages/Account';
import About from './pages/About';
import NotFound from './pages/NotFound';
import InfoComingSoon, { MenuPlaceholder } from './pages/ComingSoon';
import Donate from './pages/Donate';
import DonationSuccess from './pages/DonationSuccess';
import Campaigns from './pages/Campaigns';
import CampaignDetail from './pages/CampaignDetail';
import Contact from './pages/Contact';
import Events from './pages/Events';
import HomeVideo from './pages/HomeVideo';
import EventDetail from './pages/EventDetail';
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import AdminOrders from './admin/Orders';
import AdminProducts from './admin/Products';
import AdminCustomers from './admin/Customers';
import { Categories, ComingSoon, Notifications, Reports, Settings } from './admin/MorePages';

const gate = (name, page) => <ModuleGate name={name}>{page}</ModuleGate>;

function HomeRedirect() {
  const { hash } = useLocation();
  return <Navigate to={{ pathname: '/', hash }} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="categories" element={<Categories />} />
        <Route path="coupons" element={<ComingSoon title="Coupons" icon="tag" />} />
        <Route path="reviews" element={<ComingSoon title="Reviews" icon="star" />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="*" element={<ComingSoon title="Not found" icon="help" />} />
      </Route>
      <Route element={<Layout />}>
        <Route path="/" element={gate('home', <Home />)} />
        {/* Old /home links (and their #hash) now go to the root URL */}
        <Route path="/home" element={<HomeRedirect />} />
        <Route path="/shop" element={gate('shop', <Shop />)} />
        <Route path="/product/:id" element={gate('product', <ProductDetail />)} />
        <Route path="/cart" element={gate('cart', <Cart />)} />
        <Route path="/checkout" element={gate('checkout', <Checkout />)} />
        <Route path="/order-success/:id" element={<OrderSuccess />} />
        <Route path="/orders" element={gate('orders', <MyOrders />)} />
        <Route path="/account" element={gate('account', <Account />)} />
        <Route path="/about" element={gate('about', <About />)} />
        <Route path="/home-video" element={<HomeVideo />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:slug" element={<EventDetail />} />
        <Route path="/pilgrimage" element={<InfoComingSoon title="Pilgrimage" text="Hajj and Umrah guidance and group details will be shared here." />} />
        <Route path="/scholars" element={<InfoComingSoon title="Scholars" text="Profiles of our imams and visiting scholars will appear here." />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/campaigns/:slug" element={<CampaignDetail />} />
        <Route path="/donation-success/:id" element={<DonationSuccess />} />
        <Route path="/page/:slug" element={<MenuPlaceholder />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
