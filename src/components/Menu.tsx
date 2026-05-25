"use client";

import { useLang } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

const items = [
  { key: "burger", icon: "🍔" },
  { key: "shawarma", icon: "🌯" },
  { key: "potato", icon: "🍟" },
  { key: "friedChicken", icon: "🍗" },
  { key: "sandwich", icon: "🥪" },
  { key: "drink", icon: "🥤" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Menu() {
  const { t, dir } = useLang();

  return (
    <section id="menu" className="bg-stone-50 py-24" dir={dir}>
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-14 text-center">
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
            {t("menu.title")}
          </h2>
          <p className="text-zinc-500">{t("menu.subtitle")}</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <motion.div
              key={item.key}
              variants={cardVariant}
              className="group cursor-default rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-orange-200"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-2xl transition-colors group-hover:bg-orange-100">
                {item.icon}
              </div>
              <h3 className="mb-1.5 text-lg font-semibold text-zinc-900">
                {t(`menu.${item.key}`)}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-500">
                {t(`menu.${item.key}.desc`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
