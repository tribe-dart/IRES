import { BuildingTypePage } from "@/components/building-type-page";
import { buildingTypes } from "@/lib/buildings";
import { metadataFor } from "@/lib/page-metadata";
export const metadata = metadataFor("residential");
export default function Page() {
  return <BuildingTypePage building={buildingTypes[0]} />;
}
