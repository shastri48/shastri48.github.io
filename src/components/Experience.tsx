"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, TrendingUp, Folder, Code } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer 3, Frontend',
      company: 'Cashfree Payments',
      location: 'Bangalore',
      period: 'Apr 2026 - Present',
      type: 'Current Role',
      projects: [
        {
          name: 'Payment Gateway Checkout',
          contributions: [
            'Develop the checkout used for cards, UPI, net banking, wallets and EMI',
            'Built the Google Pay card wallet integration and added currency conversion to Apple Pay, letting international customers choose the currency they pay in',
            'Improved UPI app selection and offer handling, with fallbacks that avoid an empty payment screen',
            'Improved accessibility across payment steps with heading structure, page titles, main-content landmarks and zoom support',
            'Built a configuration-driven seasonal theme system that switches campaigns by date',
            'Restructured analytics to group related events and prevent data loss on page exit'
          ],
          technologies: ['Svelte', 'TypeScript']
        },
        {
          name: 'Merchant Onboarding',
          contributions: [
            'Developed an end-to-end onboarding platform with KYC document upload, OTP verification, bank account validation and automated compliance workflows',
            'Reduced initial load by deferring third-party SDKs, lazy-loading the app and trimming the initial bundle'
          ],
          technologies: ['React', 'TypeScript', 'Webpack']
        },
        {
          name: 'Test Automation',
          contributions: ['Implemented CI/CD pipelines for unit and UI tests'],
          technologies: ['Jest', 'Playwright', 'CI/CD']
        }
      ]
    },
    {
      title: 'Engineering Lead',
      company: 'Vegrow',
      location: 'Bangalore',
      period: 'Aug 2024 - Mar 2026',
      type: 'Leadership Role',
      projects: [
        {
          name: 'Customer Onboarding & Relationship Management',
          contributions: [
            'Built the system that replaced a third-party CRM, saving ₹4.5 million a year',
            'Cut customer onboarding from 1 day to about 8 minutes'
          ],
          technologies: ['React', 'Next.js', 'Ruby on Rails', 'AWS']
        },
        {
          name: 'Banana Export Operations Dashboard',
          contributions: ['Designed and owned a React application that supports about 150 container dispatches per week'],
          technologies: ['React', 'Next.js', 'Storybook', 'Cypress']
        },
        {
          name: 'AI-assisted Development',
          contributions: ['Drove adoption of AI-assisted development, reducing feature delivery time by about 33%'],
          technologies: ['Windsurf', 'Claude']
        }
      ]
    },
    {
      title: 'Senior Software Engineer',
      company: 'Vegrow',
      location: 'Bangalore',
      period: 'May 2021 - Jul 2024',
      type: 'Senior Role',
      projects: [
        {
          name: 'Shared Component Library',
          contributions: [
            'Built and standardized a component library and composable UI system',
            'Reduced bundle size from about 30 MB to 12 MB and gave teams a consistent UX'
          ],
          technologies: ['React', 'Storybook']
        },
        {
          name: 'B2B Payments & Delivery',
          contributions: [
            'Owned web applications for instant payment collection, same-day settlement and last-mile delivery',
            'Reduced payment cycles from 3–7 days to same day'
          ],
          technologies: ['React', 'Next.js', 'Ruby on Rails', 'AWS']
        },
        {
          name: 'Build & Deployment',
          contributions: [
            'Cut deployment time from about 30 minutes to 4 minutes with zero downtime through Webpack configuration, code splitting and CI improvements'
          ],
          technologies: ['Webpack', 'Jenkins', 'AWS']
        }
      ]
    },
    {
      title: 'Member of Technical Staff',
      company: 'Drishti (acquired by Apple)',
      location: 'Bangalore',
      period: 'Feb 2019 - Apr 2021',
      type: 'Engineering Role',
      projects: [
        {
          name: 'Real-time Video Analytics',
          contributions: [
            'Built a custom live video player with Shaka Player',
            'Built real-time analytics and monitoring interfaces using WebSockets for live data and amCharts for visualization',
            'Worked with the machine learning team to present computer vision insights'
          ],
          technologies: ['React', 'Vue.js', 'WebSockets', 'amCharts', 'Shaka Player']
        },
        {
          name: 'Annotation Tool',
          contributions: ['Built the frontend of an annotation tool for machine learning data, and contributed to its Python backend'],
          technologies: ['Vue.js', 'Python', 'PyBossa']
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Work <span className="text-blue-600">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Payments, operations and real-time products since 2019
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exp.type === 'Current Role' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : exp.type === 'Leadership Role'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                          : 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                      }`}>
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-300 mb-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} />
                        <span className="font-semibold">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <Folder size={20} className="text-blue-600" />
                    Key Projects
                  </h4>
                  <div className="space-y-6">
                    {exp.projects.map((project, projectIdx) => (
                      <motion.div
                        key={projectIdx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: projectIdx * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600"
                      >
                        <div className="mb-4">
                          <h5 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                            <Code size={18} className="text-green-600" />
                            {project.name}
                          </h5>
                        </div>

                        <ul className="space-y-2 mb-4">
                          {project.contributions.map((contribution, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2.5 flex-shrink-0" />
                              <span>{contribution}</span>
                            </li>
                          ))}
                        </ul>

                        <div>
                          <h6 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                            Tech Stack
                          </h6>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
