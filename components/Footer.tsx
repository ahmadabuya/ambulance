export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-300 py-12"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Ambulance24Jam
          </h3>

          <p className="leading-relaxed text-gray-400">
            Layanan ambulance profesional yang siap membantu Anda
            kapan saja.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold text-white mb-4">
            Kontak
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>WhatsApp: 0812-3456-7890</li>
            <li>Email: info@ambulance.com</li>
            <li>Bandung, Indonesia</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold text-white mb-4">
            Jam Operasional
          </h4>

          <p className="text-gray-400">
            24 Jam Nonstop
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
        © 2026 Ambulance24Jam. All rights reserved.
      </div>
    </footer>
  );
}