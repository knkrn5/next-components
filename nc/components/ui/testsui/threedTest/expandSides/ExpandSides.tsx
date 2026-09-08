import React from "react";
import "./expandSides.css";

export interface CubePanel {
  /** Image to show inside the panel */
  src: string;
  alt?: string;
  /** Border color for this panel */
  color: string;
  /** Which edge of the center cube this panel hinges from */
  position: "top" | "bottom" | "left" | "right" | "far-right";
}

interface CubeGalleryProps {
  /** The center, always-visible image */
  centerImage: string;
  centerAlt?: string;
  /** The panels that fan out from the center */
  panels: CubePanel[];
}

/**
 * CubeGallery
 * -----------
 * A center "cube" image with side panels that hinge open from its edges,
 * fanning outward (like the reference screenshot). Each panel rotates
 * around the edge it touches (its transform-origin) and animates further
 * open on hover/focus of the whole scene.
 */
const ExpandSides: React.FC<CubeGalleryProps> = ({
  centerImage,
  centerAlt = "center",
  panels,
}) => {
  return (
    <div className="cube-gallery">
      <div className="cube-scene">
        {/* center cube */}
        <div className="cube-center">
          <img src={centerImage} alt={centerAlt} />
        </div>

        {/* hinged side panels */}
        {panels.map((panel, i) => (
          <div
            key={i}
            className={`cube-panel cube-panel--${panel.position}`}
            style={
              {
                "--panel-color": panel.color,
              } as React.CSSProperties
            }
          >
            <img src={panel.src} alt={panel.alt ?? `panel-${i}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpandSides;
