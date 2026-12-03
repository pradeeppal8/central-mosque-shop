import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { productById } from '../data/products';
import { shippingFor } from '../utils';
import { request } from '../api';

const StoreContext = createContext(null);

const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('cm_cart', [{ id: 1, qty: 1 }, { id: 5, qty: 1 }]));
  const [wishlist, setWishlist] = useState(() => load('cm_wish', [3, 8]));
  const [orders, setOrders] = useState([]);
  // Accounts saved before the backend existed have no token, so drop them.
  // Without "Remember Me" the login only lasts for this browser session (sessionStorage marker).
  const [account, setAccount] = useState(() => {
    const saved = load('cm_user', null);
    if (!saved?.token) return null;
    if (saved.remember === false) {
      try {
        if (!sessionStorage.getItem('cm_session')) return null;
      } catch {
        return null;
      }
    }
    return saved;
  });
  const [toast, setToast] = useState(null);
  // Page on/off switches from the admin; null until loaded. A failed load leaves every page on.
  const [modules, setModules] = useState(null);
  const token = account?.token;

  useEffect(() => {
    request('/modules').then(setModules).catch(() => setModules({}));
  }, []);
  const isOn = useCallback((key) => modules?.[key] !== false, [modules]);

  useEffect(() => save('cm_cart', cart), [cart]);
  useEffect(() => save('cm_wish', wishlist), [wishlist]);
  useEffect(() => save('cm_user', account), [account]);

  const signIn = useCallback(({ user, token: t }, { remember = true } = {}) => {
    try {
      sessionStorage.setItem('cm_session', '1');
    } catch {
      /* storage unavailable */
    }
    setAccount({ ...user, token: t, remember });
  }, []);
  const signOut = useCallback(() => {
    if (token) request('/auth/logout', { method: 'POST', token }).catch(() => {});
    setAccount(null);
  }, [token]);

  useEffect(() => {
    setOrders([]);
    if (!token) return;
    let alive = true;
    request('/orders/mine', { token })
      .then((list) => alive && setOrders(list))
      .catch((e) => e.status === 401 && alive && setAccount(null));
    return () => {
      alive = false;
    };
  }, [token]);

  // notify('Saved')                                   → success toast, one line
  // notify('Body text', { type, title, duration })     → type: 'success' | 'error' | 'warning' | 'info'
  // notify('Body text', 'error')                       → shorthand for the type
  // The toast closes itself when its progress bar runs out (paused while hovered), or via ×.
  const notify = useCallback((message, opts = {}) => {
    const o = typeof opts === 'string' ? { type: opts } : opts;
    const type = o.type || 'success';
    setToast({
      key: Date.now(),
      type,
      title: o.title || message,
      message: o.title ? message : '',
      duration: o.duration || (type === 'error' ? 6000 : 4500),
    });
  }, []);
  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback(
    (id, qty = 1) => {
      setCart((c) => {
        const found = c.find((i) => i.id === id);
        return found ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, qty }];
      });
      notify(`${productById[id].name} added to cart`);
    },
    [notify]
  );

  const updateQty = useCallback((id, qty) => {
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))));
  }, []);

  const removeFromCart = useCallback((id) => setCart((c) => c.filter((i) => i.id !== id)), []);

  const toggleWish = useCallback(
    (id) => {
      const on = wishlist.includes(id);
      setWishlist((w) => (on ? w.filter((x) => x !== id) : [...w, id]));
      notify(on ? 'Removed from wishlist' : 'Saved to wishlist');
    },
    [wishlist, notify]
  );

  const cartItems = useMemo(
    () => cart.filter((i) => productById[i.id]).map((i) => ({ ...productById[i.id], qty: i.qty })),
    [cart]
  );
  const count = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);
  const shipping = shippingFor(subtotal);

  // Sends the cart to the backend; resolves to the new order id or throws with the server's message.
  const placeOrder = useCallback(
    async ({ address, payment }) => {
      try {
        const order = await request('/orders', { method: 'POST', token, body: { items: cart, address, payment } });
        setOrders((o) => [order, ...o]);
        setCart([]);
        return order.id;
      } catch (e) {
        if (e.status === 401) setAccount(null);
        throw e;
      }
    },
    [cart, token]
  );

  const value = {
    cart, cartItems, count, subtotal, shipping, total: subtotal + shipping,
    addToCart, updateQty, removeFromCart,
    wishlist, toggleWish,
    orders, placeOrder,
    account, signIn, signOut,
    toast, notify, dismissToast,
    modules, setModules, isOn,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
