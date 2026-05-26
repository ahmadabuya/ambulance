"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Testimonial = {
  name: string;
  text: string;
};

const testimonials: Testimonial[] = [
  { name: "Budi", text: "Layanan cepat dan profesional." },
  { name: "Siti", text: "Pengemudi sangat membantu dan ramah." },
  { name: "Agus", text: "Sangat direkomendasikan untuk keadaan darurat." },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Testimoni Customer
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Kepuasan pelanggan adalah prioritas utama kami.
          </p>
        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{
            delay: 3000,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          modules={[Autoplay, Pagination]}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-gray-100 p-8 rounded-3xl shadow-md h-full">
                <div className="text-yellow-500 text-2xl mb-4">⭐⭐⭐⭐⭐</div>

                <p className="text-gray-600 leading-relaxed italic min-h-[120px]">
                  “{item.text}”
                </p>

                <div className="mt-6">
                  <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}