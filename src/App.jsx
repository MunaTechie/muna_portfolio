import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Github,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import CodeBackdrop from "./components/CodeBackdrop.jsx";
import GitHubRepos from "./components/GitHubRepos.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { profile } from "./config/profile.js";

const typingPhrases = [
  "building with intent.",
  "learning by doing.",
  "thinking security-first.",
];

function TypingLine() {
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      const phrase = typingPhrases[phraseIndex];
      characterIndex += deleting ? -1 : 1;
      setText(phrase.slice(0, characterIndex));

      let delay = deleting ? 38 : 76;
      if (!deleting && characterIndex === phrase.length) {
        deleting = true;
        delay = 1350;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        delay = 320;
      }
      timeoutId = window.setTimeout(tick, delay);
    };

    timeoutId = window.setTimeout(tick, 450);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <p className="typing-line" aria-label="Building with intent, learning by doing, thinking security-first">
      <span className="typing-prompt" aria-hidden="true">$</span>
      <span aria-hidden="true">{text}</span>
      <span className="typing-cursor" aria-hidden="true" />
    </p>
  );
}

function HeroTerminal() {
  return (
    <div className="hero-visual" aria-label="Decorative code terminal illustration">
      <div className="orbit orbit--outer" />
      <div className="orbit orbit--inner" />
      <div className="hero-orb">
        <div className="orb-core">
          <ShieldCheck aria-hidden="true" size={58} strokeWidth={1.2} />
        </div>
        <span className="orb-node orb-node--green" />
        <span className="orb-node orb-node--blue" />
      </div>
      <div className="terminal-card">
        <div className="terminal-bar">
          <span /><span /><span />
          <p>muna@portfolio: ~</p>
        </div>
        <div className="terminal-code" aria-hidden="true">
          <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-cyan">focus</span> = [</p>
          <p><span className="code-muted">02</span> &nbsp; <span className="code-green">"security"</span>,</p>
          <p><span className="code-muted">03</span> &nbsp; <span className="code-green">"software"</span>,</p>
          <p><span className="code-muted">04</span> &nbsp; <span className="code-green">"AI"</span></p>
          <p><span className="code-muted">05</span> ];</p>
          <p><span className="code-muted">06</span> <span className="code-purple">return</span> <span className="code-cyan">keepLearning</span>();</p>
        </div>
        <div className="terminal-status">
          <span className="status-dot" />
          <span>curiosity.exe is running</span>
          <span className="terminal-status-icon">⌁</span>
        </div>
      </div>
      <div className="floating-chip floating-chip--top">
        <LockKeyhole aria-hidden="true" size={15} />
        <span>Security-minded</span>
      </div>
      <div className="floating-chip floating-chip--bottom">
        <BrainCircuit aria-hidden="true" size={16} />
        <span>Always learning</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero-section" id="home">
          <CodeBackdrop />
          <div className="page-shell hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="status-dot" />
                {profile.role}
              </p>
              <h1>
                Hey, I’m <span className="name-highlight">{profile.name.split(" ")[0]}.</span>
                <br />
                <span className="hero-title-secondary">I build, explore &amp;</span>
                <br />
                <span className="hero-title-secondary">
                  <span className="outline-word">secure</span> what’s next.
                </span>
              </h1>
              <p className="hero-intro">{profile.introduction}</p>
              <TypingLine />
              <div className="hero-actions">
                <a className="button button--primary" href="#projects">
                  Explore my work <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a
                  className="button button--secondary"
                  href={profile.githubUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Github aria-hidden="true" size={17} />
                  GitHub profile
                </a>
              </div>
              <a className="scroll-cue" href="#about">
                <span className="scroll-cue-icon"><ArrowDown aria-hidden="true" size={15} /></span>
                Scroll to explore
              </a>
            </div>
            <HeroTerminal />
          </div>
          <div className="hero-bottom-line" aria-hidden="true">
            <span>CYBERSECURITY</span><i /><span>SOFTWARE</span><i /><span>ARTIFICIAL INTELLIGENCE</span>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <div className="page-shell">
            <SectionHeading
              eyebrow="01 / A little about me"
              title="Curiosity is my starting point."
              description="A student, a builder, and always one more question away from a new rabbit hole."
            />
            <div className="about-grid">
              <div className="about-copy">
                <p className="about-lead">{profile.about}</p>
                <p className="muted-copy">
                  I’m especially interested in understanding systems from the inside out:
                  how they’re built, where they can be stronger, and how emerging ideas
                  can solve real problems.
                </p>
                <a className="text-button" href={profile.githubUrl} rel="noreferrer" target="_blank">
                  A little more on GitHub <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
              <div className="about-note">
                <div className="note-icon"><Code2 aria-hidden="true" size={20} /></div>
                <p className="eyebrow">CURRENTLY</p>
                <h3>Learning in public.</h3>
                <p>
                  Following ideas through code, projects, and the details that make
                  technology more thoughtful.
                </p>
                <div className="note-footer">
                  <span className="status-dot" />
                  <span>Open to new ideas</span>
                  <span className="note-footer-mark">M.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="page-shell">
            <SectionHeading
              eyebrow="02 / Technical skills"
              title="What I’m exploring."
              description="A snapshot of the topics that keep me curious and the technologies represented in my projects."
            />
            <div className="skills-grid">
              <article className="skill-panel">
                <div className="skill-panel-icon skill-panel-icon--green">
                  <ShieldCheck aria-hidden="true" size={21} />
                </div>
                <p className="eyebrow">AREAS OF INTEREST</p>
                <h3>Security &amp; systems</h3>
                <div className="skill-tags">
                  {profile.interests.slice(0, 2).map((interest) => (
                    <span className="skill-tag" key={interest}>{interest}</span>
                  ))}
                </div>
              </article>
              <article className="skill-panel skill-panel--featured">
                <div className="skill-panel-icon skill-panel-icon--blue">
                  <Code2 aria-hidden="true" size={21} />
                </div>
                <p className="eyebrow">PROJECT TECHNOLOGIES</p>
                <h3>Building blocks</h3>
                <div className="skill-tags">
                  {profile.technology.map((technology) => (
                    <span className="skill-tag" key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
              <article className="skill-panel">
                <div className="skill-panel-icon skill-panel-icon--violet">
                  <BrainCircuit aria-hidden="true" size={21} />
                </div>
                <p className="eyebrow">AREAS OF INTEREST</p>
                <h3>Software &amp; intelligence</h3>
                <div className="skill-tags">
                  {profile.interests.slice(2).map((interest) => (
                    <span className="skill-tag" key={interest}>{interest}</span>
                  ))}
                </div>
              </article>
            </div>
            <p className="skills-footnote">
              Interests are not presented as professional certifications or proficiency ratings.
            </p>
          </div>
        </section>

        <section className="content-section education-section" id="education">
          <div className="page-shell education-layout">
            <SectionHeading eyebrow="03 / Education" title="The foundation." />
            <article className="education-card">
              <div className="education-icon"><Code2 aria-hidden="true" size={23} /></div>
              <div>
                <p className="education-status"><span className="status-dot" />{profile.education.status}</p>
                <h3>{profile.education.program}</h3>
                <p>Focused on learning the fundamentals and exploring what comes next.</p>
              </div>
              <span className="education-watermark" aria-hidden="true">01</span>
            </article>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="page-shell">
            <SectionHeading
              eyebrow="04 / Selected projects"
              title="Ideas in progress."
              description="A few projects spanning security, software, and the next things I want to explore."
            />
            <div className="projects-grid">
              {profile.projects.map((project, index) => (
                <ProjectCard index={index} key={project.name} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="content-section credentials-section" id="certifications">
          <div className="page-shell credentials-layout">
            <SectionHeading eyebrow="05 / Certifications" title="Credentials, honestly." />
            <div className="credentials-note">
              <div className="credentials-mark">—</div>
              <div>
                <h3>No certifications listed.</h3>
                <p>No certification details have been provided for this portfolio.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section github-section" id="github">
          <div className="page-shell">
            <div className="github-heading-row">
              <SectionHeading
                eyebrow="06 / GitHub"
                title="Code, out in the open."
                description="Public repositories pulled directly from my GitHub profile."
              />
              <a
                className="button button--secondary github-profile-link"
                href={profile.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                Visit GitHub <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <GitHubRepos username={profile.githubUsername} />
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-shell contact-card">
            <div className="contact-orb" aria-hidden="true" />
            <div className="contact-copy">
              <p className="eyebrow">07 / Contact</p>
              <h2>Have an interesting idea?</h2>
              <p>
                I’d love to connect around cybersecurity, software, or AI. GitHub is
                the best place to find me.
              </p>
            </div>
            <a className="button button--primary contact-button" href={profile.githubUrl} rel="noreferrer" target="_blank">
              <Github aria-hidden="true" size={17} />
              Connect on GitHub <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <div className="contact-decoration" aria-hidden="true"><Mail size={84} strokeWidth={0.75} /></div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">M<span>.</span></span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <p>Built with curiosity <span aria-hidden="true">✳</span> © {new Date().getFullYear()}</p>
          <a className="footer-social" href={profile.githubUrl} rel="noreferrer" target="_blank">
            <Github aria-hidden="true" size={17} /> GitHub
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
