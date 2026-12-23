import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function GridBackgroundDemo({
  children,
}: Props) {
  return (
    <div className="notebook-page relative">
      <div className="relative flex min-h-screen flex-col">
        {children}
      </div>
    </div>
  );
}