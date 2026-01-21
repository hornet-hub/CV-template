
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Contact } from 'lucide-react';

const Section = ({ title, children }) => (
    <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3 }}
    >
        <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-3xl mb-6 flex items-center gap-3">
            <Briefcase className="w-8 h-8 gradient-text" />
            <span className="gradient-text">{title}</span>
        </h2>
        <div className="space-y-8">
            {children}
        </div>
    </motion.section>
);

const ExperienceItem = ({ role, company, duration, location, description, skills, index }) => (
    <motion.div 
        className="card p-6 relative overflow-hidden"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
    >
        <div className="flex justify-between items-start">
            <div>
                <h3 className="font-bold text-lg text-white">{role}</h3>
                <p className="text-teal-400 font-medium">{company}</p>
                <p className="text-sm text-gray-400 mt-1">{duration} &middot; {location}</p>
            </div>
        </div>
        {description && <p className="mt-4 text-gray-300">{description}</p>}
        {skills && (
            <div className="mt-4 flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill} className="text-xs font-mono bg-gray-700/60 text-blue-300 px-2 py-1 rounded">{skill}</span>
                ))}
            </div>
        )}
    </motion.div>
);

const experiences = [
    {
        role: "Service Team",
        company: "Char. Pilakoutas Group",
        duration: "Jul 2025 - Present",
        location: "Limassol, Cyprus",
        Contact: "+357 94 401613",
        description: "Full-time team member contributing to service operations.",
    },
    {
        role: "Service Team",
        company: "Shell",
        duration: "Aug 2021 - Jul 2023 (2 yrs)",
        location: "Limassol, Cyprus",
        description: "Provided exceptional customer service by greeting customers, answering inquiries, and assisting with fueling operations.",
    },
    {
    role: "Database Developer",
        company: "LamSoft Cooperation",
        duration: "Nov 2019 - Jul 2020 (9 mos)",
        location: "Sierra Leone",
    description: "Internship focused on database solutions.",
    skills: ["VB.NET", "Crystal Report", "C#", "MS SQL Server"],
    },
];

const Experience = () => {
    return (
        <Section title="Experience">
            {experiences.map((exp, index) => (
                <ExperienceItem key={index} {...exp} index={index} />
            ))}
        </Section>
    );
};

export default Experience;
