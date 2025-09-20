import Header from "@/app/components/Header";

export default function HomePage() {
  return (
    <main>
      <Header />
      <section className="flex flex-col items-center justify-center text-center py-16 px-4">
        <h2 className="text-4xl font-bold mb-4">Welcome to Online Shoes Store</h2>
        <p className="text-lg mb-6 max-w-2xl">
          Discover the latest collection of stylish, comfortable, and affordable shoes.
        </p>
        <img
          src="/sh.jpg"
          alt="Shoes"
          className="rounded-2xl shadow-lg w-full max-w-lg mb-6"
        />
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Shop Now
        </button>
      </section>
    </main>
  );
}
