import { lazy, Suspense } from "react";
import "./styles/Landing.css";

const LandingScene = lazy(() => import("./LandingScene"));

const Landing = () => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              KIRIT
              <br />
              <span>SOMANI</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Software &amp; AI</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Developer</div>
              <div className="landing-h2-2">ML Engineer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">ML Engineer</div>
            </h2>
          </div>
        </div>
        <Suspense>
          <LandingScene />
        </Suspense>
      </div>
    </>
  );
};

export default Landing;
