"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { MoonIcon } from "@/components/icons/MoonIcon";
import { SunIcon } from "@/components/icons/SunIcon";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  return <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} title={isDark ? "Light theme" : "Dark theme"} className="cursor-pointer rounded-full p-2 transition-colors hover:bg-black/10 dark:hover:bg-white/15">{isDark ? <SunIcon size={15} /> : <MoonIcon size={15} />}</button>;
}
