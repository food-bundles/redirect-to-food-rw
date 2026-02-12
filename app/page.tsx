"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "https://food.rw";
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center gap-6">
        <h1 className="text-green-600 text-xl font-bold tracking-wide">Food Bundles</h1>
        <div className="flex gap-2">
          <span className="w-3 h-3 bg-green-600 rounded-full animate-bounce [animation-delay:0ms]"></span>
          <span className="w-3 h-3 bg-green-600 rounded-full animate-bounce [animation-delay:150ms]"></span>
          <span className="w-3 h-3 bg-green-600 rounded-full animate-bounce [animation-delay:300ms]"></span>
        </div>
      </div>
    </div>
  );
}
