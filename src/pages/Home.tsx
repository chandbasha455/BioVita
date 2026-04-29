import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { MainLayout } from '../components/layout/MainLayout';
import { ShieldCheck, Fingerprint, Activity, Clock, ChevronRight, CheckCircle2, UserCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 md:pt-24 pb-32">
        <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-primary-50/50 to-transparent"></div>
        
        {/* Abstract background shapes */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 block"></div>
        <div className="absolute top-32 -left-24 w-72 h-72 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 block"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            
            {/* Hero Text */}
            <div className="sm:text-center md:mx-auto lg:col-span-6 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center space-x-2 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-600 mb-6">
                  <span className="flex h-2 w-2 rounded-full bg-primary-600 animate-pulse"></span>
                  <span>Dual Biometric System Live</span>
                </div>
                <h1 className="text-4xl font-display font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:leading-[1.1]">
                  Emergency Care Starts With <span className="text-gradient">Instant Identity</span>
                </h1>
                <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl sm:mx-auto lg:mx-0">
                  Retrieve vital medical records—blood group, allergies, medications, and emergency contacts—in seconds using only face or fingerprint recognition.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <Link to="/register">
                    <Button size="lg" className="w-full sm:w-auto overflow-hidden group">
                      Register as Citizen
                      <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 backdrop-blur shadow-sm">
                      Doctor Login
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Hero Visualization */}
            <div className="mt-16 sm:mt-24 lg:col-span-6 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="glass-panel p-2">
                  <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl relative aspect-[4/3] flex items-center justify-center border border-slate-700">
                    {/* Simulated Interface */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
                    
                    <div className="z-10 w-full px-8 flex flex-col items-center">
                      <div className="relative mb-8">
                        {/* Scan Effect */}
                        <motion.div 
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                          className="absolute left-0 right-0 h-1 bg-accent-500 shadow-[0_0_15px_rgba(6,182,212,0.8)] z-20"
                        ></motion.div>
                        <UserCircle2 className="h-32 w-32 text-slate-600" />
                        <div className="absolute inset-0 bg-primary-500/10 rounded-full animate-pulse"></div>
                      </div>
                      
                      <div className="w-64 h-32 bg-slate-800/80 rounded-lg border border-slate-600/50 p-4 relative overflow-hidden backdrop-blur-sm">
                         <div className="flex justify-between items-start mb-3">
                           <div className="h-3 w-24 bg-slate-600 rounded"></div>
                           <div className="h-4 w-8 bg-red-500/20 border border-red-500/50 rounded flex items-center justify-center">
                             <span className="text-[9px] font-bold text-red-400">O-</span>
                           </div>
                         </div>
                         <div className="space-y-2">
                           <div className="h-2 w-full bg-slate-700 rounded"></div>
                           <div className="h-2 w-4/5 bg-slate-700 rounded"></div>
                           <div className="h-2 w-3/5 bg-slate-700 rounded"></div>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 text-center divide-y md:divide-y-0 md:divide-x divide-primary-800">
            <div className="p-4">
              <p className="text-4xl font-display font-bold text-white mb-2">4.6L+</p>
              <p className="text-primary-200">Road Accidents Yearly</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-display font-bold text-accent-400 mb-2">60 Min</p>
              <p className="text-primary-200">The Golden Hour that saves lives</p>
            </div>
            <div className="p-4">
              <p className="text-4xl font-display font-bold text-white mb-2">80%</p>
              <p className="text-primary-200">Faster Treatment Decisions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900">Why BioVita?</h2>
            <p className="mt-4 text-lg text-slate-600">Built for speed, accuracy, and absolute security.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: UserCircle2, title: 'Face Recognition', desc: 'Touchless, fast matching even for unconscious patients using advanced ML models.' },
              { icon: Fingerprint, title: 'Fingerprint Access', desc: 'Failover secondary biometric layer for high-precision identification.' },
              { icon: ShieldCheck, title: 'Secure Medical Records', desc: 'End-to-end encrypted storage ensuring data privacy and compliance.' },
              { icon: Activity, title: 'Critical Action Alerts', desc: 'Immediate highlights on lethal allergies or current medication conflicts.' },
              { icon: Clock, title: 'Fast Doctor Access', desc: 'Zero login steps during an emergency scan. Results delivered in ms.' },
              { icon: CheckCircle2, title: 'Privacy Protected', desc: 'Data is strictly unlocked only via biometrics by authorized medical staff.' }
            ].map((feature, i) => (
              <Card key={i} className="group hover:-translate-y-1 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900">How It Works</h2>
            <p className="mt-4 text-lg text-slate-600">Simplicity during chaos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-100 border-t-2 border-dashed border-slate-200"></div>

            {[
              { step: '01', title: 'Citizen Registers', desc: 'User completes a one-time secure profile setup with health data and biometrics.' },
              { step: '02', title: 'Emergency Scan', desc: 'Doctor scans the patient\'s face or fingerprint using the hospital portal.' },
              { step: '03', title: 'Instant Profile', desc: 'Crucial life-saving data appears on screen immediately, guiding treatment.' },
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="h-24 w-24 rounded-full bg-white border-4 border-slate-50 shadow-xl flex items-center justify-center mb-6 relative">
                  <span className="text-2xl font-display font-bold text-primary-600">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
