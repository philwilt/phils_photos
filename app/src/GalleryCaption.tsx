import React from "react";

export interface GalleryCaption {
  caption: string;
}

export const GalleryCaption: React.FC<{
  caption: string;
}> = ({ caption }) => {
  return <div className="gallery)__item__caption">{caption}</div>;
};
