"use client";

import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Carousel from "@/components/Carousel";

export default function Home() {
  const t = useTranslations();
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

  const goProductDetail = (id: string) => {
    router.push(`/products/${id}`);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>
      <Carousel products={products} />
      <h4 className="text-2xl font-bold mb-4">Products</h4>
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
            <div>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
                onClick={() => goProductDetail(product.id)}
              >
                {t("detail")}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
