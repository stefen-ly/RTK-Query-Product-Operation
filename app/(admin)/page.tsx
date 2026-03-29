import { ProductForm } from "@/components/forms/product-form";
import { UpdateProductForm } from "@/components/forms/update-product-form";
import { DeleteProductByIdForm } from "@/components/forms/delete-product-form";

export default function AdminPage() {
  return (
    <main className="flex-1">
      <div className="p-4">
        <div className="grid gap-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
            <ProductForm />
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Update Product</h2>
            <UpdateProductForm />
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Delete Product</h2>
            <DeleteProductByIdForm />
          </section>
        </div>
      </div>
    </main>
  );
}
