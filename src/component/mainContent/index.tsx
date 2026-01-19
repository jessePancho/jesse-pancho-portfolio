import React from 'react';

interface MainProps {
  children?: React.ReactNode;
}

const MainComponent = ({ children }: MainProps) => {
  return (
    <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-10 px-10 bg-emerald-100 dark:bg-black sm:items-start">
      {children}
    </main>
  );
};

export default MainComponent;
