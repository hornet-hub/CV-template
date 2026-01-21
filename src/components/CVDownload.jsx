import React from 'react';
import { Download } from 'lucide-react';

const CVDownload = () => {
  const generatePDF = () => {
    // Create a new window with CV content
    const printWindow = window.open('', '_blank');

    const cvHTML = `
<!DOCTYPE html>
<html>
<head>
  <title>Foday Bangura - CV</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: Arial, Helvetica, sans-serif; 
      font-size: 11pt; 
      line-height: 1.4; 
      color: #000; 
      background: #fff;
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
    }
    .header { 
      text-align: center; 
      border-bottom: 3px solid #1a1a1a; 
      padding-bottom: 15px; 
      margin-bottom: 20px; 
    }
    .name { font-size: 28px; font-weight: bold; margin-bottom: 8px; }
    .title { font-size: 16px; color: #374151; margin-bottom: 12px; }
    .contact { font-size: 11px; color: #4b5563; }
    .contact span { margin: 0 10px; }
    .section { margin-bottom: 18px; }
    .section-title { 
      font-size: 14px; 
      font-weight: bold; 
      background: #f3f4f6; 
      padding: 6px 10px; 
      border-left: 4px solid #0d7377; 
      margin-bottom: 10px; 
    }
    .summary { font-size: 11px; color: #374151; text-align: justify; line-height: 1.5; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid-item { font-size: 11px; }
    .grid-label { font-weight: bold; color: #1f2937; }
    .grid-value { color: #4b5563; }
    .exp-item { margin-bottom: 12px; }
    .exp-header { display: flex; justify-content: space-between; }
    .job-title { font-weight: bold; font-size: 12px; color: #1f2937; }
    .company { font-weight: 600; font-size: 11px; color: #0d7377; }
    .duration { font-size: 10px; color: #6b7280; }
    .location { font-size: 10px; color: #9ca3af; }
    .description { font-size: 11px; color: #4b5563; margin-top: 4px; }
    .cert-list { font-size: 11px; color: #4b5563; padding-left: 20px; }
    .cert-list li { margin-bottom: 4px; }
    .footer { margin-top: 15px; padding-top: 10px; border-top: 1px solid #d1d5db; font-size: 11px; color: #4b5563; }
    @media print {
      body { padding: 20px; }
      @page { margin: 0.5in; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">FODAY BANGURA</div>
    <div class="title">Database Developer & Cloud Specialist</div>
    <div class="contact">
      <span>📍 Limassol, Cyprus</span>
      <span>📞 +357 94 401613</span>
      <span>📧 foday@bangsacademy.com</span>
      <span>🌐 bangsacademy.com</span>
    </div>
  </div>

  <div class="section">
    <div class="section-title">PROFESSIONAL SUMMARY</div>
    <p class="summary">Passionate Big Data developer with expertise in cloud and mobile technologies. Starting with DOS programming in 2007, I have built a strong foundation through studies in physics, mathematics, and engineering. I have developed skills at Sulisha School of Computing, Albert Academy, Fourah Bay College, and Limkokwing University. I began my professional career at LamSoft Cooperation, focusing on hardware and software solutions, delivering scalable and secure data systems, and integrating cross-platform mobile apps with Xamarin. I thrive on solving complex problems and leveraging AI to enhance innovation. Fluent in English, Kono, and Krio, I collaborate effectively in diverse environments.</p>
  </div>

  <div class="section">
    <div class="section-title">CORE COMPETENCIES</div>
    <div class="grid">
      <div class="grid-item"><div class="grid-label">Programming Languages:</div><div class="grid-value">C++, C#, VB.NET, PHP, DOS</div></div>
      <div class="grid-item"><div class="grid-label">Frameworks & Platforms:</div><div class="grid-value">ASP.NET Core, .NET Framework, Spring Boot, Xamarin</div></div>
      <div class="grid-item"><div class="grid-label">Cloud Platforms:</div><div class="grid-value">Amazon Web Services (AWS), Microsoft Azure</div></div>
      <div class="grid-item"><div class="grid-label">Databases:</div><div class="grid-value">SQL Server, Database Design, ETL</div></div>
      <div class="grid-item"><div class="grid-label">Infrastructure & Security:</div><div class="grid-value">Linux, Cisco Networking, Ethical Hacking, Network Admin</div></div>
      <div class="grid-item"><div class="grid-label">Tools & Technologies:</div><div class="grid-value">Crystal Reports, AWS Route53, CompTIA A+</div></div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">PROFESSIONAL EXPERIENCE</div>
    
    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Service Team</div><div class="company">Char. Pilakoutas Group</div></div>
        <div class="duration">Jul 2025 - Present</div>
      </div>
      <div class="location">Limassol, Cyprus</div>
      <div class="description">Full-time team member contributing to service operations.</div>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Service Team</div><div class="company">Shell</div></div>
        <div class="duration">Aug 2021 - Jul 2023 (2 yrs)</div>
      </div>
      <div class="location">Limassol, Cyprus</div>
      <div class="description">Provided exceptional customer service by greeting customers, answering inquiries, and assisting with fueling operations.</div>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Database Developer (Internship)</div><div class="company">LamSoft Cooperation</div></div>
        <div class="duration">Nov 2019 - Jul 2020 (9 mos)</div>
      </div>
      <div class="location">Sierra Leone</div>
      <div class="description">Internship focused on database solutions. Developed scalable data systems using VB.NET, Crystal Reports, C#, and MS SQL Server.</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">EDUCATION</div>
    
    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Limkokwing University of Creative Technology</div><div class="company">Computing</div></div>
        <div class="duration">2014 - 2019</div>
      </div>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Fourah Bay College, University of Sierra Leone</div><div class="company">Physics and Mathematics</div></div>
        <div class="duration">2011 onwards</div>
      </div>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Sulisha Institute</div><div class="company">Networking & Hardware Troubleshooting</div></div>
        <div class="duration">2009 - 2010</div>
      </div>
      <div class="location">Freetown, Sierra Leone</div>
    </div>

    <div class="exp-item">
      <div class="exp-header">
        <div><div class="job-title">Cloud Academy</div><div class="company">Continuing Education - AWS Cloud</div></div>
        <div class="duration">Jul 2023</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">KEY CERTIFICATIONS & LICENSES</div>
    <ul class="cert-list">
      <li>Cisco CCNA (200-301) Cert Prep: Security, Automation, and Programmability</li>
      <li>AWS Networking Masterclass - Amazon VPC & Hybrid Cloud</li>
      <li>Microsoft Azure Fundamentals</li>
      <li>Advanced Spring Boot & Building APIs with Spring Boot</li>
      <li>Linux Server Professional - LPIC-101</li>
      <li>Red Team Ethical Hacking (Intermediate)</li>
      <li>CompTIA A+ Certification</li>
      <li>Software Engineer Certification - HackerRank</li>
      <li>Cisco Networking Foundations</li>
    </ul>
  </div>

  <div class="footer">
    <strong>Languages:</strong> English (Fluent), Krio (Fluent), Kono (Fluent)
  </div>

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>
    `;

    printWindow.document.write(cvHTML);
    printWindow.document.close();
  };

  return (
    <button
      onClick={generatePDF}
      className="fixed bottom-6 right-6 flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 z-40"
    >
      <Download className="w-5 h-5" />
      Download CV
    </button>
  );
};

export default CVDownload;
