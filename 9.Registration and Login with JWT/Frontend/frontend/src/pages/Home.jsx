import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";


function Home() {
  return (
    <>
      <Header />

      <section className="student-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <span className="badge bg-warning text-dark mb-3 p-2">
                Welcome to StudentHub
              </span>

              <h1>
                Learn Today, <br />
                <span>Lead Tomorrow!</span>
              </h1>

              <p>
                Discover new skills, explore courses and build
                your bright future with us.
              </p>

              <button className="btn btn-warning btn-lg me-3">
                Explore Courses
              </button>

              <button className="btn btn-outline-light btn-lg">
                Learn More
              </button>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
                className="img-fluid hero-img"
                alt="Students learning together"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="section-title">Our Popular Courses</h2>
          <p>Choose your course and start learning today.</p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card course-card">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
                className="card-img-top"
                alt="Web development"
              />
              <div className="card-body">
                <span className="badge bg-primary mb-2">Development</span>
                <h4>Web Development</h4>
                <p>Learn HTML, CSS, JavaScript and React.</p>
                <button className="btn btn-primary">Explore More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card course-card">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
                className="card-img-top"
                alt="Programming"
              />
              <div className="card-body">
                <span className="badge bg-success mb-2">Programming</span>
                <h4>Programming</h4>
                <p>Improve your coding and problem-solving skills.</p>
                <button className="btn btn-success">Explore More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card course-card">
              <img
                src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=700"
                className="card-img-top"
                alt="UI UX design"
              />
              <div className="card-body">
                <span className="badge bg-danger mb-2">Design</span>
                <h4>UI/UX Design</h4>
                <p>Learn creative and modern website designing.</p>
                <button className="btn btn-danger">Explore More</button>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="why-section py-5">
        <div className="container text-center">
          <h2 className="section-title text-white">
            Why Choose StudentHub?
          </h2>

          <div className="row mt-4 g-4">
            <div className="col-md-4">
              <div className="feature-box">
                <h1>📚</h1>
                <h4>Quality Education</h4>
                <p>Learn with easy and effective study materials.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-box">
                <h1>👨‍🏫</h1>
                <h4>Expert Teachers</h4>
                <p>Get guidance from experienced teachers.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-box">
                <h1>🏆</h1>
                <h4>Build Your Future</h4>
                <p>Develop skills and achieve your career goals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900"
              className="img-fluid about-img"
              alt="Students in classroom"
            />
          </div>

          <div className="col-md-6">
            <h2 className="section-title">About StudentHub</h2>
            <p>
              StudentHub is a learning platform designed to help
              students improve their knowledge, develop new skills
              and achieve their dreams.
            </p>
            <button className="btn btn-primary btn-lg">
              Read More
            </button>
          </div>
        </div>
      </section>

      <section className="join-section text-center py-5">
        <div className="container">
          <h2>Start Your Learning Journey Today!</h2>
          <p>Learn new skills and create a successful future.</p>
          <button className="btn btn-warning btn-lg">
            Join Now
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
