import Hero from "../components/Hero";
import Image from "next/image";

const products = [
  {
    slug: "muratina-og",
    name: "Muratina OG",
    description: "Classic muratina, honeyed and smooth.",
    image: "/images/.jpg",
  },
  {
    slug: "muratina-hibiscus",
    name: "Muratina Hibiscus",
    description: "Floral hibiscus infusion, vibrant pink.",
    image: "/images/.jpg",
  },
  {
    slug: "muratina-vanilla",
    name: "Muratina Vanilla",
    description: "Warm vanilla and honey finish.",
    image: "/images/.jpg",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <Hero />

      {/* Our Story */}
      <section className="bg-[#fff8f5] py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700 leading-relaxed">
          Mizizi reimagines Muratina — Kenya’s traditional honey wine —
          blending heritage with modern craft. Rooted in culture, designed for
          today’s bold generation. Our cocktails are vibrant, authentic, and
          unapologetically Kenyan.
        </p>
      </section>

      {/* Products Preview */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Our Cocktails</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {products.map((p) => (
            <div
              key={p.slug}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative h-64 w-full">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-gray-600 mt-2">{p.description}</p>
                <a
                  href={`/products/${p.slug}`}
                  className="inline-block mt-4 text-mizizi-600 font-medium hover:underline"
                >
                  Learn more →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
