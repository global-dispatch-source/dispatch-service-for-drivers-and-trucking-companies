// src/components/Favicon.jsx
import { useEffect } from 'react';

const Favicon = ({ url }) => {
  useEffect(() => {
    const link =
      document.querySelector("link[rel~='icon']") ||
      document.createElement('link');
    link.rel = 'icon';
    link.href = url;
    document.head.appendChild(link);
  }, [url]);

  return null; // this component does not render anything visually
};

export default Favicon;