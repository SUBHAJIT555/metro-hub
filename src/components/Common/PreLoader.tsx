import React from "react";
import Image from "next/image";

const PreLoader = () => {
  return (
    <div className="fixed left-0 top-0 z-999999 flex h-screen w-screen items-center justify-center bg-[var(--brutal-bg)]">
      <div className="relative flex flex-col items-center justify-center gap-5">
        <div className="relative h-16 w-16 animate-pulse">
          <Image
            src="/images/logo/icon.svg"
            alt="Metro Hub"
            width={64}
            height={64}
            priority
            className="h-16 w-16"
          />
        </div>
        <Image
          src="/images/logo/logo.svg"
          alt="Metro Hub"
          width={180}
          height={40}
          priority
          className="h-8 w-auto"
        />
      </div>
    </div>
  );
};

export default PreLoader;
