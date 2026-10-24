import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import photos from "@/data/photos.json";

export const metadata: Metadata = { title: "Outdoors" };

export default function OutdoorsPage() {
  return (
    <ServicePage
      title="Outdoors"
      intro="Recent fence and outdoor wood projects."
      photos={photos.fences}
    />
  );
}
