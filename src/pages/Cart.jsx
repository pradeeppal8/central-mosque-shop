import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductArt from '../components/ProductArt';
import { CartRowSkeleton, Repeat, Skeleton, SummarySkeleton } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { delay } from '../api';
import { useStore } from '../context/StoreContext';
import { FREE_SHIPPING_MIN, inr } from '../utils';

export function OrderSummary({ children, title = 'Order Summary' }) {
  const { subtotal, shipping, total } = useStore();
  return (
    <div className="card summary">
      <h3>{title}</h3>
      <div className="sum-row"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
      <div className="sum-row"><span>Shipping</span><span>{shipping ? inr(shipping) : 'Free'}</span></div>
      <div className="sum-row total"><span>Total</span><span>{inr(total)}</span></div>
      {children}
    </div>
  );
}

export default function Cart() {
  const { cartItems, subtotal, updateQty, removeFromCart } = useStore();
  const navigate = useNavigate();
  const { loading } = useAsync(() => delay(true, 600), []);

  return (
    <div className="container">
      <div className="page-title">
        <h1>Your Cart</h1>
        <Link to="/shop" className="link-gold">Continue Shopping <Icon name="arrowRight" size={14} /></Link>
      </div>

      {loading ? (
        <div className="cart-layout">
          <div className="card">
            <div className="cart-head"><Skeleton w="30%" h={12} /></div>
            <Repeat n={2}>{(i) => <CartRowSkeleton key={i} />}</Repeat>
          </div>
          <SummarySkeleton />
        </div>
      ) : cartItems.length === 0 ? (
        <div className="card empty">
          <span className="empty-icon"><Icon name="cart" size={28} /></span>
          <h3>Your cart is empty</h3>
          <p>Browse our collection of prayer essentials and gifts.</p>
          <Link to="/shop" className="btn btn-gold">Start Shopping <Icon name="arrowRight" size={16} /></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="card">
            <div className="cart-head">
              <span>Product</span>
              <span className="c-price">Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span />
            </div>
            {cartItems.map((item) => (
              <div className="cart-row" key={item.id}>
                <Link to={`/product/${item.id}`} className="cart-prod">
                  <span className="thumb"><ProductArt kind={item.kind} color={item.color} /></span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.short.split('.')[0]}</small>
                  </span>
                </Link>
                <span className="c-price">{inr(item.price)}</span>
                <div className="qty sm">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease"><Icon name="minus" size={14} /></button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase"><Icon name="plus" size={14} /></button>
                </div>
                <strong className="c-total">{inr(item.price * item.qty)}</strong>
                <button className="icon-btn danger" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}>
                  <Icon name="trash" size={18} />
                </button>
              </div>
            ))}
          </div>

          <OrderSummary>
            {subtotal < FREE_SHIPPING_MIN && (
              <p className="note-gold">
                <Icon name="truck" size={16} /> Add {inr(FREE_SHIPPING_MIN - subtotal)} more for free delivery.
              </p>
            )}
            <button className="btn btn-gold btn-block btn-lg mt" onClick={() => navigate('/checkout')}>
              Proceed to Checkout <Icon name="arrowRight" size={16} />
            </button>
            <p className="secure-note"><Icon name="lock" size={14} /> Secure checkout</p>
          </OrderSummary>
        </div>
      )}
    </div>
  );
}
