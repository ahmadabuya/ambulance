"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-red-600 min-h-screen flex items-center text-white pt-24 overflow-hidden">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-widest mb-4 text-red-100">
            Siap 24 Jam
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Layanan Ambulance Cepat & Profesional
          </h1>

          <p className="mt-6 text-lg text-red-100 leading-relaxed">
            Kami siap membantu evakuasi pasien, antar rumah sakit,
            standby event dan layanan ambulance 24 jam.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/628123456789"
              className="bg-white text-red-600 px-7 py-3 rounded-xl font-semibold"
            >
              WhatsApp Sekarang
            </a>

            <a
              href="#services"
              className="border border-white px-7 py-3 rounded-xl"
            >
              Lihat Layanan
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/ambulance.webp"
            alt="ambulance"
            width={700}
            height={500}
            priority
            className="rounded-3xl shadow-2xl object-cover"
            />
        </motion.div>
      </div>
    </section>
  );
}