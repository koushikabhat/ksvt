
import Image from "next/image";
import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="w-full bg-[#f0dcbe] py-8">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-16 px-6 md:px-10 items-stretch">

        {/* LEFT IMAGE */}
        <div className="flex justify-start items-stretch">
          <Image
            src="/Home/about-temple.png"
            alt="Temple"
            width={600}
            height={250}
            className="w-full h-full rounded-4xl object-cover"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="px-6 justify-center flex flex-col items-stretch">

          <h1 className="  text-amber-600 font-semibold tracking-wide text-lg mb-2">
            OUR HERITAGE
          </h1>

          <h3 className="text-xl md:text-3xl font-bold text-gray-800 mb-4">
            About the Temple
          </h3>

          <p className="text-black-800 leading-relaxed mb-4 text-sm md:text-base">
          Nestled within the serene hills and lush forests of Uttara Kannada district in Karnataka lies the sacred pilgrimage site of Kodlamane Shree Vishnumurthy Temple, a spiritual sanctuary revered by devotees across generations. Known as one of the significant pilgrimage destinations among the Brahmand Darshan spiritual sites, this ancient temple is not only a place of worship but also a powerful center of devotion, faith, and divine energy. Surrounded by nature and steeped in centuries-old legends, the temple continues to inspire awe and spiritual reflection among pilgrims who visit from across India and beyond.
          </p>

          <p className="text-black-900 leading-relaxed mb-6 text-sm md:text-base">
          The temple is located in Kodlamane, Honnavar Taluka, amidst dense hill forests that enhance its mystical atmosphere. According to local folklore and historical belief, the temple was discovered centuries ago in the middle of a forest, hidden within nature’s embrace. Over time it became a sacred Tirtha Kshetra, where devotees gather to seek the blessings of Lord Vishnumurthy, a manifestation of Lord Mahavishnu, who is revered as the supreme protector and the divine source of liberation (moksha).
          </p>

        <button className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-md text-sm font-medium">
            <Link href="/about">
                Read More
            </Link>
        </button>

        </div>

      </div>

    </section>
  );
};

export default AboutSection;