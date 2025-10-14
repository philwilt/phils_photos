import React from "react";

export interface GalleryCaption {
  caption: string;
}

export const GalleryCaption: React.FC<{
  caption: string;
}> = ({ caption }) => {
  return (
    <p className="gallery__item__caption text-sm text-center dark:text-background mt-2">
      {caption}
    </p>
  );
};
