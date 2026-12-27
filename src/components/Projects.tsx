"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const caseStudies = [
    {
      title: 'A shared component library for several apps',
      company: 'Vegrow',
      problem: 'Several applications needed a consistent interface, and bundle size had reached about 30 MB.',
      work: 'Built and standardized a component library and composable UI system, documented in Storybook.',
      result: 'Bundle size fell to about 12 MB, and teams got a consistent UX.',
      technologies: ['React', 'Storybook', 'Webpack']
    },
    {
      title: 'Replacing a third-party CRM',
      company: 'Vegrow',
      problem: 'Onboarding a customer took a full day and depended on a paid third-party CRM.',
      work: 'Built a customer onboarding and relationship management system in-house, across the frontend and backend.',
      result: 'Onboarding dropped to about 8 minutes, saving the company ₹4.5 million a year.',
      technologies: ['React', 'Next.js', 'Ruby on Rails']
    },
    {
      title: 'Live video for manufacturing teams',
      company: 'Drishti',
      problem: 'Manufacturing teams needed to follow operations through live video and data.',
      work: 'Built a custom video player with Shaka Player, plus monitoring views fed by WebSockets. Profiled them with Lighthouse and Webpack Bundle Analyzer.',
      result: 'Live video, real-time data and charts in one monitoring interface.',
      technologies: ['React', 'Vue.js', 'WebSockets', 'Shaka Player', 'amCharts']
    }
  ];

  const sideProjects = [
    {
      title: 'Frontend Ladder',
      description: 'Learn frontend from the browser up, with interactive visuals and runnable challenges.',
      url: 'https://frontend-ladder.vercel.app'
    },
    {
      title: 'TinyTots',
      description: 'Play-based learning games for young children, built as a mobile-first PWA.',
      url: 'https://tinytots-rosy.vercel.app'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Selected <span className="text-blue-600">Work</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Three problems I worked on, and what changed
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg flex flex-col"
            >
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">{study.company}</p>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{study.title}</h3>
              <dl className="space-y-4 mb-6 flex-1">
                {[['Problem', study.problem], ['What I did', study.work], ['Result', study.result]].map(([label, text]) => (
                  <div key={label}>
                    <dt className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{label}</dt>
                    <dd className="text-gray-600 dark:text-gray-300 leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-16 mb-6">Side projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sideProjects.map((project) => (
            <a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:border-blue-600 transition-colors"
            >
              <ExternalLink size={20} className="text-gray-600 dark:text-gray-300 mt-1 flex-shrink-0" />
              <span>
                <span className="block font-semibold text-gray-900 dark:text-white">{project.title}</span>
                <span className="block text-gray-600 dark:text-gray-300">{project.description}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
