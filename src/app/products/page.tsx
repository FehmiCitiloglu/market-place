"use client";

import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const ProductsPage = () => {
  const router = useRouter();
  const supabase = createClient();

  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
      console.error("Error fetching products:", error);
    } else {
      setProducts(data);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    const { error } = await supabase.from("products").insert([
      {
        name: "New Product",
        description: "This is a new product",
        price: 100,
        image: "https://placehold.co/600x400",
      },
    ]);

    if (error) {
      console.error("Error adding product:", error);
    } else {
      fetchProducts();
    }
  };

  const deleteProduct = async (id: string) => {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      console.error("Error deleting product:", error);
    } else {
      fetchProducts();
    }
  };

  const goProductDetailPage = (id: string) => {
    // Redirect to product detail page
    // For now, just log the id

    router.push(`/products/${id}`);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <p className="text-gray-700 mb-2">{product.description}</p>
            <p className="text-gray-900 font-bold mb-4">${product.price}</p>
            <Image
              alt={product.name}
              src={product.image!}
              width={600}
              height={400}
              className="mb-4 rounded"
            />
            <div className="flex justify-between">
              <button
                onClick={goProductDetailPage.bind(null, product.id)}
                className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded w-half"
              >
                Detail
              </button>

              <button
                onClick={deleteProduct.bind(null, product.id)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded w-half"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={addProduct}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-6"
      >
        Add Product
      </button>
    </div>
  );
};

export default ProductsPage;
