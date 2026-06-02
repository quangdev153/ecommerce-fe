import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { useParams } from 'react-router-dom';

// ============ MOCK DATA ============
const MOCK_USER = {
    id: 1,
    userId: 1,
    fullname: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    avatar: 'https://i.pravatar.cc/100?img=12',
};

const MOCK_CARDS = [
    {
        id: 1,
        type: 'visa',
        lastFour: '4242',
        cardHolder: 'ALEX JOHNSON',
        expires: '12/26',
        theme: 'dark', // dark card
        isDefault: true,
    },
    {
        id: 2,
        type: 'mastercard',
        lastFour: '8812',
        cardHolder: 'ALEX JOHNSON',
        expires: '08/25',
        theme: 'red', // coral/red card
        isDefault: false,
    },
];

const MOCK_WALLETS = [
    {
        id: 1,
        name: 'Momo Wallet',
        linkedTo: '09*** ***45',
        status: 'ACTIVE',
        color: '#D63384',
        logo: 'MOMO',
    },
    {
        id: 2,
        name: 'ZaloPay',
        linkedTo: 'alex.johnson@email.com',
        status: 'ACTIVE',
        color: '#0068FF',
        logo: 'ZALO',
    },
];
// ===================================

const PaymentMethods = () => {
    const { userId } = useParams();
    const [cards, setCards] = useState(MOCK_CARDS);
    const [wallets, setWallets] = useState(MOCK_WALLETS);
    const [showAddCard, setShowAddCard] = useState(false);
    const [showAddWallet, setShowAddWallet] = useState(false);
    const [newCard, setNewCard] = useState({ number: '', holder: '', expiry: '', cvv: '' });
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const user = MOCK_USER;

    // Format card number input
    const formatCardNumber = (value) => {
        const cleaned = value.replace(/\D/g, '').slice(0, 16);
        return cleaned.replace(/(.{4})/g, '$1 ').trim();
    };

    // Format expiry input
    const formatExpiry = (value) => {
        const cleaned = value.replace(/\D/g, '').slice(0, 4);
        if (cleaned.length >= 3) {
            return cleaned.slice(0, 2) + '/' + cleaned.slice(2);
        }
        return cleaned;
    };

    // Add new card (mock)
    const handleAddCard = (e) => {
        e.preventDefault();
        const lastFour = newCard.number.replace(/\s/g, '').slice(-4);
        const card = {
            id: Date.now(),
            type: newCard.number.startsWith('4') ? 'visa' : 'mastercard',
            lastFour,
            cardHolder: newCard.holder.toUpperCase(),
            expires: newCard.expiry,
            theme: cards.length % 2 === 0 ? 'dark' : 'red',
            isDefault: cards.length === 0,
        };
        setCards([...cards, card]);
        setNewCard({ number: '', holder: '', expiry: '', cvv: '' });
        setShowAddCard(false);
    };

    // Delete card (mock)
    const handleDeleteCard = (id) => {
        setCards(cards.filter(c => c.id !== id));
        setDeleteConfirm(null);
    };

    // Set default card
    const handleSetDefault = (id) => {
        setCards(cards.map(c => ({ ...c, isDefault: c.id === id })));
    };

    // Remove wallet
    const handleRemoveWallet = (id) => {
        setWallets(wallets.filter(w => w.id !== id));
    };

    return (
    <div className="bg-[#FDF3E9] min-h-screen p-8 space-y-8 font-sans text-gray-800">
        <div className="flex gap-8 items-start">
            <Sidebar user={user} fullname={user?.fullname} />

            {/* Main Content Area */}
            <main className="flex-1 space-y-8 min-w-0">

                    {/* Header */}
                    <div className="flex items-start justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Payment Methods</h1>
                            <p className="text-gray-500 text-sm">Manage your cards and digital wallets for faster checkout.</p>
                        </div>
                        <button
                            onClick={() => setShowAddCard(true)}
                            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center gap-2 shadow-sm shadow-orange-200 hover:shadow-md hover:scale-[1.02] active:scale-95 flex-shrink-0"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                            Add New Method
                        </button>
                    </div>

                    {/* ===== SAVED CARDS ===== */}
                    <div className="mb-10">
                        <div className="flex items-center gap-3 mb-5">
                            <h2 className="text-lg font-extrabold text-gray-900">Saved Cards</h2>
                            <span className="bg-emerald-100 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full tracking-wide">
                                {cards.length} CARDS
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {cards.map((card) => (
                                <div
                                    key={card.id}
                                    className={`relative rounded-2xl p-6 h-[200px] flex flex-col justify-between overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                                        card.theme === 'dark'
                                            ? 'bg-gradient-to-br from-[#1a2332] via-[#2d3748] to-[#1a2332] text-white'
                                            : 'bg-gradient-to-br from-[#F97068] via-[#FF8A80] to-[#F97068] text-white'
                                    }`}
                                >
                                    {/* Card pattern overlay */}
                                    <div className="absolute inset-0 opacity-10">
                                        <div className="absolute top-[-20%] right-[-10%] w-48 h-48 rounded-full border-[30px] border-white/20"></div>
                                        <div className="absolute bottom-[-30%] left-[-10%] w-56 h-56 rounded-full border-[25px] border-white/10"></div>
                                    </div>

                                    {/* Top Row: Chip + Card type icon */}
                                    <div className="relative z-10 flex items-center justify-between">
                                        {/* Chip */}
                                        <div className={`w-10 h-8 rounded-md flex items-center justify-center ${
                                            card.theme === 'dark' ? 'bg-gray-600' : 'bg-white/30'
                                        }`}>
                                            <svg className="w-6 h-5 text-white/80" viewBox="0 0 24 18" fill="currentColor">
                                                <rect x="0" y="0" width="24" height="18" rx="3" fill="currentColor" opacity="0.3" />
                                                <line x1="0" y1="6" x2="24" y2="6" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                                <line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                                <line x1="12" y1="0" x2="12" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                                            </svg>
                                        </div>

                                        {/* Card brand icon / Toggle */}
                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                                            card.theme === 'dark' ? 'bg-white/10' : 'bg-white/20'
                                        }`}>
                                            {card.type === 'visa' ? (
                                                <svg className="w-5 h-5 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" />
                                                </svg>
                                            ) : (
                                                <div className="flex">
                                                    <div className="w-4 h-4 rounded-full bg-white/40 -mr-1.5"></div>
                                                    <div className="w-4 h-4 rounded-full bg-white/25"></div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Card Number */}
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-4 text-lg tracking-[0.2em] font-mono">
                                            <span className="flex gap-1">
                                                {'••••'.split('').map((d, i) => (
                                                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block"></span>
                                                ))}
                                            </span>
                                            <span className="flex gap-1">
                                                {'••••'.split('').map((d, i) => (
                                                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block"></span>
                                                ))}
                                            </span>
                                            <span className="flex gap-1">
                                                {'••••'.split('').map((d, i) => (
                                                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-white/70 inline-block"></span>
                                                ))}
                                            </span>
                                            <span className="font-bold tracking-[0.15em]">{card.lastFour}</span>
                                        </div>
                                    </div>

                                    {/* Bottom Row: Holder + Expiry */}
                                    <div className="relative z-10 flex items-end justify-between">
                                        <div>
                                            <p className="text-[10px] text-white/50 font-bold tracking-wider uppercase mb-0.5">Card Holder</p>
                                            <p className="text-sm font-bold tracking-wide">{card.cardHolder}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-white/50 font-bold tracking-wider uppercase mb-0.5">Expires</p>
                                            <p className="text-sm font-bold">{card.expires}</p>
                                        </div>
                                    </div>

                                    {/* Hover actions overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3 rounded-2xl z-20">
                                        {!card.isDefault && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleSetDefault(card.id); }}
                                                className="bg-white text-gray-800 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors"
                                            >
                                                Set Default
                                            </button>
                                        )}
                                        {card.isDefault && (
                                            <span className="bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold">
                                                ✓ Default
                                            </span>
                                        )}
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setDeleteConfirm(card.id); }}
                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ===== LINKED E-WALLETS ===== */}
                    <div className="mb-8">
                        <h2 className="text-lg font-extrabold text-gray-900 mb-5">Linked E-wallets</h2>

                        <div className="space-y-3">
                            {wallets.map((wallet) => (
                                <div
                                    key={wallet.id}
                                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 flex items-center gap-4 hover:shadow-md transition-all duration-300 group"
                                >
                                    {/* Wallet Logo */}
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-white text-[11px] font-extrabold tracking-wider flex-shrink-0 shadow-sm"
                                        style={{ backgroundColor: wallet.color }}
                                    >
                                        {wallet.logo}
                                    </div>

                                    {/* Wallet Info */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-gray-900 text-sm">{wallet.name}</h3>
                                        <p className="text-xs text-gray-400 mt-0.5">Linked to: {wallet.linkedTo}</p>
                                    </div>

                                    {/* Status + Actions */}
                                    <div className="flex items-center gap-3 flex-shrink-0">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                                            wallet.status === 'ACTIVE'
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-gray-100 text-gray-500'
                                        }`}>
                                            {wallet.status}
                                        </span>
                                        <button
                                            onClick={() => handleRemoveWallet(wallet.id)}
                                            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500 transition-all duration-200"
                                            title="Settings"
                                        >
                                            <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {/* Link another wallet */}
                            <button
                                onClick={() => setShowAddWallet(true)}
                                className="w-full border-2 border-dashed border-gray-200 hover:border-orange-300 rounded-2xl p-5 flex items-center justify-center gap-3 text-gray-400 hover:text-orange-500 transition-all duration-300 group"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                                <span className="text-sm font-medium">Link another digital wallet</span>
                            </button>
                        </div>
                    </div>

                </main>
            </div>

            {/* ===== ADD CARD MODAL ===== */}
            {showAddCard && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowAddCard(false)}>
                    <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-extrabold text-gray-900">Add New Card</h2>
                            <button
                                onClick={() => setShowAddCard(false)}
                                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleAddCard} className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                                <input
                                    type="text"
                                    placeholder="0000 0000 0000 0000"
                                    value={newCard.number}
                                    onChange={(e) => setNewCard({ ...newCard, number: formatCardNumber(e.target.value) })}
                                    className="w-full px-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all text-gray-800 font-mono tracking-wider placeholder-gray-400"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Card Holder</label>
                                <input
                                    type="text"
                                    placeholder="FULL NAME ON CARD"
                                    value={newCard.holder}
                                    onChange={(e) => setNewCard({ ...newCard, holder: e.target.value })}
                                    className="w-full px-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all text-gray-800 uppercase tracking-wide placeholder-gray-400"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Expiry</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        value={newCard.expiry}
                                        onChange={(e) => setNewCard({ ...newCard, expiry: formatExpiry(e.target.value) })}
                                        className="w-full px-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all text-gray-800 font-mono placeholder-gray-400"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">CVV</label>
                                    <input
                                        type="password"
                                        placeholder="•••"
                                        maxLength={4}
                                        value={newCard.cvv}
                                        onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value.replace(/\D/g, '') })}
                                        className="w-full px-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:bg-white transition-all text-gray-800 font-mono tracking-[0.3em] placeholder-gray-400"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg active:scale-95 mt-2"
                            >
                                Add Card
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ===== ADD WALLET MODAL ===== */}
            {showAddWallet && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowAddWallet(false)}>
                    <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-extrabold text-gray-900">Link E-wallet</h2>
                            <button
                                onClick={() => setShowAddWallet(false)}
                                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-3">
                            {[
                                { name: 'Momo Wallet', color: '#D63384', logo: 'MOMO' },
                                { name: 'ZaloPay', color: '#0068FF', logo: 'ZALO' },
                                { name: 'VNPay', color: '#E41E2C', logo: 'VN' },
                                { name: 'ShopeePay', color: '#EE4D2D', logo: 'SPay' },
                            ].filter(w => !wallets.find(existing => existing.name === w.name)).map((wallet) => (
                                <button
                                    key={wallet.name}
                                    onClick={() => {
                                        setWallets([...wallets, {
                                            id: Date.now(),
                                            name: wallet.name,
                                            linkedTo: 'mock@email.com',
                                            status: 'ACTIVE',
                                            color: wallet.color,
                                            logo: wallet.logo,
                                        }]);
                                        setShowAddWallet(false);
                                    }}
                                    className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-orange-300 hover:bg-orange-50/50 transition-all duration-200"
                                >
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[9px] font-extrabold tracking-wider flex-shrink-0"
                                        style={{ backgroundColor: wallet.color }}
                                    >
                                        {wallet.logo}
                                    </div>
                                    <span className="font-bold text-gray-800 text-sm">{wallet.name}</span>
                                    <svg className="w-5 h-5 text-gray-300 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            ))}

                            {wallets.length >= 4 && (
                                <p className="text-center text-gray-400 text-sm py-4">All available wallets are linked!</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* ===== DELETE CONFIRM MODAL ===== */}
            {deleteConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setDeleteConfirm(null)}>
                    <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl text-center" onClick={(e) => e.stopPropagation()}>
                        <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-extrabold text-gray-900 mb-2">Remove Card?</h3>
                        <p className="text-gray-500 text-sm mb-6">This card ending in •••• {cards.find(c => c.id === deleteConfirm)?.lastFour} will be removed permanently.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDeleteCard(deleteConfirm)}
                                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentMethods;
