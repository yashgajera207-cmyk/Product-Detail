"use client";

import { useEffect, useState } from "react";

import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import LoadingSkeleton from "@/components/LoadingSkeleton";

import { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<
    Product[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [error, setError] = useState("");

  // =========================
  // FETCH PRODUCTS
  // =========================

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        // Fetch from your API route
        const res = await fetch(
          "/api/products"
        );

        if (!res.ok) {
          throw new Error(
            "Failed to fetch products"
          );
        }

        const data = await res.json();

        // IMPORTANT
        setProducts(data.products);

      } catch (error) {
        console.log(error);

        setError(
          "Unable to load products"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // =========================
  // SEARCH FILTER
  // =========================

  const filteredProducts =
    products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

          <div>
            <h1 className="text-5xl font-extrabold text-black">
              Products
            </h1>

            <p className="text-gray-600 mt-3 text-lg">
              Explore premium products
            </p>
          </div>

          <button
            onClick={() =>
              window.location.reload()
            }
            className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition duration-300 shadow-lg"
          >
            Refresh Products
          </button>

        </div>

        {/* SEARCH */}

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* ERROR */}

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-600 p-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        {/* PRODUCTS */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {loading ? (
            Array.from({
              length: 8,
            }).map((_, index) => (
              <LoadingSkeleton
                key={index}
              />
            ))
          ) : filteredProducts.length >
            0 ? (
            filteredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              )
            )
          ) : (
            <div className="col-span-full text-center py-20">

              <h2 className="text-3xl font-bold text-gray-700">
                No Products Found
              </h2>

              <p className="text-gray-500 mt-3">
                Try searching another product
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}