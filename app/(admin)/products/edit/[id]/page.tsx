import { UpdateProductForm } from "@/components/forms/update-product-form";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="flex-1">
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Edit Product</h1>
            <p className="text-muted-foreground mt-2">Update product {id} details</p>
          </div>
          <UpdateProductForm productId={Number(id)} />
        </div>
      </div>
    </main>
  );
}
