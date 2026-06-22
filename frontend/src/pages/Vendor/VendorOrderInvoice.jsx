import React from 'react';
import {
    FiPrinter, FiDownload, FiShare2, FiFileText,
    FiCheckCircle, FiLifeBuoy, FiGlobe, FiShield
, FiUser, FiLogOut } from 'react-icons/fi';

const VendorOrderInvoice = () => {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-[#F5F5F5] font-sans text-gray-800 py-10 flex justify-center">

            {/* Invoice Container */}
            <div className="w-full max-w-4xl bg-white shadow-xl shadow-gray-200/50 rounded-lg overflow-hidden flex flex-col">

                {/* Top Actions Bar (Hidden in print) */}
                <div className="px-10 py-6 border-b border-gray-100 flex justify-between items-center print:hidden">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#F25C05] rounded-xl flex items-center justify-center text-white font-bold text-xl">
                            Q
                        </div>
                        <h1 className="font-extrabold text-2xl text-gray-900 tracking-tight">QShop</h1>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold">
                        <button onClick={handlePrint} className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors">
                            <FiPrinter size={16} />
                            Print
                        </button>
                        <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors">
                            <FiDownload size={16} />
                            Download
                        </button>
                        <button className="bg-[#F25C05] hover:bg-[#e05404] text-white py-2.5 px-5 rounded-lg flex items-center gap-2 transition-colors shadow-md shadow-orange-200">
                            <FiShare2 size={16} />
                            Share
                        </button>
                    </div>
                </div>

                <div className="p-10 flex-1">
                    {/* Invoice Header */}
                    <div className="flex justify-between items-start mb-10">
                        <div className="flex items-start gap-6">
                            <div className="w-20 h-20 bg-[#FFEFE5] rounded-2xl flex items-center justify-center text-[#F25C05]">
                                <FiFileText size={32} />
                            </div>
                            <div>
                                <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Invoice #INV-2023-8942</h2>
                                <p className="text-sm font-bold text-gray-500 mb-1">Order ID: <span className="text-[#F25C05]">QSP-99281</span></p>
                                <p className="text-sm text-gray-500 font-medium">Issued on October 24, 2023</p>
                            </div>
                        </div>
                        <div className="bg-[#E6F4EA] text-[#137333] px-3 py-1.5 rounded-full text-xs font-black tracking-widest flex items-center gap-1.5">
                            <FiCheckCircle size={14} strokeWidth={3} />
                            PAID
                        </div>
                    </div>

                    {/* Address Blocks */}
                    <div className="grid grid-cols-2 gap-6 mb-12">
                        <div className="bg-[#F8F9FA] rounded-2xl p-6">
                            <h4 className="text-[10px] font-black text-[#F25C05] uppercase tracking-widest mb-4">Seller Details</h4>
                            <h3 className="font-extrabold text-gray-900 mb-2">QShop Marketplace</h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                123 Tech Avenue<br />
                                Silicon Valley, CA 94025<br />
                                United States
                            </p>
                            <p className="text-sm font-bold text-[#F25C05]">contact@qshop.com</p>
                        </div>
                        <div className="bg-[#F8F9FA] rounded-2xl p-6">
                            <h4 className="text-[10px] font-black text-[#F25C05] uppercase tracking-widest mb-4">Bill To</h4>
                            <h3 className="font-extrabold text-gray-900 mb-2">Sarah Jenkins</h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                456 Fashion Lane, Apartment 4B<br />
                                Brooklyn, NY 11201<br />
                                United States
                            </p>
                            <p className="text-sm font-bold text-gray-900">sarah.j@example.com</p>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="mb-12">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-6 h-6 bg-[#F25C05] text-white rounded flex items-center justify-center">
                                <FiFileText size={12} />
                            </div>
                            <h3 className="text-lg font-extrabold text-gray-900">Order Items</h3>
                        </div>

                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-y border-gray-200">
                                    <th className="py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest w-2/5">Product</th>
                                    <th className="py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">SKU</th>
                                    <th className="py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Qty</th>
                                    <th className="py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Unit Price</th>
                                    <th className="py-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-100">
                                    <td className="py-6 pr-4">
                                        <p className="font-extrabold text-gray-900 text-sm mb-1">Performance Sport Runners</p>
                                        <p className="text-[11px] text-gray-500">Color: Midnight Black, Size: 10</p>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm text-gray-500 italic">SKU-PSR-01</span>
                                    </td>
                                    <td className="py-6 text-center">
                                        <span className="text-sm font-bold text-gray-900">1</span>
                                    </td>
                                    <td className="py-6 text-right text-sm text-gray-500">$120.00</td>
                                    <td className="py-6 text-right text-sm font-extrabold text-gray-900">$120.00</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-6 pr-4">
                                        <p className="font-extrabold text-gray-900 text-sm mb-1">Zenith Smart Watch S2</p>
                                        <p className="text-[11px] text-gray-500">Edition: Titanium Silver</p>
                                    </td>
                                    <td className="py-6">
                                        <span className="text-sm text-gray-500 italic">SKU-ZSW-S2</span>
                                    </td>
                                    <td className="py-6 text-center">
                                        <span className="text-sm font-bold text-gray-900">1</span>
                                    </td>
                                    <td className="py-6 text-right text-sm text-gray-500">$299.00</td>
                                    <td className="py-6 text-right text-sm font-extrabold text-gray-900">$299.00</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Bottom Section */}
                    <div className="grid grid-cols-2 gap-12">
                        {/* Note */}
                        <div>
                            <div className="border border-dashed border-gray-300 rounded-2xl p-6">
                                <h4 className="font-extrabold text-gray-900 mb-2 text-sm">Note:</h4>
                                <p className="text-[13px] text-gray-500 italic leading-relaxed">
                                    Items are eligible for return within 30 days of receipt. Please ensure the original packaging is intact. If you have any questions regarding this invoice, please reach out to our support team.
                                </p>
                            </div>
                        </div>

                        {/* Totals */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-medium text-gray-500">Subtotal</span>
                                <span className="font-bold text-gray-900">$419.00</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-medium text-gray-500">Tax (8.5%)</span>
                                <span className="font-bold text-gray-900">$35.61</span>
                            </div>
                            <div className="flex justify-between items-center text-sm pb-4 border-b border-gray-100">
                                <span className="font-medium text-gray-500">Shipping</span>
                                <span className="font-black text-[#137333]">FREE</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="font-extrabold text-gray-900">GRAND TOTAL</span>
                                <span className="text-2xl font-black text-[#F25C05]">$454.61</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-[#F8F9FA] p-8 text-center mt-auto print:bg-transparent print:p-4">
                    <h3 className="font-extrabold text-gray-900 mb-1">Thank you for your purchase!</h3>
                    <p className="text-sm text-gray-500 mb-6">We hope you enjoy your new tech and fashion essentials.</p>

                    <div className="flex justify-center items-center gap-8 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        <div className="flex items-center gap-1.5 hover:text-gray-600 transition-colors cursor-pointer">
                            <FiLifeBuoy size={14} />
                            SUPPORT.QSHOP.COM
                        </div>
                        <div className="flex items-center gap-1.5 hover:text-gray-600 transition-colors cursor-pointer">
                            <FiGlobe size={14} />
                            WWW.QSHOP.COM
                        </div>
                        <div className="flex items-center gap-1.5 hover:text-gray-600 transition-colors cursor-pointer">
                            <FiShield size={14} />
                            RETURN POLICY
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default VendorOrderInvoice;