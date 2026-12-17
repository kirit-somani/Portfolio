import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Healthcare Data Analysis System",
    category: "Machine Learning / Analytics",
    tools: "Python, Random Forest, ML, Web App",
    image: "images/healthcare.png",
    link: "https://github.com/kirit-somani/Healthcare-Data-Analysis-System",
  },
  {
    title: "Real Estate Price Prediction System",
    category: "Predictive Modeling",
    tools: "Ridge Regression, Flask, HTML/CSS",
    image: "images/realestate.png",
    link: "https://github.com/kirit-somani/Real-Estate-Price-Prediction",
  },
  {
    title: "Bank Marketing Campaign Analysis",
    category: "Data Visualization",
    tools: "Power BI, Data Analytics, BI Reporting",
    image: "images/bank.png",
    link: "https://github.com/kirit-somani/Bank-Marketing-Campaign-Analysis-",
  },
  {
    title: "Smart Timetable Scheduler",
    category: "Automation / Software Development",
    tools: "Python, Automation, Scheduling Algorithms",
    image: "images/scheduler.png",
    link: "https://github.com/kirit-somani/smart-timetable-scheduler",
  },
  {
    title: "Financial Market Risk Analysis",
    category: "FinTech / Data Science",
    tools: "Python, Streamlit, GARCH Modeling, Plotly",
    image: "images/financial_risk.png",
    link: "https://github.com/kirit-somani/Financial-Market-Risk-Analysis-Using-Volatility-Modeling-and-Extended-Features-",
  },
  {
    title: "Task Management System",
    category: "Full Stack Development",
    tools: "ASP.NET Core, Entity Framework, React Native",
    image: "images/task_management.png",
    link: "https://github.com/kirit-somani/Task-Management-System",
  },
  {
    title: "NCERT Science AI Tutor (Curiosity Tutor)",
    category: "AI / Hybrid RAG System",
    tools: "Python, Hybrid RAG (BM25 + Embeddings), Cross-Encoder, Groq LLM, Docker",
    image: "images/study_buddy.png",
    link: "https://github.com/kirit-somani/Study-Buddy-6-7-class-",
  },
  {
    title: "StudyRAG — AI-Powered Study Assistant",
    category: "Generative AI / RAG",
    tools: "Python, Streamlit, RAG, Vector Search, PDF Ingestion, Quiz & Flashcards",
    image: "images/study_rag.png",
    link: "https://github.com/kirit-somani/Rag-Based-Study-Application-",
  },
  {
    title: "HSBC Technical Interview Prep Workbook",
    category: "Interactive Study Platform",
    tools: "HTML/CSS, Python, SQL, DSA, DBMS, OS & Networks",
    image: "images/hsbc_workbook.png",
    link: "https://github.com/kirit-somani/HSBC-technical-round-workbook-Helpguide",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>{String(index + 1).padStart(2, "0")}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="view-project"
                          data-cursor="disable"
                        >
                          View Project
                        </a>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
