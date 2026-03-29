import { ProductForm } from "@/components/forms/product-form";

export default function CreateProductPage() {
  return (
    <main className="flex-1">
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Create Product</h1>
            <p className="text-muted-foreground mt-2">Add a new product to your catalog</p>
          </div>
          <ProductForm />
        </div>
      </div>
    </main>
  );
}
