import Image from "next/image";

export default function ContactRightHeroComp() {
  return (
    <div className="relative min-h-[430px] w-full lg:min-h-[560px]">
      <div className="absolute right-0 top-0 h-[76%] w-[78%] overflow-hidden rounded-lg shadow-two">
        <Image
          src="/contactPageImgs/contactHeroImg1.png"
          alt="Arun Thesis contact support"
          fill
          priority
          sizes="(max-width: 1024px) 80vw, 42vw"
          className="object-cover"
        />
      </div>

      <div className="absolute bottom-0 left-0 h-[48%] w-[56%] overflow-hidden rounded-lg border-4 border-primary shadow-two">
        <Image
          src="/contactPageImgs/chimg2.png"
          alt="Contact Arun Thesis for printing and binding"
          fill
          priority
          sizes="(max-width: 1024px) 56vw, 28vw"
          className="object-cover"
        />
      </div>

      <div className="absolute bottom-8 right-5 max-w-52 rounded-lg border border-secondary bg-primary/95 p-4 shadow-two backdrop-blur">
        <p className="font-poppins text-xs font-bold uppercase text-amber">
          Fast Response
        </p>
        <p className="mt-2 font-roboto text-sm leading-6 text-secondary-inverted">
          Share your file requirements and deadline. We will help you choose the
          right finish.
        </p>
      </div>
    </div>
  );
}
