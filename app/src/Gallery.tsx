import React from "react";
import { GalleryItem } from "../src/GalleryItem";

export interface Gallery {
  galleryItems: GalleryItem[];
  title: string;
}

export const Gallery: React.FC<{
  galleryItems: GalleryItem[];
  title: string;
}> = ({ galleryItems, title }) => {
  return (
    <>
      <div className="gallery bg-neutral-100 dark:bg-white rounded-sm">
        <h2 className="text-lg font-medium flex flex-row justify-evenly text-neutral-600 mt-6">
          {title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-5">
          {galleryItems.map(({ src, caption }, index) => (
            <GalleryItem src={src} caption={caption} key={index} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Gallery;
