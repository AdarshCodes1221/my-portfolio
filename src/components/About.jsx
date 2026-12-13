import { motion } from "framer-motion";
import React from "react";
import { Tilt } from "react-tilt";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="xs:w-[255px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-[#111522] rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        <img
          src={icon}
          alt={title}
          className="w-16 h-16 object-contain"
        />

        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I'm Adarsh Jha, a Computer Science undergraduate at Symbiosis Institute
        of Technology, Pune, pursuing a B.Tech in Computer Science and
        Engineering (expected July 2027). I'm interested in software
        engineering, AI/ML, cloud computing and DevOps. My work includes{" "}
        <strong className="text-white">ParallelAI</strong>, a multimodal AI
        platform, <strong className="text-white">GitHub Repo Inspector</strong>
        , a developer tool for repository analysis, and an AI/ML-based financial
        fraud detection system. I enjoy building practical solutions and
        exploring new technologies.
      </motion.p>
    </>
  );
};

export default SectionWrapper(About, "about");
