"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

import { usePostProductMutation } from "@/lib/features/products/productApi";


const formSchema = z.object({
  title: z
    .string()
    .min(5, "Product title must be at least 5 characters")
    .max(32, "Product title must be at most 32 characters")
    .nonempty("Title is required"),

  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(100, "Description must be at most 100 characters"),

  price: z
    .preprocess(
      (val) => (val === "" ? undefined : Number(val)),
      z.number({
        required_error: "Price is required",
        invalid_type_error: "Price must be a number",
      }).min(1, "Price must be greater than 0")
    ),
});

type FormData = z.infer<typeof formSchema>;

export function ProductForm() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",

    defaultValues: {
      title: "",
      description: "",
      price: undefined as any,
    },
  });

  const [addProduct, { isLoading }] = usePostProductMutation();


  const onSubmit = async (data: FormData) => {
    const newProduct = {
      title: data.title.trim(),
      description: data.description.trim(),
      price: data.price,
      categoryId: 1,
      images: [
        "https://api.escuelajs.co/api/v1/files/0e4b48cb-8ee9-4c26-bfc8-c666e34191e8.jpg",
      ],
    };

    try {
      const res = await addProduct(newProduct).unwrap();

      toast.success(`Product "${res.title}" created successfully`);
      reset();
    } catch (err: any) {
      console.error("Create error:", err);

      toast.error(
        err?.data?.message || "Failed to create product"
      );
    }
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Create Product</CardTitle>
        <CardDescription>
          Fill in all required fields
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>

            {/* TITLE */}
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <Field data-invalid={!!errors.title}>
                  <FieldLabel>Title</FieldLabel>
                  <Input {...field} placeholder="Enter title" />
                  {errors.title && (
                    <FieldError errors={[errors.title]} />
                  )}
                </Field>
              )}
            />

            {/* DESCRIPTION */}
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Field data-invalid={!!errors.description}>
                  <FieldLabel>Description</FieldLabel>

                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      rows={5}
                      className="min-h-24 resize-none"
                      placeholder="Enter description"
                    />

                    <InputGroupAddon>
                      <InputGroupText>
                        {field.value?.length || 0}/100
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>

                  <FieldDescription>
                    Describe your product clearly
                  </FieldDescription>

                  {errors.description && (
                    <FieldError errors={[errors.description]} />
                  )}
                </Field>
              )}
            />

            {/* PRICE */}
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <Field data-invalid={!!errors.price}>
                  <FieldLabel>Price</FieldLabel>

                  <Input
                    type="number"
                    step="0.01"
                    placeholder="Enter price"
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(e.target.value)
                    }
                  />

                  {errors.price && (
                    <FieldError errors={[errors.price]} />
                  )}
                </Field>
              )}
            />

          </FieldGroup>

          {/* BUTTONS */}
          <div className="flex gap-2 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => reset()}
              disabled={isLoading}
            >
              Reset
            </Button>

            <Button
              type="submit"
              disabled={!isValid || isLoading}
            >
              {isLoading ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </CardContent>

      <CardFooter />
    </Card>
  );
}