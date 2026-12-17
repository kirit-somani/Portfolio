import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>CSR Exposure & Teamwork</h4>
                <h5>Aatmanirbhar NGO</h5>
              </div>
              <h3>JUN 2024</h3>
            </div>
            <p>
              Collaborated with local community groups to identify social
              challenges and support grassroots initiatives. Assisted in
              organizing outreach activities, improving stakeholder
              communication skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Event Coordination & Outreach</h4>
                <h5>Change For Change Foundation</h5>
              </div>
              <h3>JUL 2024</h3>
            </div>
            <p>
              Supported donation drives involving food, clothing, toys, and books
              for underprivileged communities. Coordinated with volunteers and
              donors to streamline collection and delivery processes.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Operations Support Intern</h4>
                <h5>Vibgyora Innovision Pvt. Ltd.</h5>
              </div>
              <h3>JUN 2025</h3>
            </div>
            <p>
              Supported day-to-day operations and cross-team coordination under
              tight timelines. Contributed to process improvements that
              streamlined task handoffs and improved team collaboration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mobile &amp; Backend Intern</h4>
                <h5>InTimeTec Visionsoft Pvt. Ltd.</h5>
              </div>
              <h3>JUN 2026</h3>
            </div>
            <p>
              Built and enhanced features for a mobile application including
              authentication, attendance tracking, task management, and push
              notifications with REST APIs. Tested APIs with Swagger, debugged
              full-stack issues, and maintained technical documentation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
