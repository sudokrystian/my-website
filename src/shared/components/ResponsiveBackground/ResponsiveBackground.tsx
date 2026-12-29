import type { ReactNode } from "react";

type Props = {
  className: string;
  src: string;
  variants: Record<number, string>;
  sizes?: string;
  children?: ReactNode;
};

export default function ResponsiveBackground({
  className,
  src,
  variants,
  sizes = "100vw",
  children,
}: Props) {
  const srcSet = Object.entries(variants)
    .map(([width, url]) => `${url} ${width}w`)
    .join(", ");

  return (
    <picture className={className} aria-hidden="true">
      {children}
      <img
        alt=""
        fetchPriority="high"
        sizes={sizes}
        srcSet={srcSet}
        src={src}
      />
    </picture>
  );
}
