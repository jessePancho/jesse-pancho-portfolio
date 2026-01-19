import About from '@/component/about';
import Header from '@/component/header';
import MainComponent from '@/component/mainContent';
import Projects from '@/component/project';
import TechSkill from '@/component/TechSkill';

export default function Home() {
  return (
    <div className="bg-black font-sans">
      <div className="mx-auto min-h-screen max-w-7xl md:flex">
        <Header />
        <MainComponent>
          <About />
          <TechSkill />
          <Projects />
        </MainComponent>
      </div>
    </div>
  );
}
