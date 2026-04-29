import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Card, Input, Button } from '../components/ui';
import { Fingerprint, Camera, KeyRound, Building2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function DoctorLogin() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard'); // Mock login success
  };

  return (
    <MainLayout>
      <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
        <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          
          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left side: Login Form */}
            <div className="max-w-md w-full mx-auto lg:mx-0">
              <div className="text-center lg:text-left mb-8">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary-100 text-primary-600 mb-4 lg:mx-0 mx-auto">
                  <Building2 className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-display font-bold tracking-tight text-slate-900">
                  Doctor Portal Login
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Secure access for registered hospital staff.
                </p>
              </div>

              <Card className="shadow-xl shadow-primary-900/5">
                <form onSubmit={handleLogin} className="space-y-6">
                  <Input 
                    label="Hospital ID / Email Address" 
                    placeholder="Enter official email or ID" 
                    required 
                  />
                  <div className="space-y-1.5">
                    <Input 
                      type="password" 
                      label="Secure Password" 
                      placeholder="••••••••" 
                      required 
                    />
                    <div className="flex justify-end">
                      <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                        Forgot Password?
                      </a>
                    </div>
                  </div>

                  <Button type="submit" className="w-full text-base h-12">
                     Login with Credentials
                  </Button>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm font-medium leading-6">
                      <span className="bg-white px-4 text-slate-500">Or fast auth with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" type="button" className="h-12 border-slate-300 hover:bg-slate-50 text-slate-700">
                      <Fingerprint className="w-5 h-5 mr-2 text-slate-600" />
                      Fingerprint
                    </Button>
                    <Button variant="outline" type="button" className="h-12 border-slate-300 hover:bg-slate-50 text-slate-700">
                      <Camera className="w-5 h-5 mr-2 text-slate-600" />
                      Face ID
                    </Button>
                  </div>
                </form>
              </Card>
            </div>

            {/* Right side: Illustration & Context */}
            <div className="hidden lg:flex flex-col justify-center items-center">
               <div className="glass-panel w-full max-w-sm p-8 bg-gradient-to-br from-slate-900 to-slate-800 border-none relative overflow-hidden group rounded-3xl">
                  {/* Decorative blur rings */}
                  <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/30 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 -left-12 w-48 h-48 bg-accent-500/20 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                      <KeyRound className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white leading-tight">Access Emergency Medical Profiles.</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      BioVita uses military-grade encryption and two-factor device verification. Unlocking a patient's profile is logged on the auditing ledger with timestamp and doctor ID.
                    </p>
                    
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10 mt-8">
                       <ul className="space-y-3 text-sm text-slate-300">
                         <li className="flex items-center"><CheckCircle2Icon className="w-4 h-4 mr-2 text-accent-400" /> HIPAA Compliant</li>
                         <li className="flex items-center"><CheckCircle2Icon className="w-4 h-4 mr-2 text-accent-400" /> 256-bit AES Encryption</li>
                         <li className="flex items-center"><CheckCircle2Icon className="w-4 h-4 mr-2 text-accent-400" /> Immutable Audit Trails</li>
                       </ul>
                    </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </MainLayout>
  );
}

const CheckCircle2Icon = (props:any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
