'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';
import {
  Sparkles,
  Shield,
  Heart,
  Star,
  Zap,
  Sun,
  Stethoscope,
  Baby,
  ArrowRight,
  Check,
} from 'lucide-react';

const services = [
  {
    icon: Shield,
    title: 'General Dentistry',
    description: 'Comprehensive dental care including routine exams, cleanings, fillings, and preventive treatments to maintain your oral health.',
    features: ['Dental Exams & Cleanings', 'Fillings & Restorations', 'Gum Disease Treatment', 'Root Canal Therapy'],
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with our advanced cosmetic procedures designed to enhance the appearance of your teeth.',
    features: ['Porcelain Veneers', 'Dental Bonding', 'Smile Makeovers', 'Gum Contouring'],
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Heart,
    title: 'Orthodontics',
    description: 'Straighten your teeth and correct bite issues with modern orthodontic solutions for all ages.',
    features: ['Traditional Braces', 'Clear Aligners', 'Retainers', 'Bite Correction'],
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: Star,
    title: 'Dental Implants',
    description: 'Replace missing teeth with permanent, natural-looking implants that function just like real teeth.',
    features: ['Single Tooth Implants', 'Implant Bridges', 'All-on-4 Implants', 'Bone Grafting'],
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Sun,
    title: 'Teeth Whitening',
    description: 'Brighten your smile with professional whitening treatments that deliver dramatic, lasting results.',
    features: ['In-Office Whitening', 'Take-Home Kits', 'Laser Whitening', 'Maintenance Plans'],
    image: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?w=600&h=400&fit=crop',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Zap,
    title: 'Emergency Care',
    description: 'Immediate dental care for urgent situations including toothaches, broken teeth, and dental trauma.',
    features: ['Same-Day Appointments', 'Toothache Relief', 'Broken Tooth Repair', 'Emergency Extractions'],
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description: 'Gentle, fun dental care specifically designed for children from infancy through adolescence.',
    features: ['Child-Friendly Environment', 'Preventive Care', 'Dental Sealants', 'Fluoride Treatments'],
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Stethoscope,
    title: 'Periodontics',
    description: 'Specialized treatment for gum disease and conditions affecting the supporting structures of teeth.',
    features: ['Deep Cleaning', 'Gum Surgery', 'Gum Grafting', 'Periodontal Maintenance'],
    image: 'https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?w=600&h=400&fit=crop',
    color: 'from-teal-500 to-teal-600',
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&h=600&fit=crop"
            alt="Services background"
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
            Our <span className="text-gradient from-primary-400 to-accent-400">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Comprehensive dental solutions tailored to your unique needs, delivered with expertise and care.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, i) => (
              <AnimatedSection key={service.title}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20`} />
                    </motion.div>
                  </div>
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center space-x-2">
                          <Check className="w-5 h-5 text-accent-500 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/book"
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <span>Book This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">Not Sure Which Service You Need?</h2>
            <p className="text-xl text-white/80 mb-10">
              Book a consultation and our experts will create a personalized treatment plan for you.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center space-x-2 px-10 py-4 bg-white text-primary-600 rounded-full text-lg font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </main>
  );
}
