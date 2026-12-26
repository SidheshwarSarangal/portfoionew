import type { ReactNode } from "react";

export default function ScrollScene({ children }: { children: ReactNode }) {
  return (
    <div className="scroll-scene relative">
      <div className="scroll-scene-content">{children}</div>
    </div>
  );
}
