"use client";

import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const supabase = createClient();

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id);

    if (error) {
      console.error("Error fetching product:", error);
    } else {
      console.log(data);
      setProduct(data?.[0] ?? null);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div>
      <h1>Product Detail Page</h1>
      <p>Product ID: {id}</p>
      {product && (
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>${product.price}</p>
          <Image
            src={product.image!}
            alt={product.name}
            width={600}
            height={400}
          />
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
