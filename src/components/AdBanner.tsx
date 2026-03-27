import { useEffect, useRef } from 'react';

export default function AdBanner() {
  const adLoaded = useRef(false);

  useEffect(() => {
    if (adLoaded.current) return;
    
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      adLoaded.current = true;
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block', width: '100%', height: '100%' }}
      data-ad-client="ca-pub-2594208069691377"
      data-ad-slot="6456497329"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
