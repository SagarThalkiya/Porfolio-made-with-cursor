import React from 'react';

const About = () => {
  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 95 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'MongoDB', level: 75 },
    { name: 'PostgreSQL', level: 70 },
    { name: 'AWS', level: 65 },
    { name: 'Docker', level: 60 }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-4 font-serif">Services</h2>
          <p className="text-xl text-gray-600">What I offer</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all duration-300 group">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors duration-300">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-4">Web Development</h3>
            <p className="text-gray-600 leading-relaxed">
              Creating responsive and interactive websites using modern technologies and best practices.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all duration-300 group">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors duration-300">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-4">UI/UX Design</h3>
            <p className="text-gray-600 leading-relaxed">
              Designing intuitive and beautiful user interfaces that provide exceptional user experiences.
            </p>
          </div>
          
          <div className="text-center p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all duration-300 group">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors duration-300">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-black mb-4">Performance Optimization</h3>
            <p className="text-gray-600 leading-relaxed">
              Optimizing websites for speed and performance to ensure the best user experience.
            </p>
          </div>
        </div>
        
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4 font-serif">My Skills</h3>
            <p className="text-lg text-gray-600">Technologies I work with</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="text-center p-6 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-all duration-300 group">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors duration-300">
                  <span className="text-lg font-bold text-purple-600">{skill.name.charAt(0)}</span>
                </div>
                <h4 className="font-semibold text-black mb-2">{skill.name}</h4>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
