"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "@/lib/features/products/productApi";

const formSchema = z.object({
  title: z.string().min(5).max(32),
  description: z.string().min(20).max(100),
  price: z.coerce.number().min(0.01),
});

type FormData = z.infer<typeof formSchema>;

export function UpdateProductForm() {
  const router = useRouter();
  const params = useParams();

  const productId = Number(params.id);

  const { control, handleSubmit, reset } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
    },
  });

  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductByIdQuery(productId, {
    skip: !productId || isNaN(productId),
  });

  const [updateProduct, { isLoading: isUpdating }] =
    useUpdateProductMutation();

  const [deleteProduct, { isLoading: isDeleting }] =
    useDeleteProductMutation();

  // ✅ Fill form
  React.useEffect(() => {
    if (!product) return;

    reset({
      title: product.title,
      description: product.description,
      price: product.price,
    });
  }, [product, reset]);

  const onSubmit = async (data: FormData) => {
    if (!product) {
      toast.error("Product not loaded");
      return;
    }

    if (!product.category?.id) {
      toast.error("Category missing");
      return;
    }

    const payload = {
      id: productId,
      title: data.title,
      description: data.description,
      price: data.price,
      categoryId: product.category.id,
      images:
        product.images?.length > 0
          ? product.images
          : ["https://placehold.co/600x400"], 
    };

    console.log("🟡 Sending update:", payload);

    try {
      const result = await updateProduct(payload).unwrap();

      console.log("Updated:", result);

      toast.success("Product updated successfully");
    } catch (err: any) {
      console.error(" Update error:", err);

      toast.error(
        err?.data?.message ||
        err?.error ||
        "Update failed"
      );
    }
  };

  const handleDelete = async () => {
    const confirmDelete = confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      await deleteProduct(productId).unwrap();

      console.log("Deleted:", productId);

      toast.success("Product deleted");

      router.push("/products"); // back to list
    } catch (err: any) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  // ─────────────────────────────

  if (!productId || isNaN(productId)) {
    return <p className="p-4 text-red-500">Invalid product ID</p>;
  }

  if (isLoading) return <p className="p-4">Loading...</p>;

  if (isError || !product) {
    return <p className="p-4 text-red-500">Product not found</p>;
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Edit Product</CardTitle>
      </CardHeader>

      <CardContent>
        <form id="update-form" onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>

            {/* Title */}
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <Field>
                  <FieldLabel>Title</FieldLabel>
                  <Input {...field} />
                </Field>
              )}
            />

            {/* Description */}
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Field>
                  <FieldLabel>Description</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea {...field} rows={4} />
                    <InputGroupAddon>
                      <InputGroupText>
                        {field.value?.length ?? 0}/100
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              )}
            />

            {/* Price */}
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <Field>
                  <FieldLabel>Price</FieldLabel>
                  <Input
                    type="number"
                    step="0.01"
                    {...field}
                    onChange={(e) =>
                      field.onChange(Number(e.target.value))
                    }
                  />
                </Field>
              )}
            />

          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex justify-end gap-2">
        {/* DELETE */}
        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>

        {/* UPDATE */}
        <Button
          type="submit"
          form="update-form"
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Update"}
        </Button>
      </CardFooter>
    </Card>
  );
}