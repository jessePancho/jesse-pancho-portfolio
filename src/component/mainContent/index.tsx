import React from 'react';

interface MainProps {
  children?: React.ReactNode;
}

const MainComponent = ({ children }: MainProps) => {
  return (
    <main className="w-full p-10 h-auto md:h-screen md:overflow-y-auto md:w-3/5 no-scrollbar">
      {children}
    </main>
  );
};

export default MainComponent;
