import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import photos from "@/data/photos.json";

export const metadata: Metadata = { title: "Outdoors" };

export default function OutdoorsPage() {
  return (
    <ServicePage
      title="Outdoors"
      intro="Recent outdoor wood finish projects."
      photos={photos.fences}
    />
  );
}
