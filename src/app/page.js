"use client";
import Onboarding from "@/components/Onboarding";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    document.addEventListener("contextmenu", (e) => {
      e.preventDefault();
    });
  });
  return <Onboarding />;
}
    