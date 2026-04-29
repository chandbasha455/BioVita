import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card, Button, Input } from '../components/ui';
import { CheckCircle2, ChevronRight, ChevronLeft, Camera, Fingerprint, ShieldCheck } from 'lucide-react';

const steps = ['Personal', 'Medical', 'Emergency', 'Biometric'];

export default function CitizenRegistration() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((p) => Math.min(p + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((p) => Math.max(p - 1, 0));

  return (
    <MainLayout>
      <div className="bg-slate-50 min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-display font-bold text-slate-900">Citizen Profile Registration</h1>
            <p className="mt-2 text-slate-600">Your data is encrypted and used only for emergency healthcare access.</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 rounded-full -z-10">
                 <div 
                   className="h-full bg-primary-500 rounded-full transition-all duration-500 ease-out" 
                   style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                 />
              </div>
              {steps.map((step, idx) => (
                <div key={step} className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-colors duration-300 ${
                    idx <= currentStep ? 'bg-primary-600 text-white shadow-md' : 'bg-white border-2 border-slate-200 text-slate-400'
                  }`}>
                    {idx < currentStep ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`mt-2 text-xs font-medium ${idx <= currentStep ? 'text-primary-700' : 'text-slate-400'}`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Card className="glass-panel overflow-hidden relative">
            <div className="p-2">
              {currentStep === 0 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-xl font-semibold mb-6 flex items-center"><UserIcon className="w-5 h-5 mr-2 text-primary-500"/> Personal Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Full Name" placeholder="John Doe" />
                    <Input label="Date of Birth" type="date" />
                    <Input label="Mobile Number" placeholder="+91 XXXXX XXXXX" />
                    <Input label="Email Address" type="email" placeholder="john@example.com" />
                    <Input label="Aadhaar Number (Optional)" placeholder="XXXX XXXX XXXX" className="md:col-span-2" />
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-slate-700 block mb-1.5">Address</label>
                      <textarea 
                        className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all backdrop-blur-sm h-24 resize-none"
                        placeholder="Enter full address"
                      ></textarea>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-xl font-semibold mb-6 flex items-center"><HeartIcon className="w-5 h-5 mr-2 text-primary-500"/> Medical Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700 drop-shadow-sm">Blood Group</label>
                      <select className="flex h-11 w-full rounded-xl border border-slate-200 bg-white/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all">
                        <option value="">Select Blood Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-slate-700">Organ Donor Status</label>
                      <select className="flex h-11 w-full rounded-xl border border-slate-200 bg-white/50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all">
                        <option value="no">Not Registered</option>
                        <option value="yes">Registered Donor</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-slate-700 block mb-1.5">Allergies (Comma separated)</label>
                      <textarea className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 h-20" placeholder="E.g., Penicillin, Peanuts"></textarea>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-slate-700 block mb-1.5">Current Medications</label>
                      <textarea className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 h-20" placeholder="E.g., Metformin 500mg"></textarea>
                    </div>
                    <div className="md:col-span-2">
                       <Input label="Past Surgeries or Chronic Diseases" placeholder="Provide brief medical history" />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-xl font-semibold mb-6 flex items-center text-red-600"><PhoneIcon className="w-5 h-5 mr-2"/> Emergency Contact</h2>
                  <div className="grid grid-cols-1 gap-6">
                    <Input label="Primary Contact Name" placeholder="Jane Doe" />
                    <Input label="Contact Number" placeholder="+91 XXXXX XXXXX" />
                    <Input label="Relationship" placeholder="Spouse / Parent / Friend" />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <h2 className="text-xl font-semibold mb-2 flex items-center"><Fingerprint className="w-5 h-5 mr-2 text-primary-500"/> Biometric Identification</h2>
                  <p className="text-sm text-slate-500 mb-6 flex items-center bg-green-50 p-3 rounded-lg border border-green-100">
                    <ShieldCheck className="w-4 h-4 mr-2 text-green-600"/>
                    Biometric data is hashed and stored securely.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Face ID Section */}
                    <div className="flex flex-col items-center">
                      <div className="w-full aspect-square bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-6 relative overflow-hidden group">
                        <Camera className="w-12 h-12 text-slate-400 mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-medium text-slate-600">Capture Face ID</span>
                        <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Button variant="secondary" size="sm">Open Camera</Button>
                        </div>
                      </div>
                    </div>

                    {/* Fingerprint ID Section */}
                    <div className="flex flex-col items-center">
                      <div className="w-full aspect-square bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-6 relative group overflow-hidden">
                        <Fingerprint className="w-16 h-16 text-slate-400 mb-4 group-hover:text-primary-500 transition-colors" />
                        <span className="text-sm font-medium text-slate-600">Scan Fingerprint</span>
                        <p className="text-xs text-slate-400 text-center mt-2 px-4">Place finger on device scanner when prompted.</p>
                        <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <Button variant="secondary" size="sm">Start Scan</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
                <Button 
                  variant="ghost" 
                  onClick={prevStep} 
                  disabled={currentStep === 0}
                  className={currentStep === 0 ? 'invisible' : ''}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back
                </Button>

                <div className="flex space-x-3">
                  <Button variant="outline" className="hidden sm:flex">Save Draft</Button>
                  {currentStep < steps.length - 1 ? (
                    <Button onClick={nextStep}>
                      Next Step <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  ) : (
                    <Button variant="primary" className="bg-green-600 hover:bg-green-700 border-none">
                      Complete Registration <CheckCircle2 className="w-4 h-4 ml-1.5" />
                    </Button>
                  )}
                </div>
              </div>

            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

// Simple icons used above
const UserIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
const HeartIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
const PhoneIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
