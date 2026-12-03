import { SvgIcon } from "@/components/ui/SvgIcon";
export function Stars({ size = 9 }: { size?: number }) { return <span className="inline-flex gap-px text-yellow-400">{Array.from({ length: 5 }, (_, i) => <SvgIcon key={i} size={size} fill="currentColor" sw={0}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></SvgIcon>)}</span>; }
