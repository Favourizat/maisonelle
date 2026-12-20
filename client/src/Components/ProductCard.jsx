
"use client"

import Image from "next/image"
import { Star, Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useWishlist } from "@/context/WishlistContext"
import { useCart } from "@/context/CartContext"
import { useState } from "react"

const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(price)
}

export default function ProductCard({ product }) {
    const { addToCart } = useCart()
    const [added, setAdded] = useState(false)

    const { toggleWishlist, isInWishlist } = useWishlist()

    const saved = isInWishlist(product.id)

    const originalPrice = Number(product.price)
    const discount = Number(product.discount || 0)

    const hasDiscount =
        Number.isFinite(originalPrice) &&
        Number.isFinite(discount) &&
        discount > 0 &&
        discount < 100

    const discountedPrice = hasDiscount
        ? originalPrice - (originalPrice * discount / 100)
        : originalPrice

    function handleAddToCart() {
        addToCart(product)

        setAdded(true)

        setTimeout(() => {
            setAdded(false)
        }, 2000)
    }

    return (
        <div className="w-full min-w-0">

            {/* Product Image */}
            <div className="group relative w-full aspect-[4/5] cursor-pointer">

                <Link
                    href={`/products/${product.slug}`}
                    className="absolute inset-0"
                >
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
                        className="object-cover border border-gray-400 rounded-2xl sm:rounded-3xl"
                    />
                </Link>

                {/* Discount Badge */}
                {hasDiscount && (
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 bg-[#6F4E37] text-white text-[10px] sm:text-sm font-semibold px-2 sm:px-3 py-1.5 sm:py-2 rounded-full shadow-md">
                        -{discount}% OFF
                    </div>
                )}

                {/* Wishlist and Cart Buttons */}
                <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 translate-y-6 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center text-white gap-3 sm:gap-6 pointer-events-none group-hover:pointer-events-auto">

                    <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label="Add to wishlist"
                        className="cursor-pointer"
                    >
                        <Heart
                            size={55}
                            strokeWidth={1.8}
                            fill={saved ? "#6F4E37" : "none"}
                            className="border border-gray-200 bg-white py-3 rounded-full text-black hover:bg-black hover:text-white"
                        />
                    </button>

                    <button
                        type="button"
                        onClick={handleAddToCart}
                        aria-label="Add to cart"
                        className={`w-[55px] h-[55px] flex items-center justify-center border rounded-full transition-all duration-300 cursor-pointer
                            ${added
                                ? "bg-[#6F4E37] border-[#6F4E37]"
                                : "bg-white border-gray-200 hover:bg-gray-400"
                            }`}
                    >
                        <ShoppingCart
                            size={25}
                            strokeWidth={1.8}
                            color={added ? "#FFFFFF" : "#000000"}
                            className={!added ? "group-hover:text-white" : ""}
                        />
                    </button>

                </div>
            </div>

            {/* Product Information */}
            <Link
                href={`/products/${product.slug}`}
                className="block mt-3 sm:mt-7 min-w-0"
            >

                {/* Product Name */}
                <h2 className="text-sm sm:text-xl md:text-2xl font-bold leading-snug break-words">
                    {product.name}
                </h2>

                {/* Product Rating */}
                <div className="mt-2 sm:mt-3 mb-3 sm:mb-4 flex items-center gap-1 text-gray-400">

                    <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                size={16}
                                className="sm:w-[25px] sm:h-[25px] shrink-0"
                                fill={star <= 4 ? "#6F4E37" : "none"}
                                stroke="#6F4E37"
                            />
                        ))}
                    </div>

                    <p className="text-xs sm:text-xl text-black">
                        ({product.Qty})
                    </p>

                </div>

                {/* Product Price */}
                <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1">

                    {hasDiscount ? (
                        <>
                            <span className="text-sm sm:text-xl font-bold text-[#6F4E37]">
                                {formatPrice(discountedPrice)}
                            </span>

                            <span className="text-xs sm:text-base text-gray-400 line-through">
                                {formatPrice(originalPrice)}
                            </span>
                        </>
                    ) : (
                        <span className="text-sm sm:text-xl font-bold">
                            {formatPrice(originalPrice)}
                        </span>
                    )}

                </div>

            </Link>

        </div>
    )
}
