import { Award } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function aboutRightHeroBackup() {
  return (
    <div className="relative min-h-[520px]">
      <div className="absolute left-0 top-6 h-72 w-[58%] overflow-hidden rounded-lg shadow-two">
        <Image
          src="/collages/bookcoll3.png"
          alt="Finished thesis binding and academic books"
          fill
          priority
          sizes="(max-width: 1024px) 60vw, 420px"
          className="object-cover"
        />
      </div>
      <div className="absolute right-0 top-0 h-80 w-[52%] overflow-hidden rounded-lg border-4 border-primary shadow-two">
        <Image
          src="/servic-img/thesis-printing-and-binding.jpg"
          alt="Thesis printing and binding at Arun Thesis"
          fill
          priority
          sizes="(max-width: 1024px) 56vw, 380px"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-0 left-1/2 h-64 w-[62%] -translate-x-1/2 overflow-hidden rounded-lg border-4 border-primary shadow-two">
        <Image
          src="/servic-img/thesis-formatting.jpg"
          alt="Academic thesis formatting work"
          fill
          priority
          sizes="(max-width: 1024px) 66vw, 440px"
          className="object-cover"
        />
      </div>
      <div className="absolute bottom-8 left-0 rounded-lg bg-navy p-5 text-white shadow-two">
        <Award className="mb-3 text-amber" size={30} />
        <p className="font-poppins text-sm font-bold uppercase tracking-[0.18em] text-amber">
          Trusted Finish
        </p>
        <p className="mt-2 max-w-52 font-roboto text-sm leading-6 text-white/80">
          Built for final submissions, viva copies and institutional
          documentation.
        </p>
      </div>
    </div>
  );
}
