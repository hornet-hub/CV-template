
import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Section = ({ title, children }) => (
    <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.5 }}
    >
        <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-3xl mb-6 flex items-center gap-3">
            <Award className="w-8 h-8 gradient-text" />
            <span className="gradient-text">{title}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children}
        </div>
    </motion.section>
);

const CertificationItem = ({ title, issuer, link, index }) => {
    const content = (
        <motion.div
            className="card p-5 flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <div className="flex-shrink-0 bg-gray-700/50 p-3 rounded-lg">
                <Award className="w-6 h-6 text-teal-300" />
            </div>
            <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="text-sm text-gray-400">{issuer}</p>
            </div>
        </motion.div>
    );

    if (link) {
        return (
            <a href={link} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90">
                {content}
            </a>
        );
    }

    return content;
};

const certifications = [
    { title: "Cisco CCNA (200-301) Cert Prep: 3 Security, Automation, and Programmability", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/5c24519dda8803693ac47361654c729d8b33ceef60406680359ced38b80e4c16" },
    { title: "Cisco Networking Foundations", issuer: "LinkedIn", link: "https://www.linkedin.com/learning/certificates/b66b36b324189337eb78d18aa31511a60e5fed3a52a86bacd88c75c823ee8968" },
    { title: "AWS Networking Masterclass Amazon VPC&Hybrid Cloud", issuer: "Udemy", link: "https://www.udemy.com/certificate/UC-89f83256-5229-45ae-995a-3aa059fdd168/" },
    { title: "AWS Cloud – Cloud Academy (Continuing Education)", issuer: "Cloud Academy", link: "https://www.google.com/search?q=Cloud%20Academy%20AWS%20certificate" },
    { title: "Microsoft Azure Fundamentals", issuer: "Microsoft", link: "https://www.google.com/search?q=Microsoft%20Azure%20Fundamentals%20certificate" },
    { title: "Advanced Spring Boot", issuer: "Amigoscode", link: "https://amigoscode.com/certificates/d4381eec-ff13-4a99-96f6-9d6105ab09d1" },
    { title: "Blockchain Deep Dive", issuer: "Binance Academy", link: "https://www.google.com/search?q=Blockchain%20Deep%20Dive%20Binance%20Academy" },
    { title: "Building APIs with Spring Boot", issuer: "Amigoscode", link: "https://www.google.com/search?q=Building%20APIs%20with%20Spring%20Boot%20Amigoscode" },
    { title: "Introduction to Cross-Platform Mobile Development with Xamarin", issuer: "QA North America", link: "https://www.google.com/search?q=Introduction%20to%20Cross-Platform%20Mobile%20Development%20with%20Xamarin%20QA%20North%20America" },
    { title: "Learning Microsoft 365 (Office 365)", issuer: "LinkedIn", link: "https://www.google.com/search?q=Learning%20Microsoft%20365%20%28Office%20365%29%20LinkedIn" },
    { title: "Linux Server Professional - LPIC-101", issuer: "QA North America", link: "https://www.google.com/search?q=Linux%20Server%20Professional%20-%20LPIC-101%20QA%20North%20America" },
    { title: "Red Team Ethical Hacking", issuer: "Udemy", link: "https://www.google.com/search?q=Red%20Team%20Ethical%20Hacking%20Udemy" },
    { title: "Red Team Ethical Hacking Intermediate", issuer: "Udemy", link: "https://www.google.com/search?q=Red%20Team%20Ethical%20Hacking%20Intermediate%20Udemy" },
    { title: "Software Engineer", issuer: "HackerRank", link: "https://www.hackerrank.com/certificates/514d3d9c937e" },
    { title: "Spring Framework", issuer: "Amigoscode", link: "https://www.google.com/search?q=Spring%20Framework%20Amigoscode" },
];

const Certifications = () => {
    return (
        <Section title="Licenses & Certifications">
            {certifications.map((cert, index) => (
                <CertificationItem key={index} {...cert} index={index}/>
            ))}
        </Section>
    );
};

export default Certifications;
