import React from 'react';
import './coll2.css';

// ── Types ─────────────────────────────────────────
interface ShardImage {
  src: string;
  alt: string;
  label: string;
}

interface PhotoCollageProps {
  images?: ShardImage[];
  title?: string;
  titleAccent?: string;
  subtitle?: string;
  caption?: string;
}

// ── Default placeholder images (Unsplash) ────────
const DEFAULT_IMAGES: ShardImage[] = [
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80',
    alt: 'Mountain peaks',
    label: '01',
  },
  {
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=700&q=80',
    alt: 'Forest light',
    label: '02',
  },
  {
    src: 'https://images.unsplash.com/photo-1682685797406-97f364419b4a?w=700&q=80',
    alt: 'Desert dunes',
    label: '03',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    alt: 'Ocean shore',
    label: '04',
  },
  {
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    alt: 'Alpine lake',
    label: '05',
  },
  {
    src: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=500&q=80',
    alt: 'Tidal pool',
    label: '06',
  },
];

// ── Component ─────────────────────────────────────
const PhotoCollage: React.FC<PhotoCollageProps> = ({
  images = DEFAULT_IMAGES,
  title = 'FRAG',
  titleAccent = 'MENT',
  subtitle = 'A visual study in light & form',
  caption = 'Hover to reveal',
}) => {
  const imgs = [...DEFAULT_IMAGES, ...images].slice(0, 6);

  return (
    <div className="collage-root">
      {/* Heading */}
      <h1 className="collage-heading">
        {title}
        <span>{titleAccent}</span>
      </h1>
      <p className="collage-sub">{subtitle}</p>

      {/* Canvas */}
      <div className="collage-canvas" role="img" aria-label="Photo collage">

        {/* Shard 1 — large left */}
        <div className="shard shard-1">
          <img src={imgs[0].src} alt={imgs[0].alt} loading="lazy" />
          <span className="shard-label">{imgs[0].label}</span>
        </div>

        {/* Shard 2 — top right */}
        <div className="shard shard-2">
          <img src={imgs[1].src} alt={imgs[1].alt} loading="lazy" />
          <span className="shard-label">{imgs[1].label}</span>
        </div>

        {/* Shard 3 — mid right */}
        <div className="shard shard-3">
          <img src={imgs[2].src} alt={imgs[2].alt} loading="lazy" />
          <span className="shard-label">{imgs[2].label}</span>
        </div>

        {/* Shard 4 — bottom right wedge */}
        <div className="shard shard-4">
          <img src={imgs[3].src} alt={imgs[3].alt} loading="lazy" />
          <span className="shard-label">{imgs[3].label}</span>
        </div>

        {/* Shard 5 — bottom center strip */}
        <div className="shard shard-5">
          <img src={imgs[4].src} alt={imgs[4].alt} loading="lazy" />
          <span className="shard-label">{imgs[4].label}</span>
        </div>

        {/* Shard 6 — top center accent */}
        <div className="shard shard-6">
          <img src={imgs[5].src} alt={imgs[5].alt} loading="lazy" />
          <span className="shard-label">{imgs[5].label}</span>
        </div>
      </div>

      {/* Caption */}
      <p className="collage-caption">{caption}</p>
    </div>
  );
};

export default PhotoCollage;