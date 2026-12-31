import { getImageProps, type StaticImageData } from "next/image";

/** Hero banner with separate artwork for desktop and mobile; only one is downloaded. */
export default function BannerImage({
  desktop,
  mobile,
  priority = false,
}: {
  desktop: StaticImageData;
  mobile: StaticImageData;
  priority?: boolean;
}) {
  const common = { alt: "", sizes: "100vw", loading: "eager" as const };
  const { props: wide } = getImageProps({ ...common, src: desktop });
  const { props: narrow } = getImageProps({ ...common, src: mobile });

  return (
    <picture>
      <source media="(max-width: 991px)" srcSet={narrow.srcSet} sizes="100vw" />
      <img {...wide} alt="" fetchPriority={priority ? "high" : "auto"} />
    </picture>
  );
}
