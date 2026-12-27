import type { ComponentPropsWithoutRef } from "react";
import images from "./images.json";

export type ImageName = keyof typeof images;

type ImgProps = Omit<ComponentPropsWithoutRef<"img">, "src" | "srcSet" | "width" | "height" | "loading" | "alt"> & {
  /** Name of a PNG in images/app-previews/, without its extension. */
  name: ImageName;
  alt: string;
  /** Space taken on screen, so that the browser picks the lightest file. */
  sizes: string;
  /** Load straight away. Only for an image visible before any scroll. */
  priority?: boolean;
};

export function Img({ name, alt, sizes, priority = false, ...props }: ImgProps) {
  const { width, height, widths, version } = images[name];
  const url = (size: number) => `/app-previews/${name}-${size}.webp?v=${version}`;
  return <img
    {...props}
    src={url(width)}
    srcSet={widths.map(size => `${url(size)} ${size}w`).join(", ")}
    sizes={sizes}
    width={width}
    height={height}
    alt={alt}
    loading={priority ? "eager" : "lazy"}
    decoding="async"
    fetchPriority={priority ? "high" : undefined}
  />;
}

export const logoIcon = "/app-previews/icon-135.webp";
