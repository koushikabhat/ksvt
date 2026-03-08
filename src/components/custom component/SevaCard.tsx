import Image from "next/image";

interface SevaCardProps {
    title?: string;
    icon?: string;
    timing?: string;
}

const SevaCard = ({ title, icon, timing } : SevaCardProps) => {
  return (
    // <div className="min-w-[220px] flex-shrink-0 bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
    <div className="snap-start flex-shrink-0 bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">

      {/* Icon */}
      <div className="flex justify-center mb-4">
        {icon && title &&(
            <Image
            src={icon}
            width={80}
            height={80}
            alt={title}
            />
        )}
       
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-800 mb-2">
        {title}
      </h3>

      {/* Timing */}
      <p className="text-sm text-gray-500 mb-4">
        Timing: {timing}
      </p>

      {/* Button */}
      <button className="bg-amber-500 hover:bg-amber-600 text-white text-sm px-4 py-2 rounded-md transition">
        Book Now
      </button>

    </div>
  );
};

export default SevaCard;