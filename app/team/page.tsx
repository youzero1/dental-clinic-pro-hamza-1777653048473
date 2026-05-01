'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';
import { Award, ArrowRight } from 'lucide-react';

const team = [
  {
    name: 'Dr. James Mitchell',
    role: 'Founder & Lead Dentist',
    specialty: 'Cosmetic Dentistry',
    bio: 'With over 20 years of experience, Dr. Mitchell is a pioneer in cosmetic dentistry and has transformed thousands of smiles.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Dr. Sarah Chen',
    role: 'Orthodontist',
    specialty: 'Orthodontics & Invisalign',
    bio: 'Dr. Chen is a board-certified orthodontist specializing in Invisalign and advanced alignment techniques.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964dc31?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Dr. Michael Rodriguez',
    role: 'Oral Surgeon',
    specialty: 'Dental Implants & Surgery',
    bio: 'Specializing in dental implants and oral surgery, Dr. Rodriguez brings precision and care to every procedure.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Pediatric Dentist',
    specialty: 'Children\'s Dentistry',
    bio: 'Dr. Watson creates a fun, comfortable environment for children and has a special gift for putting young patients at ease.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Dr. David Park',
    role: 'Periodontist',
    specialty: 'Gum Health & Implants',
    bio: 'Dr. Park is an expert in periodontal health, offering advanced gum treatments and implant solutions.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=500&fit=crop&crop=face',
  },
  {
    name: 'Dr. Lisa Thompson',
    role: 'Endodontist',
    specialty: 'Root Canal Therapy',
    bio: 'Dr. Thompson specializes in pain-free root canal treatments using the latest microsurgical techniques.',
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=500&fit=crop&crop=face',
  },
];

export default function TeamPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Meet Our <span className="text-gradient from-primary-400 to-accent-400">Team</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Our team of experienced dental professionals is dedicated to providing you with the highest quality care.
          </motion.p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="inline-flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                        <Award className="w-3.5 h-3.5 text-white" />
                        <span className="text-white text-xs font-medium">{member.specialty}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-primary-600 font-medium text-sm mb-4">{member.role}</p>
                    <p className="text-gray-600 leading-relaxed">{member.bio}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Join Our Growing Team</h2>
            <p className="text-lg text-gray-600 mb-10">
              We&apos;re always looking for talented dental professionals who share our passion for excellence.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-10 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full text-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
