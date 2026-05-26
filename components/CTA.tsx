export default function CTA() {
  return (
    <section className="py-24 bg-red-600 text-white text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-bold leading-tight">
          Butuh Ambulance Sekarang?
        </h2>

        <p className="mt-6 text-xl text-red-100">
          Tim kami siap membantu Anda selama 24 jam penuh.
        </p>

        <a
          href="https://wa.me/6281979138135"
          className="inline-block mt-10 bg-white text-red-600 px-8 py-4 rounded-2xl font-semibold text-lg"
        >
          Hubungi WhatsApp
        </a>
      </div>
    </section>
  );
}