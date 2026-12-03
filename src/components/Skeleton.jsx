// Skeleton loaders — shimmer placeholders shown while data "loads".

export function Skeleton({ w = '100%', h = 14, r = 8, dark = false, className = '', style }) {
  return (
    <span
      className={`skel ${dark ? 'skel-dark' : ''} ${className}`}
      style={{ width: w, height: h, borderRadius: r, ...style }}
      aria-hidden="true"
    />
  );
}

export const Repeat = ({ n, children }) => Array.from({ length: n }, (_, i) => children(i));

export function ProductCardSkeleton({ view = 'grid' }) {
  return (
    <div className={`product-card ${view} is-skel`} aria-busy="true">
      <div className="pc-img">
        <Skeleton h="100%" r={12} />
      </div>
      <div className="pc-body">
        <Skeleton w="80%" h={16} />
        <Skeleton w="45%" h={12} />
        {view === 'list' && <Skeleton w="95%" h={12} />}
        <Skeleton w="35%" h={20} style={{ marginTop: 6 }} />
        <Skeleton h={34} r={8} style={{ marginTop: 8 }} />
      </div>
    </div>
  );
}

export function CollectionSkeleton() {
  return (
    <div className="collection-card is-skel" aria-busy="true">
      <div className="collection-img">
        <Skeleton h="100%" r={12} />
      </div>
      <Skeleton w="60%" h={18} style={{ margin: '0 auto 8px' }} />
      <Skeleton w="35%" h={12} style={{ margin: '0 auto' }} />
    </div>
  );
}

export function CategoryListSkeleton() {
  return (
    <div className="cat-list">
      <Repeat n={6}>{(i) => <Skeleton key={i} h={34} r={8} style={{ marginBottom: 6 }} />}</Repeat>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="container" aria-busy="true">
      <div className="crumbs light" style={{ paddingTop: 28 }}>
        <Skeleton w={220} h={12} />
      </div>
      <div className="pd">
        <div>
          <div className="pd-main"><Skeleton h="100%" r={14} /></div>
          <div className="pd-thumbs">
            <Repeat n={4}>{(i) => <Skeleton key={i} h="auto" r={12} style={{ aspectRatio: '1' }} />}</Repeat>
          </div>
        </div>
        <div className="pd-info">
          <Skeleton w={90} h={22} r={20} />
          <Skeleton w="75%" h={38} style={{ marginTop: 14 }} />
          <Skeleton w="40%" h={14} style={{ marginTop: 14 }} />
          <Skeleton w="50%" h={36} style={{ marginTop: 22 }} />
          <Skeleton h={14} style={{ marginTop: 22 }} />
          <Skeleton w="85%" h={14} style={{ marginTop: 10 }} />
          <Skeleton w="60%" h={14} style={{ marginTop: 10 }} />
          <Skeleton w={150} h={42} style={{ marginTop: 26 }} r={10} />
          <div className="pd-actions">
            <Skeleton h={50} r={10} />
            <Skeleton h={50} r={10} />
          </div>
          <Skeleton h={54} r={10} />
        </div>
      </div>
    </div>
  );
}

export function CartRowSkeleton() {
  return (
    <div className="cart-row" aria-busy="true">
      <div className="cart-prod">
        <Skeleton w={72} h={72} r={12} />
        <div style={{ flex: 1 }}>
          <Skeleton w="70%" h={14} />
          <Skeleton w="40%" h={12} style={{ marginTop: 8 }} />
        </div>
      </div>
      <Skeleton w={60} h={14} className="c-price" />
      <Skeleton w={100} h={34} r={10} />
      <Skeleton w={60} h={14} />
      <Skeleton w={28} h={28} r={8} />
    </div>
  );
}

export function SummarySkeleton() {
  return (
    <div className="card summary" aria-busy="true">
      <Skeleton w="50%" h={22} style={{ marginBottom: 20 }} />
      <Repeat n={3}>
        {(i) => (
          <div key={i} className="sum-row">
            <Skeleton w="30%" h={14} />
            <Skeleton w="20%" h={14} />
          </div>
        )}
      </Repeat>
      <Skeleton h={48} r={10} style={{ marginTop: 18 }} />
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="order-card" aria-busy="true">
      <div className="order-top">
        <Skeleton w={120} h={24} />
        <Skeleton w={90} h={14} />
        <Skeleton w={80} h={24} r={20} style={{ marginLeft: 'auto' }} />
      </div>
      <div className="order-bottom">
        <div className="order-thumbs">
          <Skeleton w={64} h={64} r={12} />
          <Skeleton w={64} h={64} r={12} />
        </div>
        <Skeleton w={130} h={34} r={20} />
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="profile-card" aria-busy="true">
      <Skeleton w={64} h={64} r={999} />
      <div style={{ flex: 1 }}>
        <Skeleton w="60%" h={18} />
        <Skeleton w="80%" h={12} style={{ marginTop: 8 }} />
      </div>
    </div>
  );
}

export function TextBlockSkeleton({ lines = 3, dark = false }) {
  return (
    <div aria-busy="true">
      <Repeat n={lines}>
        {(i) => <Skeleton key={i} dark={dark} w={i === lines - 1 ? '60%' : '100%'} h={14} style={{ marginBottom: 10 }} />}
      </Repeat>
    </div>
  );
}
