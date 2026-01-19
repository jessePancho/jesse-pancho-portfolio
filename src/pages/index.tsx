import Header from '@/component/header';
import MainComponent from '@/component/mainContent';

export default function Home() {
  return (
    <div
      className={` flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black m-auto`}
    >
      <Header />
      <MainComponent>
        <h2>Hello Content</h2>
      </MainComponent>
    </div>
  );
}
