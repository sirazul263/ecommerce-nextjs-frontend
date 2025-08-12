import { motion } from "framer-motion";
import { TbShoppingBagPlus } from "react-icons/tb";
import { FaRegHeart } from "react-icons/fa";
import { PiShuffleFill } from "react-icons/pi";
import { MdOutlineRemoveRedEye } from "react-icons/md";
interface IconWithToolTipProps {
  name: string;
  message: string;
}
const IconWithToolTip = ({ name, message }: IconWithToolTipProps) => {
  const icon =
    name === "cart" ? (
      <TbShoppingBagPlus size={22} />
    ) : name == "wishlist" ? (
      <FaRegHeart size={16} />
    ) : name === "compare" ? (
      <PiShuffleFill size={16} />
    ) : (
      <MdOutlineRemoveRedEye size={16} />
    );

  return (
    <motion.div className="flex relative" whileHover="hover" initial="initial">
      {/* Button */}
      <motion.button
        aria-label={message}
        variants={{
          initial: { y: 0 },
          hover: { y: -4, transition: { duration: 0.2 } },
        }}
        className="btn bg-[#e8f6ea] w-[40px] h-[40px] rounded-full border border-[#cce7d0]
                   flex items-center justify-center text-primary text-sm z-[1]
                   hover:bg-primary hover:text-white transition-all duration-200 ease-out"
      >
        {icon}
      </motion.button>

      {/* Tooltip */}
      <motion.span
        variants={{
          initial: { opacity: 0, y: 10 },
          hover: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-[90px] text-center absolute left-1/2 -translate-x-1/2 -top-10
                   py-[7px] text-[11px] text-white bg-[#f15412] rounded
                   after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2
                   after:border-5 after:border-transparent after:border-t-[#f15412] pointer-events-none"
      >
        {message}
      </motion.span>
    </motion.div>
  );
};
export default IconWithToolTip;
