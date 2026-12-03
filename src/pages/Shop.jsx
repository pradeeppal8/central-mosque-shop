import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { CategoryListSkeleton, ProductCardSkeleton, Repeat, Skeleton } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { fetchCategories, fetchProducts } from '../api';
import { priceRanges } from '../data/products';

const sorts = [
  { value: 'default', label: 'Default' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const q = params.get('q') || '';
  const [ranges, setRanges] = useState([]);
  const [sort, setSort] = useState('default');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const cats = useAsync(fetchCategories, []);
  const list = useAsync(() => fetchProducts({ category, ranges, sort, q }), [category, ranges.join(','), sort, q]);

  const setCategory = (slug) => {
    const next = new URLSearchParams(params);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    next.delete('q');
    setParams(next);
  };

  const toggleRange = (id) => setRanges((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  const clearAll = () => {
    setRanges([]);
    setSort('default');
    setParams({});
  };

  const total = cats.data?.reduce((s, c) => s + c.count, 0) ?? 0;
  const activeName = cats.data?.find((c) => c.slug === category)?.name;

  return (
    <>
      <PageBanner
        title="Shop Our Collection"
        crumbs={[{ label: 'Shop', to: activeName ? '/shop' : undefined }, ...(activeName ? [{ label: activeName }] : [])]}
      />

      <div className="container shop-layout">
        <aside className={`sidebar ${filtersOpen ? 'open' : ''}`}>
          <h4>Categories</h4>
          {cats.loading ? (
            <CategoryListSkeleton />
          ) : (
            <div className="cat-list">
              <button className={category === 'all' ? 'active' : ''} onClick={() => setCategory('all')}>
                All Products <small>{total}</small>
              </button>
              {cats.data.map((c) => (
                <button key={c.slug} className={category === c.slug ? 'active' : ''} onClick={() => setCategory(c.slug)}>
                  {c.name} <small>{c.count}</small>
                </button>
              ))}
            </div>
          )}

          <h4 className="mt">Price Range</h4>
          {priceRanges.map((r) => (
            <label key={r.id} className="check">
              <input type="checkbox" checked={ranges.includes(r.id)} onChange={() => toggleRange(r.id)} />
              {r.label}
            </label>
          ))}

          <button className="btn btn-outline-dark btn-sm btn-block mt" onClick={clearAll}>Clear Filters</button>
        </aside>

        <section>
          <div className="toolbar">
            <div className="toolbar-left">
              <button className="btn btn-outline-dark btn-sm filter-btn" onClick={() => setFiltersOpen((o) => !o)}>
                <Icon name="filter" size={15} /> Filters
              </button>
              {list.loading ? (
                <Skeleton w={150} h={14} />
              ) : (
                <span className="count">
                  {q ? <>Results for “<b>{q}</b>” · </> : null}
                  {list.data.length} products
                </span>
              )}
            </div>
            <div className="toolbar-right">
              <label className="sort">
                Sort by:
                <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
                  {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </label>
              <div className="view-toggle">
                <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} aria-label="Grid view">
                  <Icon name="grid" size={16} />
                </button>
                <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} aria-label="List view">
                  <Icon name="list" size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className={`product-grid cols-3 ${view}`}>
            {list.loading ? (
              <Repeat n={6}>{(i) => <ProductCardSkeleton key={i} view={view} />}</Repeat>
            ) : list.data.length ? (
              list.data.map((p) => <ProductCard key={p.id} p={p} view={view} />)
            ) : (
              <div className="empty span-all">
                <span className="empty-icon"><Icon name="search" size={28} /></span>
                <h3>No products found</h3>
                <p>Try a different category or clear the price filters.</p>
                <button className="btn btn-gold" onClick={clearAll}>Clear Filters</button>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
