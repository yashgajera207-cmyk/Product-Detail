import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-200 overflow-hidden">
      {/* ================= HEADER ================= */}

      <header className="w-full border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center text-2xl font-bold shadow-lg">
              P
            </div>

            <div>
              <h1 className="text-2xl font-bold">ProductStore</h1>

              <p className="text-sm text-gray-500">
                Modern Shopping Experience
              </p>
            </div>
          </div>

          {/* NAVIGATION */}

          <nav className="hidden md:flex items-center gap-8 text-lg font-medium">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>

            <Link href="/products" className="hover:text-blue-600 transition">
              Products
            </Link>

            <a href="#features" className="hover:text-blue-600 transition">
              Features
            </a>

            <button className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition shadow-lg">
              Login
            </button>
          </nav>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}

      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT CONTENT */}

        <div>
          <span className="bg-blue-100 text-blue-600 px-5 py-2 rounded-full text-sm font-semibold shadow-sm">
            Next.js • TypeScript • Tailwind CSS
          </span>

          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight mt-8 text-gray-900">
            Discover Premium
            <span className="text-blue-600"> Products</span>
            <br />
            With Modern UI
          </h1>

          <p className="text-gray-600 text-xl leading-9 mt-8 max-w-2xl">
            Explore thousands of trending products with lightning-fast
            performance, dynamic routing, API fetching, and an interactive
            shopping experience built using modern Next.js.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5 mt-10">
            <Link
              href="/products"
              className="bg-black text-white px-10 py-5 rounded-2xl hover:bg-gray-800 transition duration-300 shadow-xl hover:scale-105"
            >
              Explore Products
            </Link>

            <button className="border-2 border-black px-10 py-5 rounded-2xl hover:bg-black hover:text-white transition duration-300">
              Watch Demo
            </button>
          </div>

          {/* STATS */}

          <div className="grid grid-cols-3 gap-8 mt-16">
            <div>
              <h2 className="text-5xl font-bold text-black">10K+</h2>

              <p className="text-gray-500 mt-3">Products</p>
            </div>

            <div>
              <h2 className="text-5xl font-bold text-black">5K+</h2>

              <p className="text-gray-500 mt-3">Customers</p>
            </div>

            <div>
              <h2 className="text-5xl font-bold text-black">99%</h2>

              <p className="text-gray-500 mt-3">Satisfaction</p>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}

        <div className="relative">
          {/* BACKGROUND EFFECT */}

          <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-30"></div>

          <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30"></div>

          {/* PRODUCT CARD */}

          <div className="relative bg-white rounded-[40px] shadow-2xl overflow-hidden hover:scale-[1.02] transition duration-500">
            <div className="bg-gray-100 p-10">
              <img
                src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSpinwGzAcGTV81Q2AvD-VrvRyhxl1Ahie6SBri830y5NvmUwYwwxOHW2sEju7mJLhos6Hn6_sCAtMq6c0PeBeXDa9y3pV-I3J27CyvLw0fqomf5mFO8ZDjxqt3eRJTitB1g6DRTw&usqp=CAc"
                alt="Product"
                className="w-full h-[500px] object-contain"
                loading="eager"
              />
            </div>

            <div className="p-8">
              <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                Trending Product
              </span>

              <h2 className="text-3xl font-bold mt-5">Premium Backpack</h2>

              <p className="text-gray-600 mt-4 leading-8">
                Stylish and durable backpack designed for professionals and
                travelers with premium quality materials.
              </p>

              <div className="flex items-center justify-between mt-8">
                <h3 className="text-4xl font-bold text-green-600">$109</h3>

                <button className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">Why Choose Us</h2>

          <p className="text-gray-600 text-xl mt-5">
            Modern technologies with premium experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* FEATURE 1 */}

          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
            <div className="text-6xl">⚡</div>

            <h3 className="text-3xl font-bold mt-6">Fast Performance</h3>

            <p className="text-gray-600 mt-5 leading-8">
              Built with Next.js App Router for extremely fast rendering and
              optimized loading speed.
            </p>
          </div>

          {/* FEATURE 2 */}

          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
            <div className="text-6xl">🎨</div>

            <h3 className="text-3xl font-bold mt-6">Modern UI Design</h3>

            <p className="text-gray-600 mt-5 leading-8">
              Interactive user interface with responsive layouts, animations,
              and professional styling.
            </p>
          </div>

          {/* FEATURE 3 */}

          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
            <div className="text-6xl">🚀</div>

            <h3 className="text-3xl font-bold mt-6">API Integration</h3>

            <p className="text-gray-600 mt-5 leading-8">
              Real-time API data fetching with dynamic routing and scalable
              architecture.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-black rounded-[40px] text-white p-16 text-center shadow-2xl">
          <h2 className="text-5xl font-bold leading-tight">
            Ready to Explore
            <br />
            Amazing Products?
          </h2>

          <p className="text-gray-300 text-xl mt-6 max-w-3xl mx-auto leading-9">
            Start browsing premium collections and enjoy the modern shopping
            experience powered by Next.js.
          </p>

          <Link
            href="/products"
            className="inline-block mt-10 bg-white text-black px-10 py-5 rounded-2xl font-semibold hover:bg-gray-200 transition duration-300"
          >
            Start Shopping
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-gray-500">
            © 2026 ProductStore. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-gray-600">
            <a href="#" className="hover:text-black transition">
              Privacy
            </a>

            <a href="#" className="hover:text-black transition">
              Terms
            </a>

            <a href="#" className="hover:text-black transition">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
