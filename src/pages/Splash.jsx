import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Lantern from '../components/Lantern';
import Mosque, { LogoMark } from '../components/Mosque';
import { Skeleton } from '../components/Skeleton';

export default function Splash() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="splash pattern-dark">
      <Lantern className="splash-lantern left" chain={70} />
      <Lantern className="splash-lantern right" chain={110} />

      <div className="splash-arch">
        <LogoMark size={96} className="splash-logo fade-up" />
        <h1 className="fade-up d1">Central Mosque</h1>
        <p className="tagline fade-up d2">
          Faith <i>•</i> Charity <i>•</i> Community
        </p>
        <h2 className="fade-up d3">
          Shop with Purpose
          <br />
          Support Our Masjid
        </h2>

        <div className="splash-cta">
          {ready ? (
            <Link to="/" className="btn btn-gold fade-up">
              Explore Collection <Icon name="arrowRight" size={16} />
            </Link>
          ) : (
            <Skeleton dark w={200} h={46} r={10} />
          )}
        </div>

        <Mosque className="splash-mosque" color="#B7A771" windowColor="#1E1E1E" />
      </div>
    </div>
  );
}
