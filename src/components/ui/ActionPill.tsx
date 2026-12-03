import type { ReactNode } from "react";
import { ChevronRightIcon } from "@/components/icons/ChevronRightIcon";

type ActionPillProps = { children: ReactNode; dark?: boolean };

export function ActionPill({ children, dark = false }: ActionPillProps) {
  return <button type="button" className={`cursor-pointer rounded-full border px-6 py-2.5 text-[11px] transition-colors ${dark ? "border-white/60 text-white hover:bg-white hover:text-black" : "border-black/40 text-black hover:bg-black hover:text-white"}`}>{children}<ChevronRightIcon className="ml-3 inline" size={10} /></button>;
}


