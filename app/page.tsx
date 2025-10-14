import React from "react";
import Image from "next/image";
import Link from "next/link";

const Page: React.FC = () => {
  return (
    <div className="grid items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-1 items-center sm:items-start justify-center">
        <h1 className="text-3xl font-large flex flex-row mt-6">
          Phil Takes Photos
        </h1>
        <h2 className="text-xl font-large flex flex-row mt-2 text-center">
          capturing the surreal and the serene
        </h2>

        <Link href="/galleries">
          <div className=" text-xl font-large flex flex-row mt-2 text-center rounded-sm pl-10 pr-40 pt-10 pb-20 bg-[url(/hero-1.png)] bg-cover">
            <div className="text-xl font-large flex flex-row mt-2 text-center bg-neutral-50 pl-5 pr-5 dark:text-neutral-950">
              Gallery
            </div>
          </div>
        </Link>
      </main>
    </div>
  );
};

export default Page;
