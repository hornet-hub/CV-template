
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Section = ({ title, children }) => (
    <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.4 }}
    >
        <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-3xl mb-6 flex items-center gap-3">
             <GraduationCap className="w-8 h-8 gradient-text" />
            <span className="gradient-text">{title}</span>
        </h2>
        <div className="space-y-6">
            {children}
        </div>
    </motion.section>
);

const EducationItem = ({ institution, field, duration, skills, location, index }) => (
    <motion.div
        className="card p-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
    >
        <h3 className="font-bold text-lg text-white">{institution}</h3>
        <p className="text-teal-400">{field}</p>
        <p className="text-sm text-gray-400 mt-1">{duration}</p>
        {location && <p className="text-sm text-gray-500 mt-1">{location}</p>}
        {skills && (
            <div className="mt-4 flex flex-wrap gap-2">
                {Array.isArray(skills) ? (
                    skills.map(skill => (
                        <span key={skill} className="text-xs font-mono bg-gray-700/60 text-blue-300 px-2 py-1 rounded">{skill}</span>
                    ))
                ) : (
                    <span className="text-sm text-gray-300">{skills}</span>
                )}
            </div>
        )}
    </motion.div>
);

const education = [
    {
        institution: "Limkokwing University of Creative Technology",
        field: "Computing",
        duration: "2014 - 2019",
        skills: ["C++", "Vb.net", "Networking", "Photoshop", "Php", "Html5"],
    },
    {
        institution: "Cloud Academy",
        field: "Continuing Education",
        duration: "Jul 2023",
    },
    {
        institution: "Fourah Bay College, University of Sierra Leone",
        field: "Physics and Maths",
        duration: "Started 2011",
        skills: [
            "EndUser Application",
            "Quantum Mechanics",
            "Light and Optics",
            "Applied Maths",
            "Calculus I",
            "Calculus II",
            "Calculus III",
            "Calculus IV",
            "Abstract Algebra",
        ],
    },
    {
        institution: "Sulisha Institute",
        field: "Networking & Hardware Troubleshooting",
        duration: "2009 - 2010",
        skills: ["CompTIA A+", "DOS", "Hardware Troubleshooting", "Software Troubleshooting", "Networking"],
        location: "32 Circular Road, Freetown, Sierra Leone",
    }
];

const Education = () => {
    return (
        <Section title="Education">
            {education.map((edu, index) => (
                <EducationItem key={index} {...edu} index={index}/>
            ))}
        </Section>
    );
};

export default Education;
