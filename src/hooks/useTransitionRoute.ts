import { NavigateOptions } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { usePathname, useRouter } from "next/navigation";

import useLoadingStore from "@/stores/loadingStore";

export type AnimationType =
  | "slide-left"
  | "slide-right"
  | "loading-screen"
  | "none";

export const useTransitionRoute = () => {
  const router = useRouter();
  const pathname = usePathname();
  const setLoadingBlank = useLoadingStore((state) => state.setLoadingBlank);
  const setLoading = useLoadingStore((state) => state.setLoading);

  const push = (
    href: string,
    animation: AnimationType = "slide-left",
    options?: NavigateOptions,
  ) => {
    if (href === pathname) {
      return;
    }

    if (animation === "none") {
      router.push(href, options);
      return;
    }

    if (animation === "loading-screen") {
      setLoading(true, () => {
        router.push(href, options);
      });
      return;
    }

    document.body.style.viewTransitionName = animation;
    document.startViewTransition(() => {
      setLoadingBlank(true);
      router.push(href, options);
    });
  };

  const back = (animation: AnimationType = "slide-right") => {
    if (animation === "none") {
      router.back();
      return;
    }

    if (animation === "loading-screen") {
      setLoading(true, () => {
        router.back();
      });
      return;
    }

    document.body.style.viewTransitionName = animation;
    document.startViewTransition(() => {
      router.back();
    });
  };

  return {
    push,
    back,
  };
};
