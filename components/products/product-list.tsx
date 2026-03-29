'use client'

import * as React from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  useGetProductsQuery,
  useDeleteProductMutation
} from "@/lib/features/products/productApi";
import type { ProductResponse } from "@/lib/types/product-type";

import { MoreHorizontalIcon } from "lucide-react"
import { toast } from "sonner";

export function ProductListClient() {
  const router = useRouter();

  const { data, isLoading, isError } = useGetProductsQuery();

  const [deleteProduct, { isLoading: isDeleting }] =
    useDeleteProductMutation();

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await deleteProduct(id).unwrap();
      toast.success("Product deleted successfully");
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  if (isLoading) {
    return <p className="p-4">Loading products...</p>;
  }

  if (isError) {
    return <p className="p-4 text-red-500">Failed to load products</p>;
  }

  return (
    <div className="max-h-[90vh] overflow-y-auto border rounded-md">
    <Table className="w-full">
      <TableHeader className="sticky top-0 bg-white z-10">
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Description</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data?.map((product: ProductResponse) => (
          <TableRow key={product.id}>
            {/* Title */}
            <TableCell className="font-medium">
              {product.title}
            </TableCell>

            {/* Price */}
            <TableCell>
              ${product.price?.toFixed(2)}
            </TableCell>

            {/* Category */}
            <TableCell>
              {product.category?.name || "N/A"}
            </TableCell>

            {/* Description */}
            <TableCell className="max-w-xs truncate">
              {product.description}
            </TableCell>

            {/* Actions */}
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    disabled={isDeleting}
                  >
                    <MoreHorizontalIcon />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  {/* EDIT */}
                  <DropdownMenuItem
                    onClick={() =>
                      router.push(`/products/edit/${product.id}`)
                    }
                  >
                    Edit
                  </DropdownMenuItem>

                  {/* DUPLICATE */}
                  <DropdownMenuItem>
                    Duplicate
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  {/* DELETE */}
                  <DropdownMenuItem
                    onClick={() => handleDelete(product.id)}
                    className="text-red-500"
                  >
                    Delete
                  </DropdownMenuItem>

                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>

          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
  );
}
