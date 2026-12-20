
"use client"

import { Dot, ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { NewArrivals1, NewArrivals2 } from "@/data/products"
import Image from "next/image"
import Link from "next/link"

const text = "Discover Our New Arrivals"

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
        x: 40,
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

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 70,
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

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
}

export default function NewArrivals() {
    return (
        <main className="px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-26 bg-pink-50 mt-16 sm:mt-24 md:mt-35">

            {/* Section Heading */}
            <div className="flex flex-col lg:flex-row items-start lg:items-end mx-0 md:mx-4 justify-between gap-5 lg:gap-12">

                <div className="mb-2 sm:mb-5">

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

                        New Arrivals
                    </motion.h3>

                    <motion.h2
                        className="text-2xl sm:text-3xl md:text-5xl font-semibold text-left mt-4 sm:mt-6 leading-tight"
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

                </div>

                <motion.h3
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.2,
                        ease: "easeOut",
                    }}
                    className="mt-0 lg:mt-10 text-base sm:text-lg md:text-xl lg:text-2xl w-full lg:w-1/2 leading-relaxed text-gray-700"
                >
                    Discover beautifully crafted furniture that transforms everyday spaces into elegant, comfortable, and welcoming homes.
                </motion.h3>

            </div>

            {/* New Arrivals Cards */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">

                {/* Featured New Arrival */}
                <Link
                    href={`/products/${NewArrivals1[0].slug}`}
                    className="block min-w-0"
                >
                    <motion.div
                        className="group relative w-full h-[500px] sm:h-[650px] lg:h-[900px] overflow-hidden rounded-2xl sm:rounded-3xl"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        whileHover={{ y: -10 }}
                    >

                        <motion.div
                            className="absolute inset-0"
                            whileHover={{ scale: 1.05 }}
                            transition={{
                                duration: 0.6,
                                ease: "easeOut",
                            }}
                        >
                            <Image
                                src={NewArrivals1[0].image}
                                alt={NewArrivals1[0].name}
                                fill
                                sizes="(max-width: 767px) 100vw, 50vw"
                                className="object-cover"
                            />
                        </motion.div>

                        <div className="absolute inset-0 bg-black/30 pointer-events-none" />

                        {/* Featured Card Content */}
                        <div className="absolute z-10 bottom-6 sm:bottom-10 lg:bottom-16 left-4 sm:left-8 lg:left-12 right-4 sm:right-8 pointer-events-none">

                            <h3 className="relative w-fit max-w-full bg-white border border-gray-400 rounded-full shadow-2xl text-black text-xs sm:text-base md:text-xl font-medium py-2 pl-8 pr-4 sm:pl-10 sm:pr-6 md:px-10">
                                <Dot
                                    size={27}
                                    strokeWidth={1.5}
                                    className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 text-orange-600"
                                />

                                {NewArrivals1[0].sale}
                            </h3>

                            <h2 className="mt-4 sm:mt-7 text-2xl sm:text-4xl md:text-5xl text-white font-bold leading-tight">
                                {NewArrivals1[0].tagline}
                            </h2>

                            <h2 className="mt-3 sm:mt-7 text-base sm:text-2xl md:text-3xl text-white leading-snug">
                                {NewArrivals1[0].description}
                            </h2>

                            {/* Shop Now */}
                            <div className="flex items-center mt-5 sm:mt-8 lg:mt-13">

                                <span className="text-base sm:text-xl md:text-2xl font-bold px-7 sm:px-10 md:px-15 py-2 sm:py-3 border border-gray-500 bg-[#6F4E37] text-white rounded-full cursor-pointer transition-all hover:text-black hover:bg-white">
                                    Shop Now
                                </span>

                                <span className="w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center border border-gray-600 bg-white text-[#6F4E37] rounded-full transition-all hover:bg-black hover:text-white">
                                    <ArrowUpRight
                                        size={24}
                                        strokeWidth={1.8}
                                    />
                                </span>

                            </div>

                        </div>

                    </motion.div>
                </Link>

                {/* Other New Arrivals */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.1,
                    }}
                >

                    {NewArrivals2.map((index) => (
                        <Link
                            href={`/products/${index.slug}`}
                            key={index.id}
                            className="block min-w-0"
                        >
                            <motion.div
                                className="group relative w-full h-[300px] sm:h-[350px] lg:h-[410px] overflow-hidden rounded-2xl sm:rounded-3xl"
                                variants={cardVariants}
                                whileHover={{ y: -10 }}
                            >

                                <motion.div
                                    className="absolute inset-0"
                                    whileHover={{ scale: 1.06 }}
                                    transition={{
                                        duration: 0.6,
                                        ease: "easeOut",
                                    }}
                                >
                                    <Image
                                        src={index.image}
                                        alt={index.name}
                                        fill
                                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                                        className="object-cover"
                                    />
                                </motion.div>

                                <div className="absolute inset-0 bg-black/30 pointer-events-none" />

                                {/* Card Information */}
                                <div className="absolute z-10 bottom-6 sm:bottom-8 lg:bottom-10 left-4 sm:left-6 md:left-8 lg:left-10 right-4 pointer-events-none">

                                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-bold leading-tight">
                                        {index.name}
                                    </h2>

                                    <h2 className="mt-1 text-lg sm:text-xl md:text-2xl text-white font-semibold">
                                        {index.sale}
                                    </h2>

                                </div>

                            </motion.div>
                        </Link>
                    ))}

                </motion.div>

            </div>

        </main>
    )
}
