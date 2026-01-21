
import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, children }) => (
    <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2 }}
    >
        <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-3xl mb-6">
            <span className="gradient-text">{title}</span>
        </h2>
        <div className="card p-6 sm:p-8">
            {children}
        </div>
    </motion.section>
);

const SkillBadge = ({ skill, index }) => (
    <motion.div
        className="bg-gray-700/50 text-teal-300 text-sm font-medium px-4 py-2 rounded-full shadow-sm"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
    >
        {skill}
    </motion.div>
);

const skills = [
    "C++", "ASP.NET Core", ".NET Framework / .NET Core",
    "Amazon Web Services (AWS)", "Microsoft Azure", "SQL Server",
    "Linux Command Basic", "AWS service Route53", "C#", "Xamarin",
    "VB.NET", "ETL", "Network Administration", "Cisco Networking",
    "Spring Boot", "Database Design", "Ethical Hacking", "CompTIA A+",
    "DOS", "Hardware Troubleshooting", "Software Troubleshooting"
];

const Skills = () => {
    return (
        <Section title="Top Skills">
            <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                    <SkillBadge key={skill} skill={skill} index={index} />
                ))}
            </div>
        </Section>
    );
};

export default Skills;
