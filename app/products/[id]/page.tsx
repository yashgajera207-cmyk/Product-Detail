import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

// =========================
// FETCH SINGLE PRODUCT
// =========================

async function getProduct(id: string) {
  try {
    const res = await fetch(
      `https://fakestoreapi.com/products/${id}`,
      {
        cache: "no-store",
      }
    );

    // Handle API error
    if (!res.ok) {
      return null;
    }

    // Safely parse JSON
    const text = await res.text();

    if (!text) {
      return null;
    }

    return JSON.parse(text);

  } catch (error) {
    console.log(error);
    return null;
  }
}

// =========================
// PAGE
// =========================

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  // IMPORTANT FOR NEXT 16
  const { id } = await params;

  const product = await getProduct(id);

  // =========================
  // PRODUCT NOT FOUND
  // =========================

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">

        <h1 className="text-5xl font-bold text-red-500">
          Product Not Found
        </h1>

        <Link
          href="/products"
          className="mt-5 bg-black text-white px-6 py-3 rounded-xl"
        >
          Back to Products
        </Link>

      </div>
    );
  }

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-10 px-5">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* IMAGE */}

        <div className="bg-gray-100 p-10 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[500px] object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* DETAILS */}

        <div className="p-10 flex flex-col justify-center">

          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full w-fit">
            {product.category}
          </span>

          <h1 className="text-5xl font-bold mt-5 leading-tight">
            {product.title}
          </h1>

          <p className="text-4xl text-green-600 font-bold mt-5">
            ${product.price}
          </p>

          <p className="text-gray-600 mt-6 leading-8 text-lg">
            {product.description}
          </p>

          {/* BUTTONS */}

          <div className="flex gap-4 mt-10">

            <button className="bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-800 transition duration-300">
              Buy Now
            </button>

            <Link
              href="/products"
              className="border border-black px-8 py-4 rounded-2xl hover:bg-black hover:text-white transition duration-300"
            >
              Back
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}