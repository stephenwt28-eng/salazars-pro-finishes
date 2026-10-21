import Image from "next/image";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export default function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {photos.map((photo) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="mb-4 h-auto w-full"
        />
      ))}
    </div>
  );
}
