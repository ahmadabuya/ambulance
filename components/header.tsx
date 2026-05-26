export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-red-600">
          Ambulance24Jam
        </h1>

        <nav className="hidden md:flex gap-8 font-medium text-gray-700">
          <a href="#about" className="hover:text-red-600">
            Tentang
          </a>

          <a href="#services" className="hover:text-red-600">
            Layanan
          </a>

          <a href="#contact" className="hover:text-red-600">
            Kontak
          </a>
        </nav>

        <a
          href="https://wa.me/6281979138135"
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
        >
          Hubungi
        </a>
      </div>
    </header>
  );
}