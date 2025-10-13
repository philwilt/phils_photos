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
    <div className="bg-white dark:bg-neutral-100 gallery__item rounded-md p-4 shadow-lg shadow-black-500/10">
      <GalleryImage src={src} />
      <GalleryCaption caption={caption} />
    </div>
  );
};
