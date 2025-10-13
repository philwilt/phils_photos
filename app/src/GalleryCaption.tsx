import React from "react";

export interface GalleryCaption {
  caption: string;
}

export const GalleryCaption: React.FC<{
  caption: string;
}> = ({ caption }) => {
  return (
    <p
      className="gallery__item__caption text-sm text-center text-neutral-400
"
    >
      {caption}
    </p>
  );
};
