import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import photos from "@/data/photos.json";

export const metadata: Metadata = { title: "Kitchen Finishes" };

export default function KitchensPage() {
  return (
    <ServicePage
      title="Kitchen Finishes"
      intro="Recent kitchen finish projects in San Diego, CA."
      photos={photos.kitchens}
    />
  );
}
