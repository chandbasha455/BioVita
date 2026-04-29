import React, { useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card, Button, Badge } from '../components/ui';
import { Camera, Fingerprint, Search, UploadCloud, Phone, AlertOctagon, Download, Activity, Heart, Contact2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function EmergencyDashboard() {
  const [searchState, setSearchState] = useState<'idle' | 'scanning' | 'found'>('idle');

  const startScan = () => {
    setSearchState('scanning');
    setTimeout(() => {
      setSearchState('found');
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Area */}
        <div>
           <h1 className="text-2xl font-bold font-display text-slate-900">Emergency Search</h1>
           <p className="text-sm text-slate-600">Scan biometrics to immediately pull patient medical profiles.</p>
        </div>

        {searchState !== 'found' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Search Methods */}
            <Card className="flex flex-col items-center justify-center p-8 border-2 border-slate-200 border-dashed hover:border-primary-400 hover:bg-primary-50 transition-colors cursor-pointer group" onClick={startScan}>
              <div className="h-16 w-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Camera className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-slate-900">Scan Face</h3>
              <p className="text-xs text-slate-500 text-center mt-2">Use device camera to identify</p>
            </Card>

            <Card className="flex flex-col items-center justify-center p-8 border-2 border-slate-200 border-dashed hover:border-accent-400 hover:bg-accent-50 transition-colors cursor-pointer group" onClick={startScan}>
               <div className="h-16 w-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Fingerprint className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-slate-900">Scan Fingerprint</h3>
              <p className="text-xs text-slate-500 text-center mt-2">Connecting to external scanner</p>
            </Card>

            <Card className="flex flex-col items-center justify-center p-8 border-2 border-slate-200 border-dashed hover:border-slate-400 hover:bg-slate-50 transition-colors cursor-pointer group">
               <div className="h-16 w-16 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-slate-900">Upload Photo</h3>
              <p className="text-xs text-slate-500 text-center mt-2">Upload a clear photo to match</p>
            </Card>

            <Card className="flex flex-col items-center justify-center p-8 border-2 border-slate-200 border-dashed hover:border-emerald-400 hover:bg-emerald-50 transition-colors cursor-pointer group">
               <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="font-semibold text-slate-900">Search by ID</h3>
              <p className="text-xs text-slate-500 text-center mt-2">National ID or Registry ID number</p>
            </Card>
          </div>
        ) : null}

        {searchState === 'scanning' && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24"
          >
             <div className="relative w-32 h-32 mb-6">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <Fingerprint className="h-10 w-10 text-primary-500" />
                </div>
             </div>
             <h3 className="text-xl font-medium text-slate-900">Matching Biometrics...</h3>
             <p className="text-slate-500">Querying central health database</p>
          </motion.div>
        )}

        {searchState === 'found' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Status Panel */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
               <div className="flex items-center space-x-3">
                 <Badge variant="warning" className="px-3 py-1 flex items-center space-x-1 uppercase tracking-wider text-[10px]">
                   <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                   <span>Critical Condition</span>
                 </Badge>
                 <span className="text-xs text-slate-500 font-medium">Last Access: Just Now</span>
               </div>
               <div className="flex space-x-3">
                  <Button variant="outline" size="sm" onClick={() => setSearchState('idle')}>New Search</Button>
                  <Button variant="danger" size="sm" className="hidden sm:flex">
                     <AlertOctagon className="w-4 h-4 mr-2" /> Send Hospital Alert
                  </Button>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Identity Card */}
               <Card className="col-span-1 border-t-4 border-t-primary-500">
                  <div className="flex flex-col items-center text-center">
                     <div className="w-24 h-24 bg-slate-200 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md">
                        <img src="https://ui-avatars.com/api/?name=Jane+Doe&background=c7d2fe&color=3730a3&size=200" alt="Patient" className="w-full h-full object-cover" />
                     </div>
                     <h2 className="text-2xl font-bold text-slate-900">Jane Doe</h2>
                     <p className="text-slate-500 text-sm">Age: 34 • Female</p>
                     
                     <div className="mt-6 w-full flex justify-between bg-red-50 rounded-lg p-4 border border-red-100">
                       <span className="text-red-800 font-medium">Blood Group</span>
                       <span className="text-red-700 font-bold text-xl drop-shadow-sm">AB+</span>
                     </div>
                  </div>
               </Card>

               {/* Medical Info */}
               <Card className="col-span-1 lg:col-span-2">
                 <h3 className="text-lg font-semibold flex items-center mb-6 border-b border-slate-100 pb-2">
                   <Activity className="w-5 h-5 mr-2 text-primary-500" />
                   Medical Profile
                 </h3>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                   <div>
                     <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
                       <AlertOctagon className="w-4 h-4 mr-2 text-red-500" /> Allergies
                     </h4>
                     <ul className="space-y-2">
                       <li className="bg-red-50 text-red-700 px-3 py-2 rounded-md text-sm font-medium border border-red-100">Penicillin (Severe)</li>
                       <li className="bg-orange-50 text-orange-700 px-3 py-2 rounded-md text-sm font-medium border border-orange-100">Latex</li>
                     </ul>
                   </div>
                   
                   <div>
                     <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">Current Medications</h4>
                     <ul className="space-y-2">
                       <li className="bg-slate-50 text-slate-700 px-3 py-2 rounded-md text-sm border border-slate-100">Lisinopril 10mg (Daily)</li>
                       <li className="bg-slate-50 text-slate-700 px-3 py-2 rounded-md text-sm border border-slate-100">Albuterol Inhaler (As needed)</li>
                     </ul>
                   </div>

                   <div className="sm:col-span-2">
                     <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3 flex items-center">
                       <Heart className="w-4 h-4 mr-2 text-primary-500" /> Conditions & Surgeries
                     </h4>
                     <div className="bg-primary-50/50 p-4 rounded-xl border border-primary-100">
                       <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                         <li>Appendectomy (2015)</li>
                         <li>Asthma (Diagnosed 2010)</li>
                         <li>Registered Organ Donor</li>
                       </ul>
                     </div>
                   </div>
                 </div>
               </Card>

               {/* Emergency Contact */}
               <Card className="col-span-1 lg:col-span-3 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-transparent">
                  <div className="flex flex-col md:flex-row items-center justify-between">
                     <div className="flex items-center mb-4 md:mb-0">
                       <Contact2 className="w-10 h-10 text-primary-400 mr-4" />
                       <div>
                         <h4 className="text-sm text-slate-400 font-medium">Primary Emergency Contact</h4>
                         <p className="text-xl font-semibold">Robert Doe</p>
                         <p className="text-sm text-slate-300">Relationship: Spouse</p>
                       </div>
                     </div>
                     <div className="flex space-x-3">
                       <Button variant="secondary" className="bg-white text-slate-900 hover:bg-slate-100 shadow-xl">
                          <Phone className="w-4 h-4 mr-2" /> Call +1 (555) 0192
                       </Button>
                       <Button variant="primary" className="bg-blue-600 hover:bg-blue-700 border-none">
                         <Download className="w-4 h-4 mr-2" /> Download Report
                       </Button>
                     </div>
                  </div>
               </Card>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
