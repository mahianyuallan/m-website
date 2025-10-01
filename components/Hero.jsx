export default function Hero() {
  return (
    <section className="relative h-[70vh] md:h-[75vh] bg-gradient-to-r from-mizizi-500 to-mizizi-700 flex items-center">
      <div className="container mx-auto px-6 text-center md:text-left">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Mizizi
        </h1>
        <p className="mt-4 text-white max-w-xl mx-auto md:mx-0 text-lg">
          Reimagining Muratina — Kenya’s heritage honey wine, craft-forward
          and culture-proud.
        </p>
        <a
          href="/products"
          className="inline-block mt-6 px-6 py-3 bg-white text-mizizi-700 font-semibold rounded shadow hover:bg-gray-100 transition"
        >
          Explore Products
        </a>
      </div>
    </section>
  );
}
