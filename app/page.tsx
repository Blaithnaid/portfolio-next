import Image from "next/image";
import CVSpan from "@/components/CV";
import HomeBg from "@/public/home.webp";
import ImagePreloader from "@/components/ImagePreloader";
import LinkTile from "@/components/LinkTile";

export default function HomePage() {
  return (
    <div className="relative flex flex-col justify-end items-end p-4 w-full h-[calc(100vh-12.5rem)] md:h-screen overflow-hidden">
      <ImagePreloader />
      <Image
        src={HomeBg}
        alt="background"
        fill
        priority
        sizes="100vw"
        className="object-cover -z-10 pointer-events-none"
      />
      <LinkTile />
      <div className="w-full md:w-125 min-h-60 text-left text-lg relative">
        <div className="absolute inset-0 bg-[#253956] bg-blend-color-burn mix-blend-color-burn animate-fade-in" />
        <div className="flex flex-col gap-1 border-2 text-white border-white border-dashed justify-between relative z-10 p-4 h-full hover:cursor-default">
          <p>
            <b>hi! my name is iarla.</b> i&apos;m a student of the msc in cyber
            security at{" "}
            <a
              className="underline hover:text-blue-300"
              href="https://www.qub.ac.uk/"
            >
              QUB
            </a>{" "}
            in Belfast, computing graduate of{" "}
            <a className="underline hover:text-blue-300" href="https://atu.ie">
              ATU galway
            </a>
            , and sound engineer. this site is intended to document my past work
            and provide an overview of my skills.
          </p>
          <p>
            feel free to have a click around to find out what i&apos;m up to, or
            head straight to my contact page (the little envelope in the
            navbar!) if you want to get in touch.
          </p>
          <div>
            just interested in seeing my cv? you can take a look <CVSpan />
          </div>
        </div>
      </div>
    </div>
  );
}
