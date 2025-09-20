"use client";
import PionLoading from "../../utils/pion-loading";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [pionIsActive, setPionIsActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPionIsActive((prev) => (prev + 1) % 4);
    }, 500);

    return () => clearInterval(interval);
  }, []);
  return (
    <main className="flex h-screen w-full flex-col items-center justify-between p-3 bg-[#FFB22C]">
      <section className="flex w-full justify-center items-center h-full">
        {PionLoading.map((item) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.id}
            className={`w-16 h-16 transition duration-500 ${
              item.id === pionIsActive ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </section>
    </main>
  );
}
