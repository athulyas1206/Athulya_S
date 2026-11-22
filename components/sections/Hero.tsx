"use client";

import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TapedPhoto from "@/components/ui/TapedPhoto";
import { site } from "@/data/site";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100vh-4rem)] items-center py-16">
      <Container className="grid items-center gap-14 md:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={item} className="font-hand text-2xl text-terracotta">
            hello, and welcome to my corner of the internet
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 font-serif text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl"
          >
            {site.hero.greeting}
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-ink-soft">
            {site.hero.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button href="/#projects">Explore my work</Button>
            <Button href="/#education" variant="outline">
              My journey
            </Button>
            <Button href="/#contact" variant="text">
              Contact me →
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <TapedPhoto
            src={site.photo.src}
            alt={site.photo.alt}
            caption={site.photo.caption}
          />
        </motion.div>
      </Container>
    </section>
  );
}