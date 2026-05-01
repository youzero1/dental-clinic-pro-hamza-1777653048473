'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';
import Link from 'next/link';
import { Star, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Patient since 2019',
    text: 'The team at Demo Website transformed my smile completely. I went from being self-conscious to smiling confidently every day. The veneers look incredibly natural, and the entire process was smoother than I ever imagined.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    treatment: 'Cosmetic Dentistry',
  },
  {
    name: 'Michael Chen',
    role: 'Patient since 2020',
    text: 'I was terrified of dentists until I came here. The staff is incredibly gentle and understanding. They took the time to explain every step and made sure I was comfortable throughout. I actually look forward to my visits now!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    treatment: 'General Dentistry',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Patient since 2021',
    text: 'From routine cleanings to my recent implant surgery, every experience has been exceptional. The technology they use is state-of-the-art, and the results speak for themselves. My new implant looks and feels completely natural.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    treatment: 'Dental Implants',
  },
  {
    name: 'James Wilson',
    role: 'Patient since 2018',
    text: 'My daughter was so nervous about getting braces, but Dr. Chen made the experience fun and stress-free. The results are amazing, and we could not be happier with the care she received throughout the entire process.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    treatment: 'Orthodontics',
  },
  {
    name: 'Olivia Martinez',
    role: 'Patient since 2022',
    text: 'I had a dental emergency on a Saturday and they got me in within the hour. The pain relief was immediate, and the follow-up care was outstanding. This team truly goes above and beyond for their patients.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    treatment: 'Emergency Care',
  },
  {
    name: 'Robert Kim',
    role: 'Patient since 2020',
    text: 'The teeth whitening treatment exceeded all my expectations. My teeth are several shades whiter, and the results have lasted for months. The staff provided excellent aftercare instructions and follow-up.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    treatment: 'Teeth Whitening',
  },
  {
    name: 'Amanda Brooks',
    role: 'Patient since 2019',
    text: 'As someone with severe dental anxiety, finding Demo Website was life-changing. The sedation options and the calming atmosphere made it possible for me to finally get the dental care I needed.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    treatment: 'General Dentistry',
  },
  {
    name: 'David Thompson',
    role: 'Patient since 2021',
    text: 'The Invisalign treatment here was phenomenal. The team monitored my progress closely, and the results were better than I hoped. My smile has never looked better, and I did not have to deal with traditional braces.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    treatment: 'Orthodontics',
  },
  {
    name: 'Jennifer Lee',
    role: 'Patient since 2023',
    text: 'My whole family comes here, from my 4-year-old to my 75-year-old mother. They provide excellent care for all ages. The pediatric team is especially wonderful with children.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face',
    treatment: 'Pediatric Dentistry',
  },
];

export default function TestimonialsPage() {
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
            Patient <span className="text-gradient from-primary-400 to-accent-400">Testimonials</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/80 max-w-3xl mx-auto"
          >
            Hear from our patients about their experiences and the beautiful smiles we&apos;ve helped create.
          </motion.p>
        </div>
      </section>

      {/* Overall Rating */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-3xl p-10 text-center">
              <div className="flex justify-center space-x-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">4.9 out of 5</div>
              <p className="text-gray-600">Based on 500+ patient reviews</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-100"
                >
                  <Quote className="w-10 h-10 text-primary-200 mb-4" />
                  <div className="flex space-x-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">&ldquo;{t.text}&rdquo;</p>
                  <div className="inline-flex items-center bg-primary-50 rounded-full px-3 py-1 mb-4 self-start">
                    <span className="text-primary-600 text-xs font-medium">{t.treatment}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{t.name}</div>
                      <div className="text-sm text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Join Our Happy Patients?</h2>
            <p className="text-xl text-white/80 mb-10">
              Experience the care that our patients love. Book your first appointment today.
            </p>
            <Link
              href="/book"
              className="inline-flex items-center space-x-2 px-10 py-4 bg-white text-primary-600 rounded-full text-lg font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105"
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
