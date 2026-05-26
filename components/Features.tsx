"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Respon Cepat",
    desc: "Siap membantu kapan saja dengan respon cepat.",
  },
  {
    title: "Tim Profesional",
    desc: "Didukung tenaga medis profesional dan berpengalaman.",
  },
  {
    title: "Armada Lengkap",
    desc: "Tersedia ambulance standar hingga mini ICU.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900">
          Kenapa Memilih Kami?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
            >
              <div className="w-16 h-16 rounded-full bg-red-100 mx-auto mb-6 flex items-center justify-center text-red-600 text-2xl font-bold">
                {index + 1}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}