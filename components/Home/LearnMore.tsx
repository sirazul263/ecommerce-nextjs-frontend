import { MdArrowRightAlt } from "react-icons/md";
import { motion } from "framer-motion";
const LearnMore = () => {
  return (
    <section className="my-5 md:my-20">
      <div className="container rounded">
        <div className="float-none relative">
          <img src="assets/img/banner/banner-4.png" alt="" />
          <div className="absolute top-1/3 z-[2] -translate-y-1/2 p-[20px] px-[30px] md:block hidden">
            <h4 className="mb-6 md:mt-40 text-xl font-bold text-primary">
              Repair Services
            </h4>
            <h1 className="font-semibold  text-4xl mb-10">
              We're an Apple <br />
              Authorised Service Provider
            </h1>
            <motion.button
              type="button"
              className="btn mb-10 bg-primary px-5 py-[10px] rounded flex items-center font-semibold text-white text-xs"
              initial="initial"
              whileHover="hover"
            >
              Learn More{" "}
              <motion.span
                className="ms-3"
                variants={{
                  initial: { x: 0 },
                  hover: { x: 5 },
                }}
              >
                <MdArrowRightAlt size={22} />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnMore;
