import React from "react";
import Link from "next/link";
import Gallery from "../../src/Gallery";
import patagonia from "../patagonia/patagonia.json";

const Page: React.FC = () => {
  const gallery: Gallery = {
    galleryItems: patagonia.images,
    title: patagonia.title,
  };

  return (
    <div className="mt-10">
      <Link href="/galleries">
        <h1 className="text-3xl font-large flex flex-row mt-6 font-extrabold justify-center">
          Galleries
        </h1>
      </Link>
      <div className="flex flex-col gap-5 p-15 md:gap-8 h-auto grid-flow-col md:grid-flow-row">
        <Gallery galleryItems={gallery.galleryItems} title={gallery.title} />
      </div>
    </div>
  );
};

export default Page;
