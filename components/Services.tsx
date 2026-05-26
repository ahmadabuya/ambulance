const services = [
  "Antar Pasien",
  "Evakuasi Darurat",
  "Standby Event",
  "Mini ICU",
  "Ambulance Jenazah",
  "Layanan Antar Kota",
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Layanan Kami
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Kami menyediakan berbagai layanan ambulance profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-3xl p-8 hover:border-red-500 hover:shadow-xl transition"
            >
              <div className="text-5xl mb-6">🚑</div>

              <h3 className="text-2xl font-semibold mb-4">
                {service}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Pelayanan cepat, aman dan profesional untuk kebutuhan Anda.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}