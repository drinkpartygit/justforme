"use client";

import { useTransitionRoute } from "@/hooks/useTransitionRoute";

interface BackButtonProps {
  href?: string;
  onClick?: () => void;
}

export default function BackButton({ href, onClick }: BackButtonProps) {
  const router = useTransitionRoute();

  const handleClick = () => {
    if (onClick) onClick(); // eerst eventueel stopgeluid of cleanup
    if (href) router.push(href, "slide-right");
    else router.back();
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Terug"
      title="Terug"
      className="
        absolute top-4 left-3 z-50
        h-12 w-12 flex items-center justify-center
        rounded-full text-white
        bg-background
        active:scale-95 transition
        shadow-[inset_0_-2px_4px_rgba(0,0,0,0.20)]
      "
    >
      <span className="arrow-back"></span>
    </button>
  );
}
