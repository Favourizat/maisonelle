
import { Dot } from "lucide-react";
import Image from "next/image";

export default function VideoAd() {
    return (
        <section className="px-4 md:px-8 py-10">
            <div className="relative w-full h-[400px] sm:h-[500px] md:h-[650px] lg:h-[750px] overflow-hidden rounded-sm">

                <Image
                    src="/flashsale4.2.jpg"
                    alt="Premium furniture collection designed for modern living"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) calc(100vw - 32px), calc(100vw - 64px)"
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-black/40 z-[1]" />

                <div className="absolute inset-0 z-10 flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-12">

                    <h3 className="flex items-center justify-center relative w-fit border border-gray-400 rounded-full shadow-2xl text-white text-base md:text-2xl font-medium py-2 px-8 md:px-10">
                        <Dot
                            size={35}
                            strokeWidth={1.5}
                            className="absolute left-1 text-orange-600"
                        />
                        Furniture Set Ad
                    </h3>

                    <h2 className="mt-6 md:mt-10 text-2xl sm:text-4xl md:text-6xl font-semibold text-white leading-tight">
                        Premium Products Designed For
                        <br className="hidden sm:block" />
                        Modern Living
                    </h2>

                </div>
            </div>
        </section>
    );
}
