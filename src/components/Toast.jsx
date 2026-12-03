import Icon from './Icon';
import { useStore } from '../context/StoreContext';

const ICONS = {
  success: 'checkCircle',
  error: 'xCircle',
  warning: 'alertTriangle',
  info: 'infoCircle',
};

// Card-style toast: icon + bold title + ×, optional message, and a progress bar.
// It closes when the bar runs out; hovering pauses the bar (and the timer with it).
export default function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;
  const { type, title, message, duration, key } = toast;
  const urgent = type === 'error' || type === 'warning';

  return (
    <div
      key={key}
      className={`tst tst-${type}`}
      role={urgent ? 'alert' : 'status'}
      aria-live={urgent ? 'assertive' : 'polite'}
    >
      <div className="tst-head">
        <span className="tst-icon"><Icon name={ICONS[type] || ICONS.info} size={20} strokeWidth={2} /></span>
        <b>{title}</b>
        <button type="button" className="tst-close" onClick={dismissToast} aria-label="Close notification">
          <Icon name="x" size={16} strokeWidth={2.2} />
        </button>
      </div>
      {message && <p>{message}</p>}
      <div className="tst-bar" aria-hidden="true">
        <i style={{ animationDuration: `${duration}ms` }} onAnimationEnd={dismissToast} />
      </div>
    </div>
  );
}
