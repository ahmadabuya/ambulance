export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop"
            alt="about"
            className="rounded-3xl"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold text-gray-900">
            Tentang Kami
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed text-lg">
            Kami menyediakan layanan ambulance profesional dengan tenaga
            medis berpengalaman dan armada lengkap untuk membantu
            kebutuhan darurat Anda.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-red-50 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-red-600">24/7</h3>
              <p className="text-gray-600 mt-2">Pelayanan Nonstop</p>
            </div>

            <div className="bg-red-50 p-6 rounded-2xl">
              <h3 className="text-3xl font-bold text-red-600">100+</h3>
              <p className="text-gray-600 mt-2">Pasien Terbantu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}