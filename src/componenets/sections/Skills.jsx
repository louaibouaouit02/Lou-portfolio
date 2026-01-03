import React from 'react'
import { skills } from "../../data/skills";
import * as Icons from 'lucide-react'
import FadeIn from '../animations/FadeIn';
import { Icon } from 'lucide-react';

const Skills = () => {

    const SkillCategories = {
        'Frontend Development': [
            skills.find(s => s.name === 'React.js'),
            skills.find(s => s.name === 'JavaScript'),
            skills.find(s => s.name === 'Next.js'),
            skills.find(s => s.name === 'Tailwind CSS'),
        ].filter(Boolean),
        'Backend & APIs': [
            skills.find(s => s.name === 'Node.js'),
            skills.find(s => s.name === 'REST APIs'),
        ].filter(Boolean),
        'Tools & Others': [
            skills.find(s => s.name === 'Git & Github'),
            skills.find(s => s.name === 'Responsive Design'),
            skills.find(s => s.name === 'Vite'),
        ].filter(Boolean),
    }; const getProficiencyLevel = (level) => {
        const levels = {
            'Expert': 95,
            'Advanced': 80,
            'Intermediate': 65,
            'Beginner': 30,  // fixed spelling
        };
        return levels[level] || 50; // default if unknown
    };

    const getLevelColor = (level) => {
        const colors = {
            'Expert': 'text-[#8DFF69] bg-[#8DFF60]/20 border-[#8DFF69]/30',
            'Advanced': 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
            'Intermediate': 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
            'Beginner': 'text-gray-400 bg-gray-500/20 border-gray-500/30', // fixed spelling & added value
        };
        return colors[level] || 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    };


    return <section id='skills' className='relative py-20 bg-black overflow-hidden'>
        {/* animated background gradients */}
        <div className='absolute  inset-0 overflow-hidden'>
            <div className='absolute top1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50'></div>
            <div className='absolute bottom1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50'></div>
        </div>

        <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <FadeIn delay={100}>
                <div className='text-center mb-16 '>
                    <div className='inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6'>
                        <Icons.Sparkles className='w-4 h-4 text-primary' />
                        <span className='text-sm text-primary font-medium'>My Expertise</span>
                    </div>
                    <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>
                        Skills & Technologies
                    </h2>
                    <p className='text-lg text-white/60 max-w-2xl mx-auto'>
                        A comprehensive overview of my technical skills adn proficiency levels
                    </p>
                </div>
            </FadeIn>
            {/* skills categories */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                {Object.entries(SkillCategories).map(([category, categorySkills], categoryIndex) => (
                    <FadeIn key={category} delay={categoryIndex * 100}>
                        <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group'>
                            <div className='flex items-center gap-3 mb-6 pb-4 border-b border-white/10'>
                                <div className='w-1 h-8 bg-linear-to-b from-primary/30 to-primary/10 rounded-full'></div>
                                <h3 className='text-xl font-medium text-white'>{category}</h3>
                            </div>

                            {/* skills list */}
                            <div className='space-y-5'>
                                {categorySkills.map((skill) => {
                                    const IconComponent = Icons[skill.icon] || Icons.Code2;
                                    const proficiency = getProficiencyLevel(skill.level);

                                    return (
                                        <div className="space-y-2">
                                            {/* Skill info */}
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-white/5 rounded-lg">
                                                    <IconComponent className="w-4 h-4 text-primary" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="text-sm font-medium text-white">
                                                        {skill.name}
                                                    </div>
                                                    <div className="text-xs text-white/50">
                                                        {skill.experience}
                                                    </div>
                                                </div>
                                                <span
                                                    className={`text-xs px-2 py-1 rounded-full border whitespace-nowrap ${getLevelColor(skill.level)}`}
                                                >
                                                    {skill.level}
                                                </span>
                                            </div>

                                            {/* Progress bar BELOW the skill info */}
                                            <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <div
                                                    className="absolute top-0 left-0 h-full bg-linear-to-r from-primary/10 to-primary/80 rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: `${proficiency}%` }}
                                                />
                                            </div>
                                        </div>

                                    );
                                })}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </div>
    </section>
}

export default Skills