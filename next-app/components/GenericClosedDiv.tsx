"use client";

import { ReactNode, useState } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export default function GenericClosedDiv({ title, children }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {isOpen ? (
        <div>{children}</div>
      ) : (
        <div
          className="text-sm py-2 pl-8 cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          {title}
        </div>
      )}
    </div>
  );
}
