import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import { labelForPath } from '../data/navigation';

// /page/:slug — menu links whose pages are not built yet. Title comes from the menu label.
export function MenuPlaceholder() {
  const { slug } = useParams();
  const title = labelForPath(`/page/${slug}`) || slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return <ComingSoon title={title} text="This page is being prepared and will be available soon, in shaa Allah." />;
}

// Placeholder for menu pages that do not have content yet (Events, Pilgrimage, Scholars).
export default function ComingSoon({ title, text }) {
  return (
    <>
      <PageBanner title={title} crumbs={[{ label: title }]} compact />
      <div className="container empty" style={{ padding: '72px 16px 96px' }}>
        <span className="empty-icon"><Icon name="clock" size={28} /></span>
        <h3>Coming soon</h3>
        <p>{text}</p>
        <Link to="/" className="btn btn-gold">Back to Home</Link>
      </div>
    </>
  );
}
