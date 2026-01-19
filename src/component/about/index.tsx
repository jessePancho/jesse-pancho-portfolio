import React from 'react';

const About = () => {
  return (
    <section>
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-200">About</h2>
        <div className="h-px bg-slate-800 flex-1"></div>
      </div>
      <p className="mb-4">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining
        essentially unchanged. It was popularised in the 1960s with the release
        of Letraset sheets containing Lorem Ipsum passages, and more recently
        with desktop publishing software like Aldus PageMaker including versions
        of Lorem Ipsum.
      </p>
    </section>
  );
};

export default About;
