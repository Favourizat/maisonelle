
"use client"

import { Dot } from "lucide-react"
import { Trends } from "@/data/products"
import { motion } from "motion/react"
import Image from "next/image"

const text = "Trending Space Inspirations"

const headingVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.02,
        },
    },
}

const letterVariants = {
    hidden: {
        opacity: 0,
        x: 80,
        scale: 0.7,
    },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
}

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
}

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 90,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: "easeOut",
        },
    },
}

export default function Trending() {
    return (
        <main className="px-4 sm:px-6 md:px-8 mt-12 sm:mt-16 md:mt-20">

            {/* Section Label */}
            <div className="flex items-center justify-center mb-6 sm:mb-8">

                <motion.h3
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.6,
                        ease: "easeOut",
                    }}
                    className="relative w-fit bg-white border border-gray-400 rounded-full shadow-2xl text-black text-sm sm:text-lg md:text-2xl font-medium py-2 pl-9 pr-5 sm:pl-11 sm:pr-7 md:px-10"
                >
                    <Dot
                        size={30}
                        strokeWidth={1.5}
                        className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 text-orange-600"
                    />

                    Trending Now
                </motion.h3>

            </div>

            {/* Main Heading */}
            <motion.h2
                className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center mt-5 sm:mt-6 leading-tight"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={headingVariants}
            >
                {text.split("").map((letter, index) => (
                    <motion.span
                        key={index}
                        variants={letterVariants}
                        className="inline-block"
                    >
                        {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                ))}
            </motion.h2>

            {/* Trending Cards */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{
                    once: true,
                    amount: 0.1,
                }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 my-6 sm:my-8"
            >

                {Trends.map((trend) => (

                    <motion.div
                        key={trend.id}
                        variants={cardVariants}
                        whileHover={{ y: -10 }}
                        className="border border-gray-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 bg-gray-50"
                    >

                        {/* Trend Image */}
                        <div className="relative h-[190px] sm:h-[210px] md:h-[230px] lg:h-[250px] w-full overflow-hidden rounded-lg sm:rounded-xl">

                            <motion.div
                                className="relative w-full h-full"
                                whileHover={{ scale: 1.05 }}
                                transition={{
                                    duration: 0.5,
                                    ease: "easeOut",
                                }}
                            >
                                <Image
                                    src={trend.image}
                                    alt={trend.category}
                                    fill
                                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            </motion.div>

                        </div>

                        {/* Trend Information */}
                        <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">

                            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight">
                                {trend.category}
                            </h3>

                            <h3 className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-snug">
                                {trend.description}
                            </h3>

                        </div>

                    </motion.div>

                ))}

            </motion.div>

        </main>
    )
}
