import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(
      "https://fakestoreapi.com/products",
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch products",
        },
        {
          status: 500,
        }
      );
    }

    const products = await res.json();

    return NextResponse.json({
      success: true,
      total: products.length,
      products,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
        error,
      },
      {
        status: 500,
      }
    );
  }
}