import { Suspense, lazy } from "react";
import "./styles/About.css";

const AboutScene = lazy(() => import("./AboutScene"));

const About = () => {
  return (
    <div className="about-section" id="about">
      <Suspense fallback={null}>
        <AboutScene />
      </Suspense>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Computer Science Engineering student at UPES graduating in 2027 with
          hands-on experience in machine learning, full-stack development, REST
          APIs, mobile application development, and data-driven systems.
          Proficient in Python, Java, TypeScript, ASP.NET Core, React Native,
          SQL, and Git, with a growing focus on AI-native and modern software
          engineering.
        </p>
      </div>


    </div>
  );
};

export default About;
