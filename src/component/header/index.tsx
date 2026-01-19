import React from 'react';
import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';

const Header = () => {
  return (
    <header className="flex w-full flex-col justify-between p-10 dark:bg-black sm:items-start md:h-screen md:w-2/5 md:sticky md:top-0 md:justify-center">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-dark-100 sm:text-5xl">
          Hi I am <span className="text-[#2af0ea]">Jesse Pancho</span>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-dark-100 sm:text-xl">
          {'<'} Frontend Developer {'/>'}
        </h2>
        <p className="mt-4 text-[#94a388] max-w-xs leading-normal">
          Kalalaking tao nagkakape may asukal. Bading!
        </p>
        <nav className=" py-4 rounded-lg hidden md:block">
          <ul>
            <li>About</li>
            <li>Experience</li>
            <li>Projects</li>
          </ul>
        </nav>
      </div>
      <ul className="ml-1 mt-8 flex items-center gap-3.5">
        <li>
          <a>
            <FaFacebook className="w-10 h-10 text-slate-200 transition-colors" />
          </a>
        </li>
        <li>
          <a>
            <FaLinkedin className="w-10 h-10 text-slate-200 transition-colors" />
          </a>
        </li>
        <li>
          <a>
            <FaGithub className="w-10 h-10 text-slate-200 transition-colors" />
          </a>
        </li>
        <li>
          <a>
            <SiGmail className="w-10 h-10 text-slate-200 transition-colors" />
          </a>
        </li>
      </ul>
    </header>
  );
};

export default Header;
