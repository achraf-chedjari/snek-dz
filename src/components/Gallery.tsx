"use client";

import { useLang } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

const photos = [
  { src: "/images/pexels-fatema.jpg", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/pexels-diamond.jpg", span: "" },
  { src: "/images/logo.svg", span: "" },
];

export default function Gallery() {
  const { t, dir } = useLang();

  return (
    <section id="gallery" className="bg-white py-24" dir={dir}>
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
            {t("gallery.title")}
          </h2>
          <p className="text-zinc-500">{t("gallery.subtitle")}</p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3"
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={`SNEK DZ ${i + 1}`}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
