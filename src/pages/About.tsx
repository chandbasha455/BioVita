import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card } from '../components/ui';

export default function About() {
  const team = [
    { name: 'Alex Johnson', role: 'Full Stack Engineer', image: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=0D8ABC&color=fff' },
    { name: 'Sam Rivera', role: 'AI / ML Specialist', image: 'https://ui-avatars.com/api/?name=Sam+Rivera&background=F7941D&color=fff' },
    { name: 'Priya Mehta', role: 'Product Designer', image: 'https://ui-avatars.com/api/?name=Priya+Mehta&background=8A2BE2&color=fff' }
  ];

  return (
    <MainLayout>
      <div className="bg-slate-50 py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">About BioVita</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Born out of a hackathon, BioVita's mission is to eliminate crucial delays during the golden hour of medical emergencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The Problem</h2>
            <p className="text-slate-600 leading-relaxed">
              When an unconscious patient arrives at the emergency room, doctors face a critical blind spot. Without identification, they lack access to vital medical history, allergies, and blood types. This delays treatment and increases risk of fatal drug interactions. Every minute lost reduces the chance of survival.
            </p>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">The Solution</h2>
            <p className="text-slate-600 leading-relaxed">
              BioVita aims to solve this by providing an AI-powered dual-biometric identification system. Using either facial recognition or fingerprints, emergency responders can instantly pull up a secure, life-saving medical profile within seconds. The system operates on strong encrypted infrastructure ensuring privacy while optimizing for zero-latency retrieval.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-slate-900">Meet the Team</h2>
          <p className="mt-4 text-slate-600">The developers behind BioVita.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <Card key={i} className="flex flex-col items-center text-center p-8">
              <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mb-4 ring-4 ring-slate-100" />
              <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
              <p className="text-sm font-medium text-primary-600 mt-1">{member.role}</p>
            </Card>
          ))}
        </div>

      </div>
    </MainLayout>
  );
}
