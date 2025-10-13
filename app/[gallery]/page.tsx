import React from "react";
import Gallery from "../src/Gallery";
import patagonia from "./patagonia/patagonia.json";
import yakima from "./yakima/yakima.json";

// export default function Page() {

const Page: React.FC = () => {
  const galleries: Gallery[] = [
    { galleryItems: yakima.images, title: yakima.title },
    { galleryItems: patagonia.images, title: patagonia.title },
  ];
  return (
    <div className="mt-10">
      <h1 className="text-xl font-extrabold flex flex-row justify-center">
        Galleries
      </h1>
      <div className="flex flex-row gap-5 p-15 md:flex-col md:gap-8 ">
        {galleries.map((gallery, index) => (
          <Gallery
            galleryItems={gallery.galleryItems}
            title={gallery.title}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;
