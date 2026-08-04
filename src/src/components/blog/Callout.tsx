import type { ReactNode } from "react";

export function Callout({
  children,
  color = "#99c1b9",
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <div
      className="px-4 py-3 border-2 my-6"
      style={{ borderColor: color + "40", background: color + "15" }}
    >
      <div className="font-retro text-[1.15rem] text-[--text-muted]" style={{ lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
}
