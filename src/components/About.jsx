
import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, children }) => (
    <motion.section 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
    >
        <h2 className="text-2xl font-bold tracking-tighter text-white sm:text-3xl mb-6">
            <span className="gradient-text">{title}</span>
        </h2>
        <div className="card p-6 sm:p-8">
            {children}
        </div>
    </motion.section>
);


const About = () => {
    return (
        <Section title="About Me">
             <p className="text-gray-300 leading-relaxed">
                I am a passionate Big Data developer with expertise in cloud and mobile technologies. Starting with DOS programming in 2007, I built a strong foundation through studies in physics, mathematics, and engineering. I have developed skills at Sulisha School of Computing, Albert Academy, Fourah Bay College, and Limkokwing University.
                <br /><br />
                I began my professional career at LamSoft Cooperation, focusing on hardware and software solutions, delivering scalable and secure data systems, and integrating cross-platform mobile apps with Xamarin. I thrive on solving complex problems and leveraging AI to enhance innovation.
                <br /><br />
                Fluent in English, Kono, and Krio, I collaborate effectively in diverse environments. Continuous learning drives me to stay updated with technological advancements.
            </p>
        </Section>
    );
};

export default About;
