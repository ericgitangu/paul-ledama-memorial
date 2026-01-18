import PhotoGallery from "@/components/PhotoGallery";
import { paulLedama } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Paul Ledama Memorial",
  description: `Photo memories of ${paulLedama.fullName} - celebrating a life beautifully lived.`,
};

// Generate list of all images from the sequential pattern
const allImages = [
  // _MG series
  { src: "/images/_MG_0011-1.JPG", alt: "Memorial photo 1" },
  { src: "/images/_MG_0012-1.JPG", alt: "Memorial photo 2" },
  { src: "/images/_MG_0014-1.JPG", alt: "Memorial photo 3" },
  { src: "/images/_MG_0018-1.JPG", alt: "Memorial photo 4" },
  // 1K1A0939 series
  { src: "/images/1K1A0939-1.JPG", alt: "Service gathering" },
  { src: "/images/1K1A0940-1.JPG", alt: "Family and friends" },
  { src: "/images/1K1A0941-1.JPG", alt: "Memorial service" },
  { src: "/images/1K1A0946-1.JPG", alt: "Celebration of life" },
  { src: "/images/1K1A0948-1.JPG", alt: "Tribute moment" },
  { src: "/images/1K1A0951-1.JPG", alt: "Remembrance" },
  { src: "/images/1K1A0952-1.JPG", alt: "Family gathering" },
  { src: "/images/1K1A0961-1.JPG", alt: "Service proceedings" },
  { src: "/images/1K1A0977-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A0979-1.JPG", alt: "Honoring Paul" },
  { src: "/images/1K1A0987-1.JPG", alt: "Service moment" },
  { src: "/images/1K1A0989-1.JPG", alt: "Family tribute" },
  { src: "/images/1K1A0992-1.JPG", alt: "Celebration" },
  { src: "/images/1K1A0994-1.JPG", alt: "Memorial service" },
  { src: "/images/1K1A1020-1.JPG", alt: "Gathering" },
  { src: "/images/1K1A1021-1.JPG", alt: "Tribute" },
  { src: "/images/1K1A1026-1.JPG", alt: "Service" },
  { src: "/images/1K1A1034-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1037-1.JPG", alt: "Family" },
  { src: "/images/1K1A1040-1.JPG", alt: "Remembrance" },
  { src: "/images/1K1A1050-1.JPG", alt: "Proceedings" },
  { src: "/images/1K1A1053-1.JPG", alt: "Tribute moment" },
  { src: "/images/1K1A1068-1.JPG", alt: "Service" },
  { src: "/images/1K1A1074-1.JPG", alt: "Memorial gathering" },
  { src: "/images/1K1A1077-1.JPG", alt: "Family tribute" },
  { src: "/images/1K1A1080-1.JPG", alt: "Celebration" },
  { src: "/images/1K1A1082-1.JPG", alt: "Service moment" },
  { src: "/images/1K1A1083-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1185-1.JPG", alt: "Honoring memory" },
  { src: "/images/1K1A1186-1.JPG", alt: "Service" },
  { src: "/images/1K1A1198-1.JPG", alt: "Family gathering" },
  { src: "/images/1K1A1216-1.JPG", alt: "Tribute" },
  { src: "/images/1K1A1221-1.JPG", alt: "Memorial service" },
  { src: "/images/1K1A1251-1.JPG", alt: "Celebration of life" },
  { src: "/images/1K1A1253-1.JPG", alt: "Remembrance" },
  { src: "/images/1K1A1266-1.JPG", alt: "Family" },
  { src: "/images/1K1A1270-1.JPG", alt: "Service" },
  { src: "/images/1K1A1277-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1293-1.JPG", alt: "Tribute moment" },
  { src: "/images/1K1A1312-1.JPG", alt: "Gathering" },
  { src: "/images/1K1A1318-1.JPG", alt: "Service proceedings" },
  { src: "/images/1K1A1332-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1333-1.JPG", alt: "Family tribute" },
  { src: "/images/1K1A1334-1.JPG", alt: "Celebration" },
  { src: "/images/1K1A1341-1.JPG", alt: "Service" },
  { src: "/images/1K1A1350-1.JPG", alt: "Remembrance" },
  { src: "/images/1K1A1382.JPG", alt: "Memorial moment" },
  { src: "/images/1K1A1384-1.JPG", alt: "Family gathering" },
  { src: "/images/1K1A1387-1.JPG", alt: "Tribute" },
  { src: "/images/1K1A1391-1.JPG", alt: "Service" },
  { src: "/images/1K1A1397-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1402-1.JPG", alt: "Celebration" },
  { src: "/images/1K1A1403-1.JPG", alt: "Family" },
  { src: "/images/1K1A1405-1.JPG", alt: "Service moment" },
  { src: "/images/1K1A1409-1.JPG", alt: "Tribute" },
  { src: "/images/1K1A1410-1.JPG", alt: "Memorial service" },
  { src: "/images/1K1A1417-1.JPG", alt: "Remembrance" },
  { src: "/images/1K1A1428-1.JPG", alt: "Gathering" },
  { src: "/images/1K1A1430-1.JPG", alt: "Service" },
  { src: "/images/1K1A1434-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1451-1.JPG", alt: "Family tribute" },
  { src: "/images/1K1A1457-1.JPG", alt: "Celebration" },
  { src: "/images/1K1A1460-1(1).JPG", alt: "Service proceedings" },
  { src: "/images/1K1A1462-1(1).JPG", alt: "Memorial" },
  { src: "/images/1K1A1464-1(1).JPG", alt: "Tribute moment" },
  { src: "/images/1K1A1471-1(1).JPG", alt: "Family" },
  { src: "/images/1K1A1473-1(1).JPG", alt: "Remembrance" },
  { src: "/images/1K1A1481-1(1).JPG", alt: "Service" },
  { src: "/images/1K1A1483-1(1).JPG", alt: "Memorial gathering" },
  { src: "/images/1K1A1506-1.JPG", alt: "Final tribute" },
  { src: "/images/1K1A1509-1.JPG", alt: "Service moment" },
  { src: "/images/1K1A1510-1.JPG", alt: "Memorial" },
  { src: "/images/1K1A1511-1.JPG", alt: "Celebration of life" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-[var(--accent)] to-[var(--background)]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--foreground)] mb-4">
            Photo Gallery
          </h1>
          <p className="text-[var(--muted)]">
            Cherished memories of {paulLedama.fullName}
          </p>
          <p className="text-[var(--muted)] text-sm mt-2">
            {allImages.length} photos from the memorial service
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <PhotoGallery images={allImages} />
        </div>
      </section>

      {/* Note */}
      <section className="py-8 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[var(--muted)] text-sm">
            Click any photo to view in full screen. Use arrow keys or swipe to navigate.
          </p>
        </div>
      </section>
    </div>
  );
}
