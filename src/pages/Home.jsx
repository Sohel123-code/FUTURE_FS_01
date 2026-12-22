import React from "react";
import { Link } from "react-router-dom";
import mainResume from "../assets/certificates/Main_resume.pdf";
import { hackathonProjects, projects } from "../data/projects.js";
import { certificates } from "../data/certificates.js";
import { cgpa, semesterGrades } from "../data/about.js";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { SectionHeading, ContactBanner } from "../components/Shared.jsx";

const featuredProjects = [
  projects.find(({ title }) => title === "SPILL FORENSICS"),
  projects.find(({ title }) => title === "FITZER"),
  hackathonProjects.find(({ title }) => title === "BEYOND DEGREES"),
].filter(Boolean);

const toolkit = [
  "Python",
  "PyTorch",
  "Scikit-learn",
  "React",
  "OpenCV",
  "Generative AI",
];

export default function Home() {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <Reveal className="hero-copy">
          <p className="eyebrow hero-intro">
            <span className="status-dot" /> HEY THERE, I’M MD KHAJA ESHAQ
          </p>
          <h1 id="hero-title">
            <span className="intro-line">A curious mind.</span>
            <br />
            <span className="intro-line">
              A builder’s{" "}
              <span className="heading-heart">
                heart
                <svg viewBox="0 0 220 20" aria-hidden="true">
                  <path d="M5 11C57 1 145 0 210 9M18 17c61-7 135-6 176-1" />
                </svg>
              </span>
              <span className="lime-period">.</span>
            </span>
          </h1>
          <p className="hero-role">
            Aspiring AI/ML engineer <span>×</span> Creative problem solver
          </p>
          <p className="hero-description">
            {"I’m Md Khaja Eshaq, a Computer Science student in Visakhapatnam. I build AI/ML applications and web experiences that turn complex problems into useful, real-world solutions."
              .split(" ")
              .map((word, index) => (
                <React.Fragment key={index}>
                  {index > 0 && " "}
                  <span style={{ "--word": index }}>{word}</span>
                </React.Fragment>
              ))}
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="button button-dark">
              Explore my work <Icon name="arrow" />
            </Link>
            <a
              href={mainResume}
              download="Md_Khaja_Eshaq_Resume.pdf"
              className="button button-outline"
            >
              Download résumé <Icon name="download" size={18} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <Icon name="pin" size={15} /> Visakhapatnam, India
            </span>
            <span className="meta-divider" />
            <span>Learning. Building. Evolving.</span>
          </div>
        </Reveal>
        <Reveal className="hero-art">
          <div className="art-grid" aria-hidden="true" />
          <div className="portrait-backdrop" />
          <div className="orbit-ring" aria-hidden="true" />
          <span className="portrait-star" aria-hidden="true">
            ✳
          </span>
          <div className="portrait-card">
            <div className="portrait-photo">
              <img
                src="/photos/eshaq-portrait.webp"
                decoding="async"
                alt="Md Khaja Eshaq in a black suit"
                width="1199"
                height="1312"
                loading="lazy"
              />
            </div>
            <div className="portrait-caption">
              <span>a little curiosity goes a long way.</span>
              <Icon name="spark" size={19} />
            </div>
          </div>
          <div className="floating-label label-top">
            <span className="label-icon">
              <Icon name="brain" size={21} />
            </span>
            <div>
              <strong>Powered by curiosity</strong>
              <span>AI · ML · endless possibilities</span>
            </div>
          </div>
          <div className="floating-label label-bottom">
            <span className="code-symbol">&lt;/&gt;</span>
            <div>
              <strong>Ideas → real-world impact</strong>
              <span>One line of code at a time.</span>
            </div>
            <span className="status-dot" />
          </div>
          <div className="art-note">
            a human behind the code{" "}
            <svg viewBox="0 0 65 36" aria-hidden="true">
              <path d="M2 5c33-9 51 1 49 23m-9-7 9 9 10-9" />
            </svg>
          </div>
        </Reveal>
        <div className="hero-bottom">
          <a href="#selected-work" className="scroll-cue">
            <span>
              <Icon name="down" size={15} />
            </span>{" "}
            SCROLL TO EXPLORE
          </a>
          <span className="hero-bottom-note">
            A little code. A lot of possibility.
          </span>
          <span className="section-index">01 — 06</span>
        </div>
      </section>
      <div className="toolkit-strip">
        <div className="container toolkit-inner">
          <span className="toolkit-label">MY EVERYDAY TOOLKIT</span>
          <div className="toolkit-window">
            <div className="toolkit-track">
              {[0, 1].map((copy) => (
                <div
                  className="toolkit-group"
                  key={copy}
                  aria-hidden={copy === 1}
                >
                  {toolkit.map((tool, i) => (
                    <span key={tool}>
                      <Icon
                        name={
                          ["code", "brain", "spark", "globe", "code", "spark"][
                            i
                          ]
                        }
                        size={21}
                      />
                      {tool}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <section className="section container" id="selected-work">
        <SectionHeading
          number="02"
          eyebrow="SELECTED WORK"
          title="Small ideas."
          accent="Real impact."
        >
          <Link to="/projects" className="text-link">
            All projects{" "}
            <span className="link-circle">
              <Icon name="arrow" size={18} />
            </span>
          </Link>
        </SectionHeading>
        <div className="project-grid featured-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <p className="section-footnote">
          <span className="status-dot" /> A few things I’ve built, broken,
          learned from, and made better.
        </p>
      </section>
      <section className="container award" aria-labelledby="samartha-award">
        <Reveal className="award-copy">
          <p className="eyebrow">03 — SAMARTHA HACKATHON · VIGNAN’S</p>
          <h2 id="samartha-award">Consolation Prize <em>· ₹5,000</em></h2>
          <p><strong>Built and presented a working solution on stage.</strong></p>
          <p>Recognized for developing an innovative technology solution.</p>
        </Reveal>
        <Reveal className="award-photo" delay={100}>
          <img
            src="/photos/WhatsApp Image 2026-12-21 at 11.15.15 PM.jpeg"
            alt="Teams holding their prizes on stage at the Samartha Hackathon at Vignan’s"
            width="1600"
            height="715"
            loading="lazy"
          />
        </Reveal>
      </section>
      <section className="about-feature">
        <div className="container about-feature-grid">
          <Reveal className="about-photo about-photo-collage">
            <img
              src="/photos/WhatsApp Image 2026-12-21 at 11.15.15 PM (1).jpeg"
              alt="The team on stage at the Samartha Hackathon"
              width="1040"
              height="692"
              loading="lazy"
            />
            <img
              className="story-inset"
              src="/photos/WhatsApp Image 2026-12-21 at 10.47.19 PM.jpeg"
              alt="Eshaq presenting at a microphone"
              loading="lazy"
            />
            <span className="photo-sticker">
              more than
              <br />
              <em>just code.</em>
              <Icon name="spark" size={29} />
            </span>
            <span className="photo-corner">IN MY ELEMENT ↗</span>
          </Reveal>
          <Reveal className="about-feature-copy" delay={100}>
            <p className="eyebrow">04 / THE HUMAN BEHIND THE WORK</p>
            <h2>
              Forever a student.
              <br />
              Always a <em>builder.</em>
            </h2>
            <p>
              I’m Eshaq, a Computer Science student who loves asking “what if?”
              — and then writing the code to find out.
            </p>
            <p>
              From training neural networks to bringing ideas to life at
              hackathons, I’m driven by the chance to make something useful.
              Along the way, I lead, collaborate, and keep learning.
            </p>
            <Link to="/about" className="text-link">
              A little more about me{" "}
              <span className="link-circle">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
            <div className="about-stats" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <strong>
                  {projects.length}
                  <span>+</span>
                </strong>
                <span>Projects & experiments</span>
              </div>
              <div>
                <strong>{certificates.length}</strong>
                <span>Learning milestones</span>
              </div>
              <div>
                <strong>{semesterGrades[3]}</strong>
                <span>Semester 4 SGPA</span>
              </div>
              <div>
                <strong>{cgpa}</strong>
                <span>Overall CGPA</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <SectionHeading
          number="05"
          eyebrow="WHAT I BRING TO THE TABLE"
          title="Built on curiosity."
          accent="Backed by skills."
        />
        <div className="expertise-grid">
          {[
            {
              icon: "brain",
              title: "Intelligent by design",
              desc: "Machine learning, deep learning, and computer vision. Turning data into something meaningful.",
              tags: "PYTHON / PYTORCH / OPENCV",
            },
            {
              icon: "code",
              title: "Ideas you can interact with",
              desc: "Thoughtful interfaces and full-stack applications that connect good ideas with real people.",
              tags: "REACT / JAVASCRIPT / WEB",
            },
            {
              icon: "spark",
              title: "Always exploring what’s next",
              desc: "Generative AI, creative experiments, and the kind of problems that make you think a little differently.",
              tags: "GENERATIVE AI / PROBLEM SOLVING",
            },
          ].map((item, index) => (
            <Reveal
              className="expertise-card"
              key={item.title}
              delay={index * 90}
            >
              <div className="expertise-top">
                <span className="expertise-icon">
                  <Icon name={item.icon} size={27} />
                </span>
                <span>0{index + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="expertise-tags">{item.tags}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="container">
        <ContactBanner />
      </div>
    </>
  );
}
