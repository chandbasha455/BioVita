import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui';
import { Users, Building2, Activity, ShieldAlert, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AdminPanel() {
  const stats = [
    { title: 'Total Registered Citizens', value: '1.2M', trend: '+12.5%', isUp: true, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Hospitals Connected', value: '450', trend: '+5.2%', isUp: true, icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Emergency Cases Handled', value: '28.4k', trend: '+18.1%', isUp: true, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Active System Alerts', value: '3', trend: '-2.4%', isUp: false, icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <DashboardLayout isAdmin={true}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900">Admin Overview</h1>
          <p className="text-sm text-slate-600">System metrics and platform status.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${stat.isUp ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'}`}>
                  {stat.isUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.trend}
                </span>
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Activity Table */}
        <Card className="col-span-full">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Recent API Access Logs</h3>
            <button className="text-sm font-medium text-primary-600 hover:text-primary-700">View All Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-y border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Timestamp</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                  <th className="px-6 py-3 font-medium">Hospital ID</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { time: '2 mins ago', action: 'Biometric Search (Face)', hospital: 'HSP-0842 • City General', status: 'Success' },
                  { time: '15 mins ago', action: 'Biometric Search (Face)', hospital: 'HSP-0112 • Metro Care', status: 'Success' },
                  { time: '42 mins ago', action: 'Profile Registration', hospital: 'System Portal', status: 'Success' },
                  { time: '1 hour ago', action: 'Biometric Search (Fingerprint)', hospital: 'HSP-0994 • County Hospital', status: 'Failed (No Match)' },
                  { time: '3 hours ago', action: 'Emergency Contact Alert Sent', hospital: 'HSP-0842 • City General', status: 'Success' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-slate-500">{row.time}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{row.action}</td>
                    <td className="px-6 py-4 text-slate-600">{row.hospital}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        row.status === 'Success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
