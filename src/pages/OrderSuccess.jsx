import { Link, useParams } from 'react-router-dom';
import Lantern from '../components/Lantern';
import Mosque from '../components/Mosque';
import { useStore } from '../context/StoreContext';
import { inr, orderTotal } from '../utils';

export default function OrderSuccess() {
  const { id } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id);

  return (
    <section className="success pattern-dark">
      <Lantern className="success-lantern left" chain={30} />
      <Lantern className="success-lantern right" chain={60} />

      <div className="success-inner">
        <div className="success-check">
          <svg viewBox="0 0 52 52" width="64" height="64" aria-hidden="true">
            <path className="check-draw" d="M14 27l8 8 16-18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p>
          Your order <b>#{id}</b> has been placed successfully.
          {order && <> Total paid: <b>{inr(orderTotal(order))}</b>.</>} JazakAllah Khair for supporting Central Masjid.
        </p>
        <div className="success-actions">
          <Link to="/orders" className="btn btn-gold btn-lg">View Order</Link>
          <Link to="/shop" className="btn btn-outline btn-lg">Continue Shopping</Link>
        </div>
      </div>

      <Mosque className="success-mosque" color="#B7A771" windowColor="#1E1E1E" />
    </section>
  );
}
