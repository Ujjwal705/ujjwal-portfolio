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
                <h4>MERN Stack Developer (Intern)</h4>
                <h5>Intenext Solutions Pvt. Ltd</h5>
              </div>
              <h3>EXPERIENCE</h3>
            </div>
            <p>
              This internship helped me improve my skills in JavaScript, Node.js, Express, MongoDB, and real-world project development. Apart from these I learned team work, communication skills and problem solving techniques.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor's Degree</h4>
                <h5>IGNOU | New Delhi</h5>
              </div>
              <h3>2022-25</h3>
            </div>
            <p>
              Pursuing my higher education and building a strong foundation in computer science and software development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>High School (XII - BSEB)</h4>
                <h5>RJS College</h5>
              </div>
              <h3>2020-22</h3>
            </div>
            <p>
              Completed my higher secondary education with a focus on science and academics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
