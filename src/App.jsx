
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Footer from '@/components/Footer';
import CVDownload from '@/components/CVDownload';
import CVContent from '@/components/CVContent';

function App() {
  return (
    <div className="antialiased text-gray-200">
      <Helmet>
  <title>Foday Bangura | Database Developer & Cloud Specialist</title>
  <meta name="description" content="The professional portfolio of Foday Bangura, a Database Developer with expertise in cloud computing, data, and software development." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap" rel="stylesheet" />
      </Helmet>

      <CVContent />
      <CVDownload />

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        <Header />
        <main className="mt-16 sm:mt-24 space-y-16">
          <About />
          <Skills />
          <Experience />
          <Education />
          <Certifications />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
