import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card, Input, Button } from '../components/ui';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <MainLayout>
      <div className="bg-slate-50 py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Contact Support</h1>
          <p className="text-lg text-slate-600">
            Need help integrating our biometric system in your hospital? Or have a privacy question? We're here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            <Card className="flex flex-col items-center sm:items-start text-center sm:text-left p-6 space-y-4">
              <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Email Us</h3>
                <p className="text-sm text-slate-600 mt-1">support@biovita-hacks.com</p>
              </div>
            </Card>

            <Card className="flex flex-col items-center sm:items-start text-center sm:text-left p-6 space-y-4">
              <div className="h-10 w-10 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Headquarters</h3>
                <p className="text-sm text-slate-600 mt-1">10X Hackathon Arena,<br/>Tech Park, Bangalore 560100</p>
              </div>
            </Card>
          </div>

          <Card className="lg:col-span-2 p-8 shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>
              <Input label="Email Address" type="email" placeholder="john@example.com" />
              
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Message</label>
                <textarea 
                  className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 h-32 resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <Button className="w-full sm:w-auto px-8 py-3">Send Message</Button>
            </form>
          </Card>
        </div>

      </div>
    </MainLayout>
  );
}
