import React from "react";
import { GalleryImage } from "./GalleryImage";
import { GalleryCaption } from "./GalleryCaption";

export interface GalleryItem {
  src: string;
  caption: string;
}

export const GalleryItem: React.FC<{
  src: string;
  caption: string;
}> = ({ src, caption }) => {
  return (
    <div className="gallery__item">
      <GalleryImage src={src} />
      <GalleryCaption caption={caption} />
    </div>
  );
};
