import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon, { Stars } from '../components/Icon';
import ProductArt from '../components/ProductArt';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton, ProductDetailSkeleton, Repeat } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { fetchProduct } from '../api';
import { categories, sampleReviews } from '../data/products';
import { useStore } from '../context/StoreContext';
import { discount, inr } from '../utils';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, wishlist, toggleWish } = useStore();
  const { loading, data, error } = useAsync(() => fetchProduct(id), [id]);
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState(0);
  const [tab, setTab] = useState('description');

  useEffect(() => {
    setQty(1);
    setVariant(0);
    setTab('description');
  }, [id]);

  if (loading) {
    return (
      <>
        <ProductDetailSkeleton />
        <section className="container section pt-0">
          <div className="product-grid">
            <Repeat n={4}>{(i) => <ProductCardSkeleton key={i} />}</Repeat>
          </div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <div className="container empty">
        <span className="empty-icon"><Icon name="box" size={28} /></span>
        <h3>Product not found</h3>
        <p>The item you are looking for may have been removed.</p>
        <Link to="/shop" className="btn btn-gold">Back to Shop</Link>
      </div>
    );
  }

  const { product: p, related } = data;
  const cat = categories.find((c) => c.slug === p.category);
  const wished = wishlist.includes(p.id);
  const color = p.variants[variant] || p.color;

  const buyNow = () => {
    addToCart(p.id, qty);
    navigate('/checkout');
  };

  return (
    <>
      <div className="container">
        <nav className="crumbs light" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <Icon name="chevronRight" size={12} />
          <Link to={`/shop?category=${cat.slug}`}>{cat.name}</Link>
          <Icon name="chevronRight" size={12} />
          <span aria-current="page">{p.name}</span>
        </nav>

        <div className="pd">
          <div>
            <div className="pd-main">
              {p.mrp > p.price && <span className="pc-off">{discount(p)}% OFF</span>}
              <button
                className={`pc-wish ${wished ? 'on' : ''}`}
                onClick={() => toggleWish(p.id)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Icon name="heart" size={18} fill={wished ? 'currentColor' : 'none'} />
              </button>
              <ProductArt kind={p.kind} color={color} key={color} className="pop-in" />
            </div>
            <div className="pd-thumbs">
              {p.variants.map((v, i) => (
                <button key={v} className={variant === i ? 'active' : ''} onClick={() => setVariant(i)} aria-label={`Colour ${i + 1}`}>
                  <ProductArt kind={p.kind} color={v} />
                </button>
              ))}
            </div>
          </div>

          <div className="pd-info">
            {p.badge && <span className="tag">{p.badge}</span>}
            <h1>{p.name}</h1>
            <div className="pd-rating">
              <Stars rating={p.rating} />
              <span>{p.rating} ({p.reviews} reviews)</span>
            </div>
            <div className="pd-price">
              <strong>{inr(p.price)}</strong>
              {p.mrp > p.price && (
                <>
                  <s>{inr(p.mrp)}</s>
                  <span className="off-pill">{discount(p)}% OFF</span>
                </>
              )}
            </div>
            <p className="pd-desc">{p.short}</p>

            <div className="pd-option">
              <span>Colour</span>
              <div className="swatches">
                {p.variants.map((v, i) => (
                  <button
                    key={v}
                    style={{ background: v }}
                    className={variant === i ? 'active' : ''}
                    onClick={() => setVariant(i)}
                    aria-label={`Colour ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="pd-option">
              <span>Quantity</span>
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease"><Icon name="minus" size={16} /></button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase"><Icon name="plus" size={16} /></button>
              </div>
            </div>

            <div className="pd-actions">
              <button className="btn btn-gold btn-lg" onClick={() => addToCart(p.id, qty)}>
                <Icon name="cart" size={18} /> Add to Cart
              </button>
              <button className="btn btn-dark btn-lg" onClick={buyNow}>Buy Now</button>
            </div>

            <div className="pd-perks">
              <span><Icon name="truck" size={18} /> Free Delivery</span>
              <span><Icon name="refresh" size={18} /> Easy Returns</span>
              <span><Icon name="shield" size={18} /> Secure Payment</span>
            </div>

            <div className="tabs" role="tablist">
              {['description', 'reviews', 'shipping'].map((t) => (
                <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
                  {t === 'reviews' ? `Reviews (${p.reviews})` : t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <div className="tab-panel">
              {tab === 'description' && (
                <>
                  <p>{p.description}</p>
                  <ul className="bullets">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </>
              )}
              {tab === 'reviews' &&
                sampleReviews.map((r) => (
                  <div className="review" key={r.name}>
                    <div className="review-head">
                      <strong>{r.name}</strong>
                      <Stars rating={r.rating} size={12} />
                      <small>{r.date}</small>
                    </div>
                    <p>{r.text}</p>
                  </div>
                ))}
              {tab === 'shipping' && (
                <ul className="bullets">
                  <li>Free delivery on orders above ₹499.</li>
                  <li>Dispatched within 24 hours; delivered in 3–5 working days.</li>
                  <li>Easy 7-day returns on unused items in original packaging.</li>
                  <li>Cash on Delivery available.</li>
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="container section pt-0">
        <div className="section-head">
          <h2>You May Also Like</h2>
          <Link to="/shop" className="link-gold">View All <Icon name="arrowRight" size={14} /></Link>
        </div>
        <div className="product-grid">
          {related.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>
    </>
  );
}
