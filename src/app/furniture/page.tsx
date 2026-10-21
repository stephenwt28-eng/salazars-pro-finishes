import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import photos from "@/data/photos.json";

export const metadata: Metadata = { title: "Furniture" };

export default function FurniturePage() {
  return (
    <ServicePage
      title="Furniture"
      intro="Recent furniture finish projects in San Diego, CA."
      photos={photos.furniture}
    />
  );
}
