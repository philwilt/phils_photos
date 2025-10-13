import React from "react";
import Gallery from "../src/Gallery";
import patagonia from "./patagonia/patagonia.json";
import yakima from "./yakima/yakima.json";

export default function Page() {
  const galleries: Gallery[] = [
    { galleryItems: patagonia.images, title: patagonia.title },
    { galleryItems: yakima.images, title: yakima.title },
  ];
  return (
    <div>
      <h1 className="text-lg">Galleries</h1>

      {galleries.map((gallery, index) => (
        <Gallery galleryItems={gallery.galleryItems} key={index} />
      ))}

      {/*<Gallery galleryItems={galleries[0].galleryItems} />*/}
    </div>
  );
}
