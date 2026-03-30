import { Suspense } from "react";
import { ShopContent } from "@/components/ShopContent/ShopContent";

export const metadata = {
  title: "Shop",
  description:
    "Browse our full collection of nail polishes, tools, care products, and accessories. Filter by category and find the perfect supplies for your nail business.",
};

function ShopLoading() {
  return (
    <div style={{ padding: "4rem 1rem", textAlign: "center" }}>
      Loading...
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopLoading />}>
      <ShopContent />
    </Suspense>
  );
}
