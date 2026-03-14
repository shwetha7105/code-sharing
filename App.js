import React from 'react';
import './App.css';

const skills = ['HTML', 'CSS', 'JavaScript', 'Python'];
const hobbies = ['Singing', 'Reading Books', 'Listening to Music'];
const projects = [
  { title: 'Anime Streaming Mobile App Design', desc: 'Created a design for an anime streaming mobile app using figma.' },
  { title: 'Flipkart Clone', desc: 'Cloned the home page of flipkart website using HtML and CSS.' },
  { title: 'Goodsvibez - Sentiment Analysis', desc: 'Developed a simple sentiment analysis website for E-commerce product reviews using R language and shiny module.' },
];

function Navbar() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="nav-links">
          <a href="#home" onClick={(e) => {e.preventDefault(); scrollTo('home');}}>Home</a>
          <a href="#about" onClick={(e) => {e.preventDefault(); scrollTo('about');}}>About</a>
          <a href="#skills" onClick={(e) => {e.preventDefault(); scrollTo('skills');}}>Skills</a>
          <a href="#hobbies" onClick={(e) => {e.preventDefault(); scrollTo('hobbies');}}>Hobbies</a>
          <a href="#projects" onClick={(e) => {e.preventDefault(); scrollTo('projects');}}>Projects</a>
          <a href="#contact" onClick={(e) => {e.preventDefault(); scrollTo('contact');}}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <div className="hero-greeting">Hello, I am</div>
        <h1 className="hero-name">Shwetha </h1>
        <p className="hero-description">
          Currently pursuing my Bachelor's degree in Computer Science
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary" onClick={(e) => {e.preventDefault(); scrollTo('projects');}}>Projects</a>
          <a href="#contact" className="btn-outline" onClick={(e) => {e.preventDefault(); scrollTo('contact');}}>Contact</a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>
      <p className="about-text">
        I'm very passionate about frontend development and designing
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-name">{skill}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Hobbies() {
  return (
    <section id="hobbies" className="section">
      <h2 className="section-title">Hobbies</h2>
      <div className="skills-grid">
        {hobbies.map((hobby, index) => (
          <div key={index} className="skill-card">
            <div className="skill-name">{hobby}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-title">{project.title}</div>
            <div className="project-desc">{project.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-info">
        <p><span className="contact-highlight">Shwetha1505@gmail.com</span></p>
        <p><span className="contact-highlight">Chennai, India</span></p>
        <div className="contact-links">
          <button className="social-btn">GitHub</button>
          <button className="social-btn">LinkedIn</button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      © Built with React 
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Hobbies />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
