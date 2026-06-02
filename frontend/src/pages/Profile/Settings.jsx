import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';

// ============ MOCK DATA ============
const MOCK_USER = {
    id: 1,
    userId: 1,
    fullname: 'Alex Johnson',
    email: 'alex.j@example.com',
    avatar: 'https://i.pravatar.cc/100?img=12',
    membershipLevel: 'Premium Member',
};
// ===================================

const Settings = () => {
    const { userId } = useParams();
    const user = MOCK_USER;

    // Local state for toggles
    const [emailNotif, setEmailNotif] = useState(true);
    const [pushNotif, setPushNotif] = useState(true);
    const [smsNotif, setSmsNotif] = useState(false);

    // Toggle component
    const ToggleSwitch = ({ enabled, onChange }) => (
        <button
            onClick={() => onChange(!enabled)}
            className={`w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${
                enabled ? 'bg-[#EA4B48]' : 'bg-gray-200'
            }`}
        >
            <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transform transition-transform duration-300 ${
                    enabled ? 'translate-x-6.5 left-0.5' : 'translate-x-0.5 left-0'
                }`}
            ></div>
        </button>
    );

    return (
    <div className="bg-[#FDF3E9] min-h-screen p-8 space-y-8 font-sans text-gray-800">
        <div className="flex gap-8 items-start">
            {/* Left Sidebar */}
            <Sidebar user={user} fullname={user?.fullname} />

            {/* Main Content Area */}
            <main className="flex-1 space-y-8 min-w-0">

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Settings</h1>
                        <p className="text-gray-500 text-sm">Manage your account preferences, security, and notification settings.</p>
                    </div>

                    <div className="space-y-6">

                        {/* ===== ACCOUNT SETTINGS ===== */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_2px_15px_rgb(0,0,0,0.03)] border border-gray-50">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="text-[#EA4B48]">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Account Settings</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Email */}
                                <div>
                                    <p className="text-xs font-bold text-gray-900 mb-2">Email Address</p>
                                    <div className="flex items-center justify-between bg-[#FAF8F5] rounded-xl px-5 py-4 border border-gray-100">
                                        <span className="text-sm text-gray-700">{user.email}</span>
                                        <button className="text-[#EA4B48] text-[11px] font-bold tracking-widest uppercase hover:underline">Update</button>
                                    </div>
                                </div>
                                {/* Phone */}
                                <div>
                                    <p className="text-xs font-bold text-gray-900 mb-2">Phone Number</p>
                                    <div className="flex items-center justify-between bg-[#FAF8F5] rounded-xl px-5 py-4 border border-gray-100">
                                        <span className="text-sm text-gray-700">+1 (555) 000-1234</span>
                                        <button className="text-[#EA4B48] text-[11px] font-bold tracking-widest uppercase hover:underline">Update</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ===== SECURITY ===== */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_2px_15px_rgb(0,0,0,0.03)] border border-gray-50">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="text-[#EA4B48]">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Security</h2>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#FAF8F5] rounded-2xl p-5 border border-gray-100 gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#FFF4E5] rounded-full flex items-center justify-center text-orange-500 flex-shrink-0">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-gray-900">Password</h3>
                                        <p className="text-xs text-gray-500 mt-0.5">Last changed 3 months ago</p>
                                    </div>
                                </div>
                                <button className="bg-[#EA4B48] hover:bg-[#d63a37] text-white text-sm font-bold px-6 py-2.5 rounded-full transition-colors shadow-sm">
                                    Change Password
                                </button>
                            </div>
                        </div>

                        {/* ===== NOTIFICATION PREFERENCES ===== */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_2px_15px_rgb(0,0,0,0.03)] border border-gray-50">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="text-[#EA4B48]">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Notification Preferences</h2>
                            </div>

                            <div className="space-y-4">
                                {/* Email Notif */}
                                <div className="flex items-center justify-between bg-[#FAF8F5] rounded-2xl p-5 border border-gray-100">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-0.5 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900">Email Notifications</h3>
                                            <p className="text-[11px] text-gray-500 mt-1">Promotions, order updates, and newsletters</p>
                                        </div>
                                    </div>
                                    <ToggleSwitch enabled={emailNotif} onChange={setEmailNotif} />
                                </div>

                                {/* Push Notif */}
                                <div className="flex items-center justify-between bg-[#FAF8F5] rounded-2xl p-5 border border-gray-100">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-0.5 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900">Push Notifications</h3>
                                            <p className="text-[11px] text-gray-500 mt-1">Real-time alerts on your mobile device</p>
                                        </div>
                                    </div>
                                    <ToggleSwitch enabled={pushNotif} onChange={setPushNotif} />
                                </div>

                                {/* SMS Notif */}
                                <div className="flex items-center justify-between bg-[#FAF8F5] rounded-2xl p-5 border border-gray-100">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-0.5 text-gray-400">
                                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900">SMS Notifications</h3>
                                            <p className="text-[11px] text-gray-500 mt-1">Order delivery updates via text</p>
                                        </div>
                                    </div>
                                    <ToggleSwitch enabled={smsNotif} onChange={setSmsNotif} />
                                </div>
                            </div>
                        </div>

                        {/* ===== LANGUAGE & REGION ===== */}
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_2px_15px_rgb(0,0,0,0.03)] border border-gray-50">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="text-[#EA4B48]">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Language & Region</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Language */}
                                <div>
                                    <p className="text-xs font-bold text-gray-900 mb-2">Preferred Language</p>
                                    <div className="relative">
                                        <select className="w-full bg-[#FAF8F5] border border-gray-100 text-gray-700 text-sm rounded-xl px-5 py-4 appearance-none focus:outline-none focus:ring-1 focus:ring-[#EA4B48] focus:border-[#EA4B48] cursor-pointer">
                                            <option value="en-US">English (US)</option>
                                            <option value="vi-VN">Tiếng Việt</option>
                                            <option value="fr-FR">Français</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                {/* Currency */}
                                <div>
                                    <p className="text-xs font-bold text-gray-900 mb-2">Currency</p>
                                    <div className="relative">
                                        <select className="w-full bg-[#FAF8F5] border border-gray-100 text-gray-700 text-sm rounded-xl px-5 py-4 appearance-none focus:outline-none focus:ring-1 focus:ring-[#EA4B48] focus:border-[#EA4B48] cursor-pointer">
                                            <option value="USD">USD ($)</option>
                                            <option value="VND">VND (₫)</option>
                                            <option value="EUR">EUR (€)</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-400">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-end gap-4 mt-8 pt-6">
                            <button className="px-6 py-3 text-gray-600 font-bold text-sm bg-white hover:bg-gray-50 border border-gray-200 rounded-full transition-colors">
                                Discard Changes
                            </button>
                            <button className="px-6 py-3 text-white font-bold text-sm bg-gradient-to-r from-[#EF5350] to-[#E53935] hover:from-[#E53935] hover:to-[#D32F2F] shadow-sm rounded-full transition-colors">
                                Save Changes
                            </button>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Settings;
