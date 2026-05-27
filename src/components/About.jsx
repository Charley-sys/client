import React from 'react';

const About = () => {
  return (
    <section id="about" className="section section-light">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>

        <div className="about-content space-y-4 text-gray-700 leading-relaxed">
          <p>
            I am a multidisciplinary professional with a background in 
            <strong> Biomedical Engineering </strong> and 
            <strong> Full-Stack Web Development</strong>, specializing in the design 
            and development of modern, responsive, and user-focused digital solutions.
          </p>

          <p>
            I work with businesses, healthcare institutions, and organizations to build 
            professional websites and digital platforms that strengthen communication, 
            improve visibility, and enhance operational efficiency. My experience includes 
            developing responsive corporate and healthcare websites, implementing content 
            management systems, and optimizing platforms for usability, performance, and accessibility.
          </p>

          <p>
            With a strong understanding of both technical systems and user experience, 
            I focus on delivering scalable and practical solutions that are easy to manage, 
            visually professional, and aligned with organizational goals.
          </p>

          <p>
            I am passionate about leveraging technology to support impactful organizations 
            and creating digital experiences that are reliable, secure, and meaningful for users.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;