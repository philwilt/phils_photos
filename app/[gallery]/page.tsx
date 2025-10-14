import React from "react";
import Link from "next/link";
import Gallery from "../src/Gallery";
import patagonia from "./patagonia/patagonia.json";
import yakima from "./yakima/yakima.json";

const Page: React.FC = () => {
  const galleries: Gallery[] = [
    { galleryItems: yakima.images.slice(0, 3), title: yakima.title },
    { galleryItems: patagonia.images.slice(0, 3), title: patagonia.title },
  ];
  return (
    <div className="mt-10">
      <Link href="/galleries">
        <h1 className="text-3xl font-large flex flex-row mt-6 font-extrabold justify-center">
          Galleries
        </h1>
      </Link>
      <div className="flex flex-col gap-5 p-15 md:gap-8 h-auto grid-flow-col md:grid-flow-row">
        {galleries.map((gallery, index) => (
          <Link
            className="gallery"
            key={index}
            href={`/gallery/${gallery.title.toLowerCase()}`}
          >
            <Gallery
              galleryItems={gallery.galleryItems}
              title={gallery.title}
              link
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Page;
