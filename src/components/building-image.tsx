export function BuildingImage({
  image,
  alt,
  eager = false,
  thumbnail = false,
}: {
  image: string;
  alt: string;
  eager?: boolean;
  thumbnail?: boolean;
}) {
  return (
    <img
      src={`/assets/img/photography/${image}-${thumbnail ? "640" : "1440"}.webp`}
      srcSet={`/assets/img/photography/${image}-640.webp 640w, /assets/img/photography/${image}-1440.webp 1440w`}
      sizes={
        thumbnail
          ? "(max-width: 700px) 100vw, 33vw"
          : "(max-width: 860px) 100vw, 66vw"
      }
      width={1536}
      height={1024}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
