"use client";
import { FiChevronDown } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import { MdOutlineCopyright } from "react-icons/md";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/ANBUA-QUEEN-resume.pdf";
    link.download = "Queen_Anbua_CV.pdf";
    link.click();
  };

  return (
    <>
      <section className="bg-gray-900  text-white">
        <div className="container px-8 py-6 mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">Queen</h1>

          {/* Hamburger Icon  */}
          <button onClick={toggleMenu} className="text-3xl focus:outline-none">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {isOpen && (
          <ul className="flex flex-col items-center space-y-4 py-6 bg-gray-700 cursor-pointer">
            <li>
              <a href="#home" onClick={toggleMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={toggleMenu}>
                About
              </a>
            </li>
            <li>
              <a href="#resume" onClick={toggleMenu}>
                Resume
              </a>
            </li>
            <li>
              <a href="#portfolio" onClick={toggleMenu}>
                Portfolio
              </a>
            </li>
            <li>
              <a href="#contact" onClick={toggleMenu}>
                Contact
              </a>
            </li>
          </ul>
        )}
      </section>
      <section
        id="home"
        className="  bg-gray-900 min-h-screen flex flex-col justify-center"
      >
        <div className="container px-8 py-6 mx-auto ">
          <h1 className="text-center font-bold text-3xl  text-pink-700 py-4">
            Hello.
          </h1>
          <h1 className="text-center font-bold  text-6xl text-white py-2 ">
            I am Queen Anbua
          </h1>
          <p className="text-center text-3xl text-white opacity-70">
            FRONTEND ENGINEER
          </p>
        </div>
        <div className="border border-gray-700 w-50 mx-auto mt-6 py-2  hover:bg-pink-700 flex flex-row justify-center">
          <h2 className="text-white opacity-70 font-semibold">ABOUT ME</h2>
          <FiChevronDown className="text-white opacity-70 text-2xl gap-4" />
        </div>
        <div className="flex flex-row justify-center gap-8 mt-30">
          <a href="https://www.linkedin.com/in/queen-anbua-1050a6262">
            <FaLinkedin className="text-white text-4xl" />
          </a>
          <a href="https://github.com/quinne32">
            <FaGithub className="text-white text-4xl" />
          </a>
          <a href="mailto:quinne32@gmail.com">
            <IoMdMail className="text-white text-4xl" />
          </a>
        </div>
      </section>
      <section id="about" className="container px-8 py-6 mx-auto my-2">
        <div>
          <h2 className="text-center font-bold text-3xl  text-pink-700 py-4">
            About Me
          </h2>
          <h1 className="text-center font-bold text-4xl">Get to Know me</h1>
          <p className="text-2xl py-4">
            Hi there! You've found me. I am a Frontend software engineer with a
            3+ years of experience in building stuff for the web. I am curently
            working on transitioning into a fullstack developer. When I am not
            coding, I enjoy reading books, watching anything of interest on
            YouTube, watching movies and spending time with my loved ones. I
            hope I interest you with my little introduction and I look forward
            to working with you.
          </p>
        </div>
        <div>
          <h1 className="text-center font-bold text-4xl">Current skills </h1>
          <ul className="text-2xl py-4 flex flex-col gap-2 opacity-70">
            <li>HTML</li>
            <li>CSS | BOOTSTRAP | TAILWIND CSS | MUI</li>
            <li>JAVASCRIPT</li>
            <li>REACT.JS</li>
            <li>NEXT.JS</li>
            <li>TYPESCRIPT</li>
            <li>NODE.JS</li>
            <li>PHP</li>
            <li>GIT & GITHUB </li>
            <li>AZURE</li>
            <li>FIREBASE</li>
            <li>MONGODB</li>
          </ul>
        </div>
      </section>

      <section>
        <div className="container px-8 py-6 mx-auto">
          {/* <div className="mb-4 flex justify-center md:justify-center">
            <button className="border-4 border-black bg-white text-black font-bold py-4 px-8 md:w-1/2">
              CONTACT ME
            </button>
          </div> */}

          <div className="flex justify-center md:justify-center">
            {/* <button className="border-4 border-black bg-black text-white font-bold py-4 px-8 md:w-1/2">
              DOWNLOAD CV
            </button> */}
            <button
              onClick={handleDownload}
              className="border-4 border-black bg-black text-white font-bold py-4 px-8 md:w-1/2 hover:bg-pink-800"
            >
              Download CV
            </button>
          </div>
        </div>
      </section>

      <section id="resume" className=" bg-gray-300">
        <div className="container px-8 py-6 mx-auto">
          <div>
            <h1 className="text-pink-700 font-bold text-center font-lg tracking-widest">
              RESUME
            </h1>
          </div>

          <div>
            <h1 className="text-black-700 font-bold text-center font-lg tracking-widest">
              WORK EXPERIENCE
            </h1>
          </div>

          <div className="relative pl-6 border-l-2 border-pink-700 mb-8">
            <div className="mb-6">
              <h1 className="text-pink-700 font-bold">
                Software Engineer Trainee
              </h1>
              <h1 className="italic font-semibold">Codelab Projects</h1>
              <ul className="list-disc pl-4">
                <li>
                  Assisted in building responsive and user-friendly web
                  interfaces using HTML, CSS, Tailwind CSS, Bootstrap and
                  JavaScript
                </li>
                <li>
                  Supported the development of interactive components with
                  React.js, Next.js and TypeScript
                </li>
                <li>
                  Collaborated with senior developers to implement design
                  specifications and UI/UX improvements
                </li>
                <li>
                  Learned and applied best practices in version control using
                  Git and GitHub
                </li>
                <li>
                  Participated in debugging and testing frontend applications to
                  ensure cross-browser and mobile compatibility
                </li>
                <li>
                  Worked with APIs to fetch, display, and manage data in
                  frontend applications
                </li>
                <li>
                  Practiced writing clean, reusable, and maintainable code under
                  supervision
                </li>
                <li>
                  Assisted in implementing responsive design principles for
                  seamless user experience across devices
                </li>
                <li>
                  Gained exposure to agile development processes, including
                  stand-ups and sprint planning
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <h1 className="text-pink-700 font-bold">
                JavaScript/React Instructor/Intern
              </h1>
              <h1 className="italic font-semibold">GMT Software</h1>
              <ul className="list-disc pl-4">
                <li>
                  Working on minor projects to get more familiar with React
                  library
                </li>
                <li>
                  Delivering high-quality exercises for students on JavaScript
                  library (React.js)
                </li>
              </ul>
            </div>

            <div>
              <h1 className="text-pink-700 font-bold">JavaScript Instructor</h1>
              <h2 className="italic font-semibold">
                Cruztechnology Integration
              </h2>
              <ul className="list-disc pl-4">
                <li>
                  Delivering high-quality technical courses on JavaScript to the
                  students
                </li>
                <li>
                  Collaborated with the team to design and improve a suitable
                  curriculum
                </li>
                <li>Simplified hands-on exercises</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="container px-8 py-6 mx-auto">
          <div>
            <h1 className="text-gray-700 font-bold text-center text-lg tracking-widest">
              EDUCATION
            </h1>
          </div>

          <div>
            <div className="mb-6">
              <div className="border-b border-gray-900 w-50 mb-4">
                <h1 className="font-bold text-2xl">Bachelor Degree</h1>
                <h3 className="italic opacity-75">Aug 2016 - Nov 2021</h3>
              </div>

              <div className="md:items-center ">
                <h1 className="font-bold">University of Agriculture </h1>
                <div className="flex flex-row">
                  <FaLocationDot className="text-pink-700 text-lg" />
                  <h1 className="font-bold tracking-widest">
                    Makurdi &bull; Nigeria
                  </h1>
                </div>
                <h1 className="font-bold">CIVIL ENGINEERING</h1>
              </div>
            </div>

            <div>
              <div className="border-b border-gray-900 w-50 mb-4">
                <h1 className="font-bold text-2xl">National Diploma</h1>
                <h3 className="italic opacity-75">Oct 2014 - Aug 2016</h3>
              </div>
              <div className="md:items-center ">
                <h1 className="font-bold">Federal Polytechnic </h1>
                <div className="flex flex-row">
                  <FaLocationDot className="text-pink-700 text-lg" />
                  <h1 className="font-bold tracking-widest">
                    Bauchi &bull; Nigeria
                  </h1>
                </div>
                <h1 className="font-bold">CIVIL ENGINEERING</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container px-8 py-6 mx-auto">
          <div>
            <h1 className="text-pink-700 text-center text-lg tracking-widest font-bold">
              PORTFOLIO
            </h1>
            <h1 className="text-black text-center text-2xl font-bold">
              Check out some of my works
            </h1>
            <ul>
              <li>
                <a
                  href="https://queen-pomodoro-timer.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pomodoro Timer
                </a>
              </li>
              <li>
                <a
                  href="https://r3f-huds-sync.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Three.js interactive page
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-black">
        <div className="container px-8 py-6 mx-auto">
          <div className="text-center">
            <h2 className="text-pink-700 font-bold text-lg">CONTACT</h2>
            <h1 className="text-white font-bold text-2xl">
              I will love to hear from you
            </h1>

            <p className=" text-white opacity-75 ">
              I am an open-minded person and easy to interact with, you can
              reach me through the platforms below
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-around items-center mt-10">
            <div className="flex flex-col items-center text-center py-10">
              <FaLocationDot className="text-5xl text-white" />
              <h4 className="text-pink-700 font-bold tracking-widest cursor-pointer">
                WHERE TO FIND ME
              </h4>
              <h5 className=" text-gray-500">Abuja, Nigeria</h5>
            </div>

            <div className="flex flex-col items-center text-center py-10">
              <HiOutlineMail className="text-5xl text-white" />
              <a
                href="quinne32@gmail.com"
                className="text-pink-700 font-bold tracking-widest cursor-pointer"
              >
                EMAIL ME AT
              </a>
              <h5 className=" text-gray-500">quinne32@gmail.com</h5>
            </div>

            <div className="flex flex-col items-center text-center py-10 ">
              <FaPhone className="text-5xl text-white" />
              <h4 className="text-pink-700 font-bold tracking-widest cursor-pointer">
                CALL ME AT
              </h4>
              <h5 className=" text-gray-500">Mobile: (+234)8142 XXX 359</h5>
            </div>
          </div>
        </div>
        <div className="flex flex-row items-center justify-center border-t text-white opacity-50 gap-2 mt-10 py-4">
          <MdOutlineCopyright className="text-2xl" />
          <span>Queen Anbua 2025</span>
        </div>
      </footer>
    </>
  );
}
