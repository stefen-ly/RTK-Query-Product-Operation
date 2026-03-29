"use client";

import * as React from "react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useDeleteProductMutation } from "@/lib/features/products/productApi";

export function DeleteProductByIdForm() {
  const [productId, setProductId] = useState<string>("");

  const [deleteProduct, { isLoading }] = useDeleteProductMutation();

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();

    const id = Number(productId);

    if (!id || isNaN(id)) {
      toast.error("Please enter a valid product ID");
      return;
    }

    try {
      await deleteProduct(id).unwrap();

      toast.success(`Product ID ${id} deleted successfully`);
      setProductId("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete product (maybe ID not found)");
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Delete Product by ID</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleDelete} className="flex gap-2">
          <Input
            type="number"
            placeholder="Enter Product ID"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          />

          <Button
            type="submit"
            variant="destructive"
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}