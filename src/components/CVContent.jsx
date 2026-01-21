import React from 'react';

const CVContent = () => {
  // Using inline styles for reliable PDF rendering
  const styles = {
    container: {
      backgroundColor: '#ffffff',
      color: '#000000',
      padding: '40px',
      maxWidth: '800px',
      margin: '0 auto',
      fontSize: '11pt',
      fontFamily: 'Arial, Helvetica, sans-serif',
      lineHeight: '1.4',
    },
    header: {
      marginBottom: '20px',
      textAlign: 'center',
      borderBottom: '3px solid #1a1a1a',
      paddingBottom: '15px',
    },
    name: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#000000',
      margin: '0 0 8px 0',
    },
    title: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#374151',
      margin: '0 0 12px 0',
    },
    contactInfo: {
      fontSize: '11px',
      color: '#4b5563',
      display: 'flex',
      justifyContent: 'center',
      gap: '20px',
      flexWrap: 'wrap',
    },
    section: {
      marginBottom: '18px',
    },
    sectionTitle: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#000000',
      backgroundColor: '#f3f4f6',
      padding: '6px 10px',
      borderLeft: '4px solid #0d7377',
      marginBottom: '10px',
    },
    paragraph: {
      fontSize: '11px',
      color: '#374151',
      textAlign: 'justify',
      margin: '0',
      lineHeight: '1.5',
    },
    competenciesGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '10px',
    },
    competencyItem: {
      fontSize: '11px',
    },
    competencyLabel: {
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '2px',
    },
    competencyValue: {
      color: '#4b5563',
    },
    experienceItem: {
      marginBottom: '12px',
    },
    experienceHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    jobTitle: {
      fontWeight: 'bold',
      color: '#1f2937',
      fontSize: '12px',
      margin: '0',
    },
    company: {
      fontWeight: '600',
      color: '#0d7377',
      fontSize: '11px',
      margin: '0',
    },
    duration: {
      fontWeight: '600',
      color: '#6b7280',
      fontSize: '10px',
    },
    location: {
      color: '#9ca3af',
      fontSize: '10px',
      margin: '2px 0',
    },
    description: {
      color: '#4b5563',
      fontSize: '11px',
      marginTop: '4px',
      lineHeight: '1.4',
    },
    certList: {
      fontSize: '11px',
      color: '#4b5563',
      margin: '0',
      paddingLeft: '20px',
    },
    certItem: {
      marginBottom: '4px',
    },
    footer: {
      marginTop: '15px',
      paddingTop: '10px',
      borderTop: '1px solid #d1d5db',
      fontSize: '11px',
      color: '#4b5563',
    },
  };

  return (
    <div id="cv-content" className="hidden" style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.name}>FODAY BANGURA</h1>
        <p style={styles.title}>Database Developer & Cloud Specialist</p>
        <div style={styles.contactInfo}>
          <span>📍 Limassol, Cyprus</span>
          <span>📞 +357 94 401613</span>
          <span>📧 foday@bangsacademy.com</span>
          <span>🌐 bangsacademy.com</span>
        </div>
      </div>

      {/* Professional Summary */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>PROFESSIONAL SUMMARY</div>
        <p style={styles.paragraph}>
          Passionate Big Data developer with expertise in cloud and mobile technologies. Starting with DOS programming in 2007, I have built a strong foundation through studies in physics, mathematics, and engineering. I have developed skills at Sulisha School of Computing, Albert Academy, Fourah Bay College, and Limkokwing University. I began my professional career at LamSoft Cooperation, focusing on hardware and software solutions, delivering scalable and secure data systems, and integrating cross-platform mobile apps with Xamarin. I thrive on solving complex problems and leveraging AI to enhance innovation. Fluent in English, Kono, and Krio, I collaborate effectively in diverse environments.
        </p>
      </div>

      {/* Core Competencies */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>CORE COMPETENCIES</div>
        <div style={styles.competenciesGrid}>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Programming Languages:</div>
            <div style={styles.competencyValue}>C++, C#, VB.NET, PHP, DOS</div>
          </div>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Frameworks & Platforms:</div>
            <div style={styles.competencyValue}>ASP.NET Core, .NET Framework, Spring Boot, Xamarin</div>
          </div>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Cloud Platforms:</div>
            <div style={styles.competencyValue}>Amazon Web Services (AWS), Microsoft Azure</div>
          </div>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Databases:</div>
            <div style={styles.competencyValue}>SQL Server, Database Design, ETL</div>
          </div>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Infrastructure & Security:</div>
            <div style={styles.competencyValue}>Linux, Cisco Networking, Ethical Hacking, Network Admin</div>
          </div>
          <div style={styles.competencyItem}>
            <div style={styles.competencyLabel}>Tools & Technologies:</div>
            <div style={styles.competencyValue}>Crystal Reports, AWS Route53, CompTIA A+</div>
          </div>
        </div>
      </div>

      {/* Professional Experience */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Service Team</p>
              <p style={styles.company}>Char. Pilakoutas Group</p>
            </div>
            <span style={styles.duration}>Jul 2025 - Present</span>
          </div>
          <p style={styles.location}>Limassol, Cyprus</p>
          <p style={styles.description}>Full-time team member contributing to service operations.</p>
        </div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Service Team</p>
              <p style={styles.company}>Shell</p>
            </div>
            <span style={styles.duration}>Aug 2021 - Jul 2023 (2 yrs)</span>
          </div>
          <p style={styles.location}>Limassol, Cyprus</p>
          <p style={styles.description}>Provided exceptional customer service by greeting customers, answering inquiries, and assisting with fueling operations.</p>
        </div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Database Developer (Internship)</p>
              <p style={styles.company}>LamSoft Cooperation</p>
            </div>
            <span style={styles.duration}>Nov 2019 - Jul 2020 (9 mos)</span>
          </div>
          <p style={styles.location}>Sierra Leone</p>
          <p style={styles.description}>Internship focused on database solutions. Developed scalable data systems and implemented efficient database architectures using VB.NET, Crystal Reports, C#, and MS SQL Server.</p>
        </div>
      </div>

      {/* Education */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>EDUCATION</div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Limkokwing University of Creative Technology</p>
              <p style={styles.company}>Computing</p>
            </div>
            <span style={styles.duration}>2014 - 2019</span>
          </div>
        </div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Fourah Bay College, University of Sierra Leone</p>
              <p style={styles.company}>Physics and Mathematics</p>
            </div>
            <span style={styles.duration}>2011 onwards</span>
          </div>
        </div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Sulisha Institute</p>
              <p style={styles.company}>Networking & Hardware Troubleshooting</p>
            </div>
            <span style={styles.duration}>2009 - 2010</span>
          </div>
          <p style={styles.location}>Freetown, Sierra Leone</p>
        </div>

        <div style={styles.experienceItem}>
          <div style={styles.experienceHeader}>
            <div>
              <p style={styles.jobTitle}>Cloud Academy</p>
              <p style={styles.company}>Continuing Education - AWS Cloud</p>
            </div>
            <span style={styles.duration}>Jul 2023</span>
          </div>
        </div>
      </div>

      {/* Key Certifications */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>KEY CERTIFICATIONS & LICENSES</div>
        <ul style={styles.certList}>
          <li style={styles.certItem}>Cisco CCNA (200-301) Cert Prep: Security, Automation, and Programmability</li>
          <li style={styles.certItem}>AWS Networking Masterclass - Amazon VPC & Hybrid Cloud</li>
          <li style={styles.certItem}>Microsoft Azure Fundamentals</li>
          <li style={styles.certItem}>Advanced Spring Boot & Building APIs with Spring Boot</li>
          <li style={styles.certItem}>Linux Server Professional - LPIC-101</li>
          <li style={styles.certItem}>Red Team Ethical Hacking (Intermediate)</li>
          <li style={styles.certItem}>CompTIA A+ Certification</li>
          <li style={styles.certItem}>Software Engineer Certification - HackerRank</li>
          <li style={styles.certItem}>Cisco Networking Foundations</li>
        </ul>
      </div>

      {/* Languages */}
      <div style={styles.footer}>
        <strong>Languages:</strong> English (Fluent), Krio (Fluent), Kono (Fluent)
      </div>
    </div>
  );
};

export default CVContent;
