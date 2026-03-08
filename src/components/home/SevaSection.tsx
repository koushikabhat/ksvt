
import Image from "next/image";
import SevaCard from "../custom component/SevaCard";

const sevas = [
  {
    title: "Pavamana Abhisheka",
    icon: "/Home/sevasection/kumbha.png",
    timing: "11:00 AM",
  },
  {
    title: "Kumkumarchane",
    icon: "/Home/sevasection/lamp.png",
    timing: "10:00 AM",
  },
  {
    title: "Vayustuthi Abhisheka",
    icon: "/Home/sevasection/kumbha.png",
    timing: "12:30 PM",
  },
  {
    title: "Annadhana",
    icon: "/Home/sevasection/pavaman.png",
    timing: "01:00 PM",
  },
  {
    title: "Pavamana Abhisheka",
    icon: "/Home/sevasection/kumbha.png",
    timing: "11:00 AM",
  },
  {
    title: "Kumkumarchane",
    icon: "/Home/sevasection/lamp.png",
    timing: "10:00 AM",
  },
  {
    title: "Vayustuthi Abhisheka",
    icon: "/Home/sevasection/kumbha.png",
    timing: "12:30 PM",
  },
  {
    title: "Annadhana",
    icon: "/Home/sevasection/pavaman.png",
    timing: "01:00 PM",
  },
  {
    title: "See More Sevas",
    // icon: "/Home/sevasection/pavaman.png",
    // timing: "01:00 PM",
  },
];

const SevaSection = () => {
  return (
    <section className="relative bg-[#fbf6eb] py-10 overflow-hidden">

      {/* Decorative Images */}
      {/* <Image
        src="/Home/sevasection/seva1.png"
        width={200}
        height={200}
        alt="Seva Illustration"
        className="absolute bottom-0 left-0 hidden md:block"
      />

      <Image
        src="/Home/sevasection/seva2.png"
        width={200}
        height={200}
        alt="Seva Illustration"
        className="absolute top-0 right-0 hidden md:block"
      /> */}
      <Image
        src="/Home/sevasection/seva1.png"
        width={200}
        height={200}
        alt="Seva Illustration"
        className="absolute bottom-0 left-0 
        w-[70px] sm:w-[100px] md:w-[150px] lg:w-[150px]
        opacity-100"
        />

        <Image
            src="/Home/sevasection/seva2.png"
            width={200}
            height={200}
            alt="Seva Illustration"
            className="absolute top-0 right-0 
            w-[100px] sm:w-[100px] md:w-[150px] lg:w-[200px]
            opacity-100"
        />

      {/* <div className="max-w-7xl mx-auto px-6"> */}
      <div className="w-full mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">

          <h1 className="text-sm font-extrabold text-amber-600  tracking-widest uppercase">
            Sevas
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Sacred Offerings & Rituals
          </h2>

        </div>

        {/* Seva Cards */}
        {/* <div className="flex md:grid md:grid-cols-4 gap-6 overflow-x-auto md:overflow-visible pb-4"> */}
        <div className="grid grid-flow-col auto-cols-[75%] sm:auto-cols-[45%] md:auto-cols-[30%] lg:auto-cols-[23%] xl:auto-cols-[18%] gap-6 overflow-x-auto pb-6 scroll-smooth snap-x snap-mandatory">

        {sevas.map((seva, index) => (
            <SevaCard
            key={index}
            title={seva.title}
            icon={seva.icon}
            timing={seva.timing}
            />
        ))}

        </div>

      </div>

    </section>
  );
};

export default SevaSection;