export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-12">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Mizizi. All rights reserved.
        </p>
        <p className="mt-2 text-xs">
          Drink responsibly. 18+ only.
        </p>
      </div>
    </footer>
  );
}
