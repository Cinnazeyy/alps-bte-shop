import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useConsent } from './consent';
import { Button } from './Button';
import styles from './Misc.module.scss';

interface Props {
  /** youtube-nocookie embed URL */
  src: string;
  title: string;
  poster?: string;
}

/**
 * Two-click embed: no request to YouTube until the user clicks (or has
 * consented to "Externe Medien"). No autoplay.
 */
export function YouTubeConsent({ src, title, poster }: Props) {
  const { consent, save } = useConsent();
  const [clicked, setClicked] = useState(false);
  const load = clicked || consent?.media;

  if (load) {
    return (
      <div className={styles.video}>
        <iframe
          src={`${src}?cc_load_policy=1&hl=de&rel=0`}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className={`${styles.video} ${styles.videoGate}`}>
      {poster && <img src={poster} alt="" />}
      <div className={styles.gateBody}>
        <p className={styles.gateTitle}>{title}</p>
        <p>
          Beim Laden des Videos wird eine Verbindung zu YouTube (Google Ireland Ltd.) über youtube-nocookie.com
          hergestellt; dabei wird u. a. deine IP-Adresse übertragen. Details in der{' '}
          <Link to="/datenschutz#youtube">Datenschutzerklärung</Link>.
        </p>
        <div className={styles.gateActions}>
          <Button onClick={() => setClicked(true)} icon={<Play aria-hidden="true" />}>
            Video laden (YouTube)
          </Button>
          <Button variant="outline-light" onClick={() => save({ analytics: consent?.analytics ?? false, media: true })}>
            Externe Medien immer erlauben
          </Button>
        </div>
      </div>
    </div>
  );
}
