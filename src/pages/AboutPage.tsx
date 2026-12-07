import React from 'react';
import EventsShowcase from '../components/EventShowcase';
import Subcommittees from '../components/Subcommittees';
import Sponsors from '../components/Sponsors';
import './AboutPage.css'


const EVENTS = [
  "Discover Course 6",
  "Study Breaks and Game Nights",
  "Fireside Chats with Professors",
  "Tech Talks with Industry Professionals"
]


const AboutPage: React.FC = () => {
  return (
    <>
      <header className="about-header">
        <div className="about-inner">
          <h1>About Us</h1>
          <p>MIT IEEE/ACM Club</p>
        </div>
      </header>

    <div className="content-section container about">
      <div className="about-inner">
        <p className="about-lead">
          The MIT IEEE/ACM Club represents the student branch for two
          professional international organizations, the Institute of
          Electrical and Electronics Engineers (IEEE) and the
          Association for Computing Machinery (ACM).
        </p>
        <p>
          Our mission is to create and support a tight-knit community
          among the students and faculty in the Department of
          Electrical Engineering and Computer Science (EECS) at MIT.
        </p>
        <p>
          Our chapter consists of an executive board dedicated to
          making sure you feel welcome. We prioritize your engagement
          by connecting freshmen to upperclassmen, undergraduates to
          faculty, and applicants to prospective internships.
        </p>
        <p>
          Get involved with all things course 6 and beyond by coming
          to our events! You'll meet students who are just as
          passionate as you are in the diverse color spectrum that is
          course 6 as well as professors and leaders in the field.
        </p>

        <div className="about-events">
          <p>
            We host events all throughout the year including:
          </p>
          <ul>
            {EVENTS.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
          <EventsShowcase />
        </div>
      </div>

    <div className="content-section" style={{ maxWidth: '840px' }}>
      <Subcommittees />
      <Sponsors />
    </div>
  </>
  );
};

export default AboutPage;
