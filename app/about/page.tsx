'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import CounterAnimation from '@/components/CounterAnimation';
import {
  Heart,
  Target,
  Eye,
  Award,
  Users,
  Shield,
  Check,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const values = [
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'We treat every patient with kindness, empathy, and genuine concern for their well-being.',
  },
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for clinical excellence in every procedure, using the latest techniques and technology.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We believe in honest, transparent communication about your dental health and treatment options.',
  },
  {
    icon: Users,
    title: 'Patient-Centered',
    description: 'Your comfort and satisfaction are our top priorities. We tailor treatments to your unique needs.',
  },
];

const timeline = [
  { year: '2009', title: 'Founded', description: 'Demo Website opened its doors with a vision to provide world-class dental care.' },
  { year: '2012', title: 'First Expansion', description: 'Added pediatric dentistry and orthodontics departments.' },
  { year: '2015', title: 'Technology Upgrade', description: 'Invested in 3D imaging and CAD/CAM technology for precision treatments.' },
  { year: '2018', title: 'Award Recognition', description: 'Named "Best Dental Practice" by the Regional Health Council.' },
  { year: '2021', title: 'Community Milestone', description: 'Reached 10,000 patients served and launched our community dental program.' },
  { year: '2024', title: 'New Chapter', description: 'Expanded to a second location with 25+ dental professionals on staff.' },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?w=1920&h=600&fit=crop"
            alt="About background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            About <span className="text-gradient from-primary-400 to-accent-400">Demo Website</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            For over 15 years, we&apos;ve been dedicated to transforming smiles and improving lives through exceptional dental care.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&h=500&fit=crop"
                  alt="Our clinic"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6"
                >
                  <div className="flex items-center space-x-3">
                    <Award className="w-10 h-10 text-accent-500" />
                    <div>
                      <div className="text-2xl font-bold">50+</div>
                      <div className="text-sm text-gray-500">Awards Won</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our <span className="text-gradient from-primary-500 to-accent-500">Story</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Founded in 2009, Demo Website began with a simple yet powerful vision: to create a dental practice where cutting-edge technology meets compassionate care. Dr. James Mitchell, our founder, believed that every patient deserves access to the highest quality dental treatment in a warm and welcoming environment.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Today, we&apos;ve grown into a comprehensive dental center with over 25 skilled professionals, state-of-the-art facilities, and a reputation for excellence that extends throughout the region. Our commitment to innovation and patient satisfaction remains at the heart of everything we do.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  '15+ Years of Excellence',
                  '25+ Dental Professionals',
                  'Latest Technology',
                  'Compassionate Care',
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-2">
                    <Check className="w-5 h-5 text-accent-500 flex-shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-white rounded-3xl p-10 shadow-lg h-full">
                <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide exceptional, patient-centered dental care that improves oral health and enhances quality of life. We are committed to using the most advanced techniques and technology while maintaining the highest standards of safety, ethics, and compassion.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-3xl p-10 shadow-lg h-full">
                <div className="w-14 h-14 bg-accent-100 rounded-2xl flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-accent-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the most trusted and innovative dental practice, recognized for clinical excellence, patient satisfaction, and community impact. We envision a world where everyone has access to beautiful, healthy smiles and the confidence that comes with them.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Core <span className="text-gradient from-primary-500 to-accent-500">Values</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center h-full"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient from-primary-500 to-accent-500">Journey</span>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200" />
            {timeline.map((item, i) => (
              <AnimatedSection key={item.year} delay={i * 0.1}>
                <div className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${i % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                    <div className="text-primary-500 font-bold text-lg mb-1">{item.year}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow-lg z-10" />
                  <div className="w-1/2" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CounterAnimation target={10000} suffix="+" label="Happy Patients" />
            <CounterAnimation target={15} suffix="+" label="Years Experience" />
            <CounterAnimation target={25} suffix="+" label="Expert Dentists" />
            <CounterAnimation target={50} suffix="+" label="Awards Won" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Experience the Difference?</h2>
            <p className="text-lg text-gray-600 mb-10">
              Join thousands of happy patients who trust Demo Website with their dental care.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center space-x-2 px-10 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full text-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
