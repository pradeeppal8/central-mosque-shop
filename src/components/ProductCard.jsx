import { Link } from 'react-router-dom';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { useStore } from '../context/StoreContext';
import { discount, inr } from '../utils';

export default function ProductCard({ p, view = 'grid' }) {
  const { addToCart, wishlist, toggleWish } = useStore();
  const wished = wishlist.includes(p.id);

  return (
    <article className={`product-card ${view}`}>
      <Link to={`/product/${p.id}`} className="pc-img" aria-label={p.name}>
        <ProductArt kind={p.kind} color={p.color} />
        {p.mrp > p.price && <span className="pc-off">{discount(p)}% OFF</span>}
      </Link>
      <button
        className={`pc-wish ${wished ? 'on' : ''}`}
        onClick={() => toggleWish(p.id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
      >
        <Icon name="heart" size={16} fill={wished ? 'currentColor' : 'none'} />
      </button>
      <div className="pc-body">
        <Link to={`/product/${p.id}`} className="pc-name">{p.name}</Link>
        <div className="pc-rating">
          <Icon name="star" size={13} fill="currentColor" strokeWidth={0} className="gold" />
          {p.rating} <span>({p.reviews})</span>
        </div>
        {view === 'list' && <p className="pc-desc">{p.short}</p>}
        <div className="pc-price">
          <strong>{inr(p.price)}</strong>
          {p.mrp > p.price && <s>{inr(p.mrp)}</s>}
        </div>
        <button className="btn btn-gold btn-sm btn-block" onClick={() => addToCart(p.id)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
