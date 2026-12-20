"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

export type IntroPhase = "checking" | "playing" | "exiting" | "complete";

interface PointerCoords {
  /** Normalized -1 to 1 */
  x: number;
  /** Normalized -1 to 1 */
  y: number;
}

interface AnimationContextValue {
  introPhase: IntroPhase;
  introAlreadySeen: boolean;
  reducedMotion: boolean;
  pageVisible: boolean;
  webglSupported: boolean;
  isMobileViewport: boolean;
  pointerRef: React.MutableRefObject<PointerCoords>;
  skipIntro: () => void;
  markIntroExiting: () => void;
  completeIntro: () => void;
  replayIntro: () => void;
  reportWebglFailed: () => void;
}

const AnimationContext = createContext<AnimationContextValue | null>(null);

const noopSubscribe = () => () => {};

function subscribeMediaQuery(query: string) {
  return (callback: () => void) => {
    if (typeof window === "undefined") return () => {};
    const mq = window.matchMedia(query);
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  };
}

function getMediaQuerySnapshot(query: string): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(query).matches;
}

const subscribeReducedMotion = subscribeMediaQuery(
  "(prefers-reduced-motion: reduce)"
);
const subscribeMobileViewport = subscribeMediaQuery("(max-width: 767px)");

function subscribePageVisibility(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getPageVisibleSnapshot(): boolean {
  if (typeof document === "undefined") return true;
  return !document.hidden;
}

let cachedWebglSupport: boolean | null = null;

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { powerPreference: "low-power" }) ||
      canvas.getContext("webgl", { powerPreference: "low-power" }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) {
      cachedWebglSupport = false;
      return false;
    }
    const loseExt = (gl as WebGLRenderingContext).getExtension(
      "WEBGL_lose_context"
    );
    loseExt?.loseContext();
    cachedWebglSupport = true;
    return true;
  } catch {
    cachedWebglSupport = false;
    return false;
  }
}

function computeInitialIntroState(reducedMotion: boolean): {
  phase: IntroPhase;
  seen: boolean;
} {
  if (typeof window === "undefined") {
    return { phase: "checking", seen: false };
  }

  // Only Screen 01 (/) should trigger the Screen 00 cinematic opening
  if (window.location.pathname !== "/") {
    return { phase: "complete", seen: true };
  }

  const params = new URLSearchParams(window.location.search);
  const forceReplay = params.get("replayIntro") === "1";
  const forceSkip = params.get("skipIntro") === "1";

  let seen = false;
  try {
    seen =
      window.sessionStorage.getItem(PORTFOLIO_CONFIG.intro.sessionKey) === "1";
  } catch {
    seen = false;
  }

  if (forceReplay && !reducedMotion) {
    return { phase: "playing", seen: false };
  }

  if (reducedMotion || forceSkip || seen) {
    return { phase: "complete", seen: true };
  }

  return { phase: "playing", seen: false };
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => getMediaQuerySnapshot("(prefers-reduced-motion: reduce)"),
    () => false
  );

  const isMobileViewport = useSyncExternalStore(
    subscribeMobileViewport,
    () => getMediaQuerySnapshot("(max-width: 767px)"),
    () => false
  );

  const pageVisible = useSyncExternalStore(
    subscribePageVisibility,
    getPageVisibleSnapshot,
    () => true
  );

  const [introOverride, setIntroOverride] = useState<{
    phase: IntroPhase;
    seen: boolean;
  } | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });

  const resolvedIntro = useMemo(() => {
    if (!isHydrated) {
      return { phase: "checking" as IntroPhase, seen: false };
    }
    if (reducedMotion) {
      return { phase: "complete" as IntroPhase, seen: true };
    }
    if (introOverride) {
      return introOverride;
    }
    return computeInitialIntroState(false);
  }, [isHydrated, reducedMotion, introOverride]);

  const webglSupported = useMemo(() => {
    if (!isHydrated || webglFailed) return false;
    return detectWebGLSupport();
  }, [isHydrated, webglFailed]);

  const persistIntroSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(PORTFOLIO_CONFIG.intro.sessionKey, "1");
    } catch {
      // Ignore storage restrictions in private browsing modes
    }
    document.documentElement.dataset.intro = "done";
  }, []);

  const markIntroExiting = useCallback(() => {
    setIntroOverride((prev) => {
      if (prev && prev.phase !== "playing") return prev;
      return { phase: "exiting", seen: false };
    });
  }, []);

  const completeIntro = useCallback(() => {
    persistIntroSeen();
    setIntroOverride({ phase: "complete", seen: true });
  }, [persistIntroSeen]);

  const skipIntro = useCallback(() => {
    persistIntroSeen();
    setIntroOverride({ phase: "complete", seen: true });
  }, [persistIntroSeen]);

  const replayIntro = useCallback(() => {
    if (reducedMotion) return;
    try {
      window.sessionStorage.removeItem(PORTFOLIO_CONFIG.intro.sessionKey);
    } catch {
      // Ignore
    }
    document.documentElement.dataset.intro = "play";
    setIntroOverride({ phase: "playing", seen: false });
  }, [reducedMotion]);

  const reportWebglFailed = useCallback(() => {
    setWebglFailed(true);
  }, []);

  // Sync HTML dataset attribute with intro phase
  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.dataset.intro =
      resolvedIntro.phase === "playing" || resolvedIntro.phase === "exiting"
        ? "play"
        : "done";
  }, [isHydrated, resolvedIntro.phase]);

  // Pause GSAP & CSS animations when the document tab is not visible
  useEffect(() => {
    if (pageVisible) {
      gsap.globalTimeline.resume();
      document.documentElement.classList.remove("animations-paused");
    } else {
      gsap.globalTimeline.pause();
      document.documentElement.classList.add("animations-paused");
    }
  }, [pageVisible]);

  // Track pointer position for mouse-responsive depth layers (desktop fine pointer only)
  useEffect(() => {
    if (reducedMotion || isMobileViewport) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [reducedMotion, isMobileViewport]);

  const value = useMemo<AnimationContextValue>(
    () => ({
      introPhase: resolvedIntro.phase,
      introAlreadySeen: resolvedIntro.seen,
      reducedMotion,
      pageVisible,
      webglSupported,
      isMobileViewport,
      pointerRef,
      skipIntro,
      markIntroExiting,
      completeIntro,
      replayIntro,
      reportWebglFailed,
    }),
    [
      resolvedIntro.phase,
      resolvedIntro.seen,
      reducedMotion,
      pageVisible,
      webglSupported,
      isMobileViewport,
      skipIntro,
      markIntroExiting,
      completeIntro,
      replayIntro,
      reportWebglFailed,
    ]
  );

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimationContext(): AnimationContextValue {
  const ctx = useContext(AnimationContext);
  if (!ctx) {
    throw new Error("useAnimationContext must be used inside AnimationProvider");
  }
  return ctx;
}
