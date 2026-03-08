
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative w-full h-[600px] md:h-[520px] lg:h-[600px] overflow-hidden">

      {/* Background Image */}
      <Image
        src="/Home/temple-banner.png"
        alt="Temple Banner"
        fill
        priority
        className="object-cover object-[75%_top] md:object-fill"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      {/* <div className="absolute inset-0 flex items-center"> */}
      {/* <div className="absolute bottom-10 flex items-start md:items-center pt-24 md:pt-0"> */}
      <div className="absolute bottom-10  md:inset-0 flex items-start md:items-center pt-24 md:pt-0">
        <div className="w-full max-w-7xl px-6 md:px-16 lg:px-20 text-white">

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Experience Divine Serenity <br />
            at Sri Vishnu Temple
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-xl mb-6">
            A spiritual sanctuary for peace, prayers, and community.
          </p>

          <Link
            href="/sevas"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md font-medium transition"
          >
            Book A Seva
          </Link>

        </div>
      </div>

    </section>
  );
};

export default Hero;