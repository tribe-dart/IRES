import type { BuildingType } from "@/lib/buildings";

export function PhotoCredit({ building }: { building: BuildingType }) {
  const { photo } = building;
  return (
    <span>
      <a href={photo.source}>{photo.title}</a> · {photo.author} ·{" "}
      <a href={photo.licenseUrl}>{photo.license}</a>. Cropped and resized.
    </span>
  );
}
