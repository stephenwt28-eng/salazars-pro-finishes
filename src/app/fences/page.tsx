import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import photos from "@/data/photos.json";

export const metadata: Metadata = { title: "Fences" };

export default function FencesPage() {
  return (
    <ServicePage
      title="Fences"
      intro="Recent fence and outdoor wood projects in San Diego, CA."
      photos={photos.fences}
    />
  );
}
