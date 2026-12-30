"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { LinkIcon as LinkIcon } from "@heroicons/react/24/solid";

export default function LinkTile() {
  const [isVisible, setVisible] = useState(false);
  const toggleLinks = () => setVisible((v) => !v);

  return (
    <div className="self-start mb-auto flex flex-row gap-4">
      <div className="relative hover:cursor-pointer" onClick={toggleLinks}>
        <div className="absolute inset-0 bg-[#253956] bg-blend-color-burn mix-blend-color-burn animate-fade-in" />
        <div className="relative flex flex-col items-center border-2 border-white border-dashed p-2">
          <LinkIcon className="text-white p-1 size-12" />
          <p className="w-full text-white text-center text-sm">links:</p>
        </div>
      </div>
      <div className={isVisible ? "flex flex-row gap-4" : "hidden"}>
        <a
          href="https://github.com/Blaithnaid"
          className="relative flex flex-col items-center border-2 border-white border-dashed p-2"
        >
          <div className="absolute inset-0 bg-[#253956] bg-blend-color-burn mix-blend-color-burn animate-fade-in" />
          <Image
            className="invert"
            src="/icons/github.svg"
            alt="GitHub"
            width={48}
            height={48}
          />
          <p className="text-white mt-auto text-sm">github</p>
        </a>
        <a
          href="https://www.linkedin.com/in/iarla-sparrow-burke/"
          className="relative flex flex-col items-center border-2 border-white border-dashed p-2"
        >
          <div className="absolute inset-0 bg-[#253956] bg-blend-color-burn mix-blend-color-burn animate-fade-in" />
          <Image
            className="invert"
            src="/icons/linkedin.svg"
            alt="LinkedIn"
            width={48}
            height={48}
          />
          <p className="text-white mt-auto text-sm">linkedin</p>
        </a>
        <a
          href="https://tryhackme.com/p/blaith"
          className="relative flex flex-col items-center border-2 border-white border-dashed p-2"
        >
          <div className="absolute inset-0 bg-[#253956] bg-blend-color-burn mix-blend-color-burn animate-fade-in" />
          <Image
            className="invert"
            src="/icons/tryhackme.svg"
            alt="TryHackMe"
            width={48}
            height={48}
          />
          <p className="text-white mt-auto text-sm">tryhackme</p>
        </a>
      </div>
    </div>
  );
}
