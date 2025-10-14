import React from "react";

export interface Caption {
  short: string;
  technical?: string;
}

export interface GalleryCaption {
  caption: Caption;
}

export const GalleryCaption: React.FC<{
  caption: Caption;
}> = ({ caption }) => {
  return (
    <>
      <p className="gallery__item__caption text-sm text-center dark:text-background mt-2">
        {caption.short}
      </p>
      <p className="italic gallery__item__caption text-xs text-center dark:text-background mt-0">
        {caption.technical}
      </p>
    </>
  );
};
