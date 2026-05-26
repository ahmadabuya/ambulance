export default function Maps() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Lokasi Kami
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Kami siap melayani area Bekasi dan sekitarnya.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.451738828579!2d106.8838663!3d-6.2039865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f49718724acb%3A0xe7d6017f08e37200!2sRumah%20Sakit%20Umum%20Pusat%20Persahabatan!5e0!3m2!1sid!2sid!4v1779750669662!5m2!1sid!2sid"
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}