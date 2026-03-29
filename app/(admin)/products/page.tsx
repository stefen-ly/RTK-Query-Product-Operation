import { ProductListClient } from "@/components/products/product-list";

export default function ProductsPage() {
  return (
    <main className="flex-1">
      <div className="h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Products</h1>
          <ProductListClient />
        </div>
      </div>
    </main>
  );
}
