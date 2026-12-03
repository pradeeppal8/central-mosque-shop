import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageSidebar from '../components/PageSidebar';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';
import { CAMPAIGNS, CAMPAIGN_LOCATION, CAMPAIGN_TAGS, campaignBySlug } from '../data/campaigns';
import NotFound from './NotFound';

const money = (n) => `${MOSQUE.donation.currency}${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
const daysLeft = (ends) => Math.ceil((new Date(`${ends}T23:59:59`) - Date.now()) / 86400000);

/* ---------------- Comments ---------------- */

const EMPTY = { name: '', email: '', subject: '', message: '' };

function Comments({ campaign }) {
  const { notify } = useStore();
  const [list, setList] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setList([]);
    request(`/campaigns/${campaign.slug}/comments`).then(setList).catch(() => setList([]));
  }, [campaign.slug]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Valid email required';
    if (!form.subject.trim()) errs.subject = 'Required';
    if (form.message.trim().length < 3) errs.message = 'Please write your comment';
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fill in all required fields.', { type: 'warning', title: 'Some details are missing' });
      return;
    }
    setBusy(true);
    try {
      const c = await request(`/campaigns/${campaign.slug}/comments`, { method: 'POST', body: form });
      setList((l) => [...l, c]);
      setForm(EMPTY);
      notify('Thank you for your comment.', { type: 'success', title: 'Comment posted' });
    } catch (err) {
      notify(err.message || 'Something went wrong. Please try again.', { type: 'error', title: 'Comment not posted' });
    } finally {
      setBusy(false);
    }
  };

  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <>
      <section className="cd-comments">
        <h2>
          {list.length === 0 ? 'No comments yet' : `${list.length} Comment${list.length > 1 ? 's' : ''}`} to ‘{campaign.title}’
        </h2>
        {list.length > 0 && (
          <ul>
            {list.map((c) => (
              <li key={c.id}>
                <span className="cd-avatar" aria-hidden="true">{initials(c.name)}</span>
                <div>
                  <b>{c.name}</b>
                  <span className="cd-cdate">
                    <Icon name="calendar" size={11} strokeWidth={2} />{' '}
                    {fmtDate(c.date)} at {new Date(c.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                  </span>
                  {c.subject && <p className="cd-csubject">{c.subject}</p>}
                  <p>{c.message}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form className="cd-form" onSubmit={submit} noValidate>
        <h2>Leave Your Comments</h2>
        <p className="cd-form-note">Your email address will not be published. Required fields are marked *</p>
        <div className="cd-form-row">
          {[['name', 'Full Name', 'text', 'name'], ['email', 'Email', 'email', 'email'], ['subject', 'Subject', 'text', 'off']].map(([k, label, type, ac]) => (
            <label key={k} className={errors[k] ? 'has-error' : ''}>
              <span className="sr-only">{label}</span>
              <input type={type} placeholder={`${label} *`} value={form[k]} onChange={set(k)} autoComplete={ac} aria-invalid={!!errors[k]} />
            </label>
          ))}
        </div>
        <label className={errors.message ? 'has-error' : ''}>
          <span className="sr-only">Comments</span>
          <textarea rows={4} placeholder="Comments *" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
        </label>
        <button type="submit" className="cd-post" disabled={busy}>{busy ? 'Posting…' : 'Post Comment'}</button>
      </form>
    </>
  );
}

/* ---------------- Page ---------------- */

export default function CampaignDetail() {
  const { slug } = useParams();
  const c = campaignBySlug(slug);
  const [raised, setRaised] = useState(0);

  useEffect(() => {
    if (!c) return;
    request('/campaign-totals').then((t) => setRaised(t[c.title] || 0)).catch(() => setRaised(0));
  }, [c]);

  if (!c) return <NotFound />;

  const left = daysLeft(c.ends);
  const ended = left <= 0;
  const pct = Math.min(100, Math.round((raised / c.goal) * 100));
  const shareUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const shareText = encodeURIComponent(c.title);

  return (
    <>
      <PageHero title={c.title} image="/images/page-hero-campaigns.png" dim={0.55} crumbs={[{ label: 'Home', to: '/' }, { label: 'Campaigns', to: '/campaigns' }, { label: c.title }]} />

      <div className="container cd-layout">
        <article className="cd-main">
          <div className="cd-hero-card">
            <div className="cd-hero-img">
              <img src={c.heroImage || c.image} alt="" />
              {!ended && <Link to={`/donate?campaign=${c.slug}`} className="cd-donate">Donate Now</Link>}
            </div>
            <div className="cd-meta">
              <span><Icon name="calendar" size={13} strokeWidth={2} /> {fmtDate(c.ends)}</span>
              <span><Icon name="user" size={13} strokeWidth={2} /> {c.organiser}</span>
              <span><Icon name="clock" size={13} strokeWidth={2} /> {ended ? 'Campaign has ended' : `${left} Days Left`}</span>
              <span><Icon name="mapPin" size={13} strokeWidth={2} /> {CAMPAIGN_LOCATION}</span>
            </div>
            <div className="cg-progress cd-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% of goal`}>
              <i style={{ width: `${pct}%` }} />
              <b style={{ left: `clamp(17px, ${pct}%, calc(100% - 17px))` }}>{pct}%</b>
            </div>
            <div className="cg-amounts cd-amounts">
              <span>Pledged: <strong>{money(raised)}</strong></span>
              <span>Goal: <strong>{money(c.goal)}</strong></span>
            </div>
          </div>

          <div className="cd-content">
            <p>{c.text}</p>
            {c.gallery && <img className="cd-gallery" src={c.gallery} alt="" loading="lazy" />}
            <p>
              Every gift to this campaign goes to <strong>{c.title}</strong>. Our {c.organiser} plans
              each step carefully and reports back to the community on how donations have been spent.
            </p>
            <p>
              Whether you give a little or a lot, your support makes a real difference to families in our community.
              The Prophet ﷺ said: <em>“Charity does not decrease wealth.”</em> (Sahih Muslim)
            </p>

            {c.needs?.length > 0 && (
              <>
                <h2>We Want Your Help For:</h2>
                <ul className="cd-needs">
                  {c.needs.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </>
            )}
          </div>

          <div className="cd-share">
            <div>
              Share This:
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><Icon name="facebook" size={13} fill="currentColor" strokeWidth={0} /></a>
              <a href={`https://x.com/intent/post?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noreferrer" aria-label="Share on X"><Icon name="xLogo" size={12} fill="currentColor" strokeWidth={0} /></a>
              <a href={`https://wa.me/?text=${shareText}%20${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Share on WhatsApp"><Icon name="phone" size={13} strokeWidth={2} /></a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn"><Icon name="linkedin" size={12} fill="currentColor" strokeWidth={0} /></a>
            </div>
            <div className="cd-tags">Tags: {CAMPAIGN_TAGS.map((t) => <span key={t}>{t}</span>)}</div>
          </div>

          <Comments campaign={c} />
        </article>

        <PageSidebar
          excludeCampaign={c.slug}
          searchLabel="Search campaigns"
          recent={CAMPAIGNS.filter((o) => o.slug !== c.slug).slice(0, 3).map((o) => ({
            key: o.slug,
            title: o.title,
            to: `/campaigns/${o.slug}`,
            image: o.image,
            meta: daysLeft(o.ends) > 0 ? `Ends ${fmtDate(o.ends)}` : 'Campaign has ended',
          }))}
        />
      </div>
    </>
  );
}
