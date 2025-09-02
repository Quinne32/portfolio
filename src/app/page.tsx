import { FiChevronDown } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";


export default function Home() {
  return (
    <>
    <section className=" bg-gray-500 text-white">
      <div className="container px-8 py-6 mx-auto ">
        <ul className="flex flex-row md:flex-row justify-around items-center ">
          <li>Home</li>
          <li>About</li>
          <li>Resume</li>
          <li>Portfolio</li>
          <li>Contact</li>
        </ul>
      </div>
    </section>
    <section className="  bg-gray-900 min-h-screen flex flex-col justify-center">
      <div className="container px-8 py-6 mx-auto ">
        <h1 className="text-center font-bold text-3xl  text-pink-900 py-4">Hello.</h1>
    <h1 className="text-center font-bold  text-6xl text-white py-2 ">I'm Queen Anbua</h1>
    <p className="text-center text-3xl text-white opacity-70">FRONTEND ENGINEER</p>
      </div>
      <div className="border border-gray-700 w-50 mx-auto mt-6 py-2  hover:bg-pink-900 flex flex-row justify-center">
        <h2 className="text-white opacity-70 font-semibold">ABOUT ME</h2>
    <FiChevronDown  className="text-white opacity-70 text-2xl gap-4" />
      </div>
      <div className="flex flex-row justify-center gap-8 mt-30">
        <a href=""><FaLinkedin className="text-white text-4xl" /></a>
        <a href=""><FaGithub className="text-white text-4xl"  /></a>
        <a href=""><IoMdMail className="text-white text-4xl" /></a>
      </div>
    </section>
    <section className="container px-8 py-6 mx-auto my-2">
      <div>
        <h2 className="text-center font-bold text-3xl  text-pink-900 py-4">About Me</h2>
        <h1 className="text-center font-bold text-4xl">Get to Know me</h1>
        <p className="text-2xl py-4">Hi there! You've found me.
          I am a Frontend software engineer with a 3+ years of experience in building stuff for the web. I am curently working on transitioning into a fullstack developer.
          When I am not coding, I enjoy reading books, watching anything of interest on YouTube, watching movies and spending time with my loved ones. I hope I interest you with my little 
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
    </>
  )
}

