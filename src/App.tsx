/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Home, 
  Users, 
  Rocket, 
  Wallet, 
  User, 
  Bell, 
  Menu, 
  ChevronRight, 
  ChevronUp, 
  Star, 
  Shield, 
  SmartphoneNfc, 
  Zap, 
  Trophy, 
  Calendar, 
  Info, 
  ArrowLeft,
  Settings,
  ShoppingBag,
  Coffee,
  Ticket,
  Leaf,
  LayoutGrid
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'home' | 'community' | 'invest' | 'events' | 'profile' | 'wallet' | 'destockage_detail';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isFlipped, setIsFlipped] = useState(false);
  const [prevTab, setPrevTab] = useState<Tab>('home');

  const navigateTo = (tab: Tab) => {
    setPrevTab(activeTab);
    setActiveTab(tab);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark text-white font-display max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Top Bar - Hidden on some screens if needed */}
      {activeTab !== 'destockage_detail' && (
        <header className="flex items-center justify-between p-4 border-b border-primary/10 sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full border border-primary/30 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/avatar/100/100" 
                alt="Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="text-lg font-black italic tracking-tighter text-white uppercase">WEST-UP</h2>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-primary/10 text-primary relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 size-2 bg-primary rounded-full border border-background-dark"></span>
            </button>
            {activeTab === 'community' || activeTab === 'events' ? (
              <button className="p-2 text-white">
                <Menu size={24} />
              </button>
            ) : null}
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-6 flex flex-col items-center"
            >
              {/* Profile Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-black tracking-tight mb-2">Zazouille</h1>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                  <Star size={14} className="text-primary fill-primary" />
                  <span className="text-primary text-xs font-bold tracking-wider uppercase">Level 18 | ELITE</span>
                </div>
                <p className="text-primary text-[10px] font-bold mt-2 tracking-[0.3em] uppercase neon-glow">Elite Status</p>
              </div>

              {/* Digital Card */}
              <div className="w-full aspect-[1.58/1] nft-card-container mb-10">
                <div 
                  className={`nft-card-inner h-full ${isFlipped ? 'flipped' : ''}`}
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  {/* Front: Membership Info */}
                  <div className="nft-card-front p-6 flex flex-col justify-between shadow-2xl">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">West-Up Member</p>
                        <h3 className="text-3xl font-black italic tracking-tighter text-white">ELITE</h3>
                      </div>
                      <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                        <SmartphoneNfc size={24} className="text-primary neon-glow" />
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center nfc-pulse mb-2 border border-primary/40">
                        <Zap size={24} className="text-primary neon-glow fill-primary" />
                      </div>
                      <div className="flex items-center gap-2 opacity-60">
                        <Zap size={10} className="text-white" />
                        <span className="text-[8px] text-white font-bold uppercase tracking-widest">Tap to Flip</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <p className="text-slate-400 text-[8px] uppercase font-medium">Card Holder</p>
                        <p className="text-xs font-semibold tracking-wide text-white">ZAZOUILLE</p>
                      </div>
                      <div className="text-right space-y-0.5">
                        <p className="text-slate-400 text-[8px] uppercase font-medium">ID Number</p>
                        <p className="text-xs font-mono tracking-wider text-white">#WP-00812-ZZ-24</p>
                      </div>
                    </div>
                  </div>

                  {/* Back: Balance */}
                  <div className="nft-card-back p-6 flex flex-col justify-between shadow-2xl">
                    <div className="flex justify-between items-start">
                      <Wallet size={20} className="text-primary/40" />
                      <div className="text-right">
                        <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">Rewards Balance</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center flex-1">
                      <p className="text-white text-4xl font-black tracking-tighter neon-glow">12,500</p>
                      <p className="text-primary text-xs font-bold tracking-[0.4em] uppercase mt-1">Westies</p>
                      <div className="w-12 h-1 bg-primary/30 rounded-full mt-4"></div>
                    </div>

                    <div className="w-full">
                      <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="bg-primary h-full w-[70%] neon-glow"></div>
                      </div>
                      <p className="text-[8px] text-primary font-bold mt-2 tracking-widest text-center uppercase">70% to Next Tier</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* NFC Tap Button */}
              <div className="flex flex-col items-center gap-4 mb-10">
                <button className="size-20 rounded-full bg-primary flex items-center justify-center nfc-pulse active:scale-95 transition-transform border-4 border-background-dark">
                  <SmartphoneNfc size={36} className="text-white" />
                </button>
                <h3 className="text-primary font-black text-xl tracking-widest uppercase neon-glow">NFC TAP</h3>
              </div>

              {/* Levels Panel */}
              <div className="w-full bg-primary/5 border border-primary/20 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white font-bold uppercase text-xs tracking-widest">Details Niveaux</span>
                  <ChevronUp size={16} className="text-primary" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center bg-background-dark/50 p-2 rounded border border-slate-800">
                    <p className="text-slate-400 text-[8px] font-bold uppercase">Premium</p>
                    <p className="text-slate-100 text-sm font-bold">1k</p>
                  </div>
                  <div className="flex flex-col items-center bg-slate-900/40 p-2 rounded border border-slate-800">
                    <p className="text-slate-400 text-[8px] font-bold uppercase">Rare</p>
                    <p className="text-slate-100 text-sm font-bold">10k</p>
                  </div>
                  <div className="flex flex-col items-center bg-primary/10 p-2 rounded border border-primary/30">
                    <p className="text-primary text-[8px] font-bold uppercase">Elite</p>
                    <p className="text-white text-sm font-bold">50k</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'community' && (
            <motion.div 
              key="community"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-4 space-y-6"
            >
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-tight">
                <Trophy size={20} />
                Découvrez votre rang
              </button>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-between bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm font-medium">
                  <span>Rang</span>
                  <ChevronUp size={16} className="rotate-180" />
                </button>
                <button className="flex-1 flex items-center justify-between bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm font-medium">
                  <span>Points</span>
                  <ChevronUp size={16} className="rotate-180" />
                </button>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <Trophy size={64} />
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-black italic tracking-tighter text-white">SAISON 4</h2>
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">The Great Descent</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-tighter">Fin de saison dans</p>
                    <p className="text-xl font-mono font-bold text-primary neon-glow">12j 04h 22m</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-background-dark/60 border border-gold/30 p-3 rounded-lg flex flex-col items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Grand Prix</span>
                    <span className="text-gold font-black text-lg">TOP 1: +5,000 W</span>
                  </div>
                  <div className="bg-background-dark/60 border border-slate-700 p-3 rounded-lg flex flex-col items-center">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Elite Pool</span>
                    <span className="text-slate-100 font-black text-lg">TOP 10: +1,000 W</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-2 py-1 text-[10px] font-bold text-slate-500 uppercase">
                  <span>Compétiteur</span>
                  <span>Score</span>
                </div>
                
                {/* User Row */}
                <div className="bg-primary/20 border-l-4 border-primary p-3 rounded-r-lg flex items-center gap-3">
                  <span className="text-primary font-bold w-6">42</span>
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-primary/50 overflow-hidden">
                    <img src="https://picsum.photos/seed/user/100/100" alt="Me" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">Vous (Alex_W)</p>
                    <p className="text-[10px] text-primary font-semibold uppercase">Gold Rank II</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">12,450</p>
                    <p className="text-[10px] text-slate-400">W-Points</p>
                  </div>
                </div>

                {/* Leaderboard */}
                {[
                  { rank: '01', name: 'Vortex_Elite', tier: 'WEST MASTER', score: '88,290', color: 'text-gold' },
                  { rank: '02', name: 'Luna_Cyber', tier: 'ELITE PRO', score: '76,400', color: 'text-slate-300' },
                  { rank: '03', name: 'K0smos_99', tier: 'ELITE PRO', score: '72,120', color: 'text-orange-400' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-900/40 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
                    <span className={`${item.color} font-black w-6 italic`}>{item.rank}</span>
                    <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 overflow-hidden">
                      <img src={`https://picsum.photos/seed/leader${idx}/100/100`} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-bold text-sm ${item.color}`}>{item.name}</p>
                      <p className="text-[10px] text-slate-500 font-semibold uppercase">{item.tier}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${item.color}`}>{item.score}</p>
                      <p className="text-[10px] text-slate-400">W-Points</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full py-3 text-sm font-bold text-slate-500 uppercase tracking-widest hover:text-primary transition-colors">
                Voir le classement complet
              </button>
            </motion.div>
          )}

          {activeTab === 'invest' && (
            <motion.div 
              key="invest"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="p-4 space-y-8"
            >
              <header className="flex items-center justify-between mb-2">
                <button onClick={() => navigateTo('home')} className="p-2 rounded-full hover:bg-primary/10">
                  <ArrowLeft size={24} />
                </button>
                <h1 className="text-primary text-xl font-extrabold tracking-widest neon-glow uppercase">RÉINVESTIR</h1>
                <button className="p-2 text-primary">
                  <SmartphoneNfc size={24} />
                </button>
              </header>

              <section className="text-center px-4">
                <p className="text-slate-400 text-lg font-medium leading-relaxed">
                  Block your <span className="text-primary font-bold">Westies</span> to fund brand innovation and startups.
                </p>
              </section>

              <section>
                <h2 className="text-primary text-[10px] font-bold tracking-[0.2em] mb-3 uppercase px-2">Active Investment</h2>
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 flex flex-col gap-4 relative overflow-hidden group">
                  <div className="absolute -right-10 -top-10 size-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/40 transition-all"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">Startup A - Project Green</h3>
                      <p className="text-primary font-mono text-lg font-semibold">1,500 W Blocked</p>
                    </div>
                    <div className="bg-primary/20 p-2 rounded-lg">
                      <Leaf size={24} className="text-primary" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-[65%] neon-border"></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">65% Maturing</span>
                  </div>
                  <button className="w-full mt-4 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    <Settings size={16} />
                    <span className="uppercase text-sm tracking-widest">Manage Investment</span>
                  </button>
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-4 px-2">
                  <h2 className="text-white text-lg font-bold tracking-tight uppercase">Stake your digital twin NFTs</h2>
                  <LayoutGrid size={20} className="text-primary" />
                </div>
                <div className="grid gap-4">
                  {[
                    { name: 'Nike Air Series', sub: 'Innovation Lab #042', icon: 'https://picsum.photos/seed/nike/100/100' },
                    { name: 'Zara Eco-Fabric', sub: 'Future Textiles Project', icon: 'https://picsum.photos/seed/zara/100/100' },
                  ].map((nft, idx) => (
                    <div key={idx} className="bg-slate-900/60 border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors">
                      <div className="size-16 rounded-lg bg-white flex items-center justify-center shrink-0 overflow-hidden">
                        <img src={nft.icon} alt={nft.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-bold truncate">{nft.name}</h4>
                        <p className="text-slate-500 text-xs truncate">{nft.sub}</p>
                      </div>
                      <button className="bg-primary/10 hover:bg-primary/20 text-primary text-[10px] font-bold py-2 px-3 rounded-lg transition-colors flex items-center gap-1 shrink-0 uppercase">
                        Support
                        <Zap size={12} />
                      </button>
                    </div>
                  ))}
                  <div className="border-2 border-dashed border-white/5 rounded-xl p-8 flex flex-col items-center justify-center gap-2 opacity-40">
                    <SmartphoneNfc size={32} />
                    <p className="text-[10px] font-bold uppercase tracking-widest">Scan NFC for more brands</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'events' && (
            <motion.div 
              key="events"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col h-full"
            >
              <nav className="flex px-4 border-b border-primary/10">
                <button className="flex-1 py-3 text-sm font-bold border-b-2 border-transparent text-slate-400 uppercase">Drops</button>
                <button className="flex-1 py-3 text-sm font-bold border-b-2 border-primary text-primary neon-glow uppercase">Destockage</button>
                <button className="flex-1 py-3 text-sm font-bold border-b-2 border-transparent text-slate-400 uppercase">Live</button>
              </nav>

              <div className="p-4 space-y-6">
                <div className="rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10">
                  <div className="relative aspect-[16/8] bg-slate-900 p-5 flex flex-col justify-end group cursor-pointer">
                    <img 
                      src="https://picsum.photos/seed/hunt/800/400" 
                      alt="Featured Hunt" 
                      className="absolute inset-0 w-full h-full object-cover opacity-50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
                    <div className="relative z-10">
                      <span className="inline-block px-2 py-0.5 rounded-sm bg-primary text-[9px] font-black text-white tracking-widest uppercase mb-2">Featured Hunt</span>
                      <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase neon-glow">Westie Hunt - La Défense</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar size={12} className="text-primary" />
                        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wide">Monday, April 6, 2026</p>
                      </div>
                    </div>
                    <ChevronRight size={24} className="absolute top-4 right-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="bg-primary/5 p-4 flex items-start gap-3 border-t border-primary/20">
                    <Info size={20} className="text-primary shrink-0" />
                    <p className="text-[10px] font-semibold leading-tight text-slate-200">
                      Sell your real items at the stand to earn <span className="text-primary font-black uppercase tracking-tighter neon-glow">Westies</span> instantly.
                    </p>
                  </div>
                </div>

                <section className="space-y-4">
                  <div className="flex items-end justify-between">
                    <h3 className="text-lg font-bold tracking-tight uppercase border-l-4 border-primary pl-3">Brand Clearances</h3>
                    <span className="text-[10px] text-slate-400 font-medium">2 Events Live</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { name: 'Nike Clearance', location: 'La Défense - Paris', status: 'LIVE', img: 'https://picsum.photos/seed/nike-clear/400/200' },
                      { name: 'Zara Destockage', location: 'Le Marais - Paris', status: 'SOON', img: 'https://picsum.photos/seed/zara-clear/400/200' },
                    ].map((event, idx) => (
                      <button 
                        key={idx}
                        onClick={() => navigateTo('destockage_detail')}
                        className="w-full text-left relative bg-slate-900 rounded-xl overflow-hidden p-4 group border border-primary/30 shadow-lg shadow-primary/5 min-h-[140px] flex flex-col justify-center"
                      >
                        <img src={event.img} alt={event.name} className="absolute inset-0 w-full h-full object-cover opacity-30" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/40 to-transparent"></div>
                        <div className="relative z-10 flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-xl font-black text-white italic tracking-tighter uppercase neon-glow">{event.name}</h4>
                            {event.status === 'LIVE' ? (
                              <div className="size-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                            ) : (
                              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">SOON</span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{event.location}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <div className="px-2 py-0.5 rounded-sm bg-gold/20 border border-gold/40">
                              <span className="text-[8px] font-black text-gold uppercase tracking-widest">ULTRA-RARE: 8:00 AM</span>
                            </div>
                            <div className="px-2 py-0.5 rounded-sm bg-primary/20 border border-primary/40">
                              <span className="text-[8px] font-black text-primary uppercase tracking-widest">PREMIUM: 10:00 AM</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={20} className="absolute top-4 right-4 text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {activeTab === 'destockage_detail' && (
            <motion.div 
              key="destockage_detail"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="flex flex-col h-full"
            >
              <header className="flex items-center p-4 border-b border-primary/20 sticky top-0 z-50 bg-background-dark/90 backdrop-blur-md">
                <button onClick={() => navigateTo('events')} className="p-2 rounded-full hover:bg-primary/10 text-primary">
                  <ArrowLeft size={24} />
                </button>
                <h2 className="text-sm font-bold tracking-widest flex-1 text-center uppercase">Destockage - La Défense</h2>
                <div className="size-10 flex items-center justify-center">
                  <Bell size={20} className="text-primary" />
                </div>
              </header>

              <div className="p-6 space-y-8">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Brand Clearances</h1>
                  <p className="text-slate-400 text-sm mt-1">Exclusive access to limited drops and stock liquidation.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { name: 'Nike Clearance', loc: 'La Défense - Paris', u: '8:00 AM', p: '10:00 AM', img: 'https://picsum.photos/seed/nike-inv/200/200' },
                    { name: 'Zara Destockage', loc: 'Le Marais - Paris', u: '9:00 AM', p: '11:00 AM', img: 'https://picsum.photos/seed/zara-inv/200/200' },
                  ].map((item, idx) => (
                    <div key={idx} className="bg-card-dark border border-primary/10 rounded-xl p-5 shadow-2xl space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-gold">
                              <Star size={14} className="fill-gold" />
                              <p className="text-[10px] font-bold uppercase tracking-wider">Ultra-Rare Priority: {item.u}</p>
                            </div>
                            <div className="flex items-center gap-2 text-primary">
                              <Shield size={14} className="fill-primary" />
                              <p className="text-[10px] font-bold uppercase tracking-wider">Premium Priority: {item.p}</p>
                            </div>
                          </div>
                          <h3 className="text-xl font-bold">{item.name}</h3>
                          <div className="flex items-center gap-1 text-slate-500">
                            <Zap size={12} />
                            <p className="text-xs">{item.loc}</p>
                          </div>
                        </div>
                        <div className="size-24 rounded-lg border border-primary/20 overflow-hidden shrink-0">
                          <img src={item.img} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <button className="w-full h-11 bg-primary text-white text-sm font-bold uppercase tracking-widest rounded-lg active:scale-95 transition-transform">
                        View Inventory
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-primary/5 border-2 border-primary rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute -right-8 -bottom-8 opacity-10">
                    <ShoppingBag size={120} className="text-primary" />
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-2">
                      <Zap size={20} className="text-primary fill-primary" />
                      <p className="text-lg font-black tracking-tight uppercase">Sell your real items</p>
                    </div>
                    <p className="text-slate-300 text-sm font-medium leading-relaxed max-w-[200px]">
                      Sell your real items at the stand to earn <span className="text-primary font-bold italic">WESTIES</span> instantly.
                    </p>
                    <button className="bg-primary text-white text-sm font-black uppercase tracking-widest px-6 h-12 rounded-full shadow-[0_0_20px_rgba(255,0,0,0.4)]">
                      Sell Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-auto p-4 flex gap-4 bg-background-dark/80 backdrop-blur-md border-t border-primary/10">
                <button onClick={() => navigateTo('events')} className="flex-1 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 font-bold uppercase tracking-widest">
                  <ArrowLeft size={20} />
                  Back
                </button>
                <button className="size-14 rounded-full bg-primary flex items-center justify-center shadow-[0_0_25px_rgba(255,0,0,0.5)]">
                  <SmartphoneNfc size={28} />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'wallet' && (
            <motion.div 
              key="wallet"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="p-6 flex flex-col items-center"
            >
              <header className="w-full flex items-center justify-between mb-8">
                <button onClick={() => navigateTo('home')} className="p-2 rounded-full hover:bg-primary/10">
                  <ArrowLeft size={24} />
                </button>
                <h2 className="text-lg font-bold tracking-tight">WEST-UP Wallet</h2>
                <button className="p-2 rounded-lg hover:bg-primary/10">
                  <Settings size={24} />
                </button>
              </header>

              <div className="w-full max-w-sm mb-12 relative group">
                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur-xl"></div>
                <div className="relative bg-gradient-to-br from-[#3a1010] to-[#1a0808] border border-primary/30 rounded-xl p-6 aspect-[1.58/1] flex flex-col justify-between shadow-2xl">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">West-Up Member</p>
                      <h3 className="text-2xl font-black italic tracking-tighter">ELITE</h3>
                    </div>
                    <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                      <SmartphoneNfc size={20} className="text-primary neon-glow" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center py-2">
                    <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center nfc-pulse mb-2 border border-primary/40">
                      <Zap size={32} className="text-primary neon-glow" />
                    </div>
                    <p className="text-[10px] text-primary font-bold tracking-[0.3em] uppercase neon-glow">Ready to Scan</p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-slate-400 text-[10px] uppercase font-medium">Card Holder</p>
                      <p className="text-sm font-semibold tracking-wide">ALEX RIVERA</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-[10px] uppercase font-medium">ID Number</p>
                      <p className="text-sm font-mono tracking-wider">882-991-004</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center max-w-xs mb-10">
                <h3 className="text-xl font-bold mb-3">NFC Active</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Tap your card at any Westfield terminal to verify rank or spend Westies.
                </p>
              </div>

              <div className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Recent Transactions</h4>
                  <button className="text-xs text-primary font-bold">See All</button>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Westfield London', time: 'Today, 2:45 PM', amount: '+450 W', icon: ShoppingBag, color: 'text-primary' },
                    { name: 'Artisan Coffee Co.', time: 'Yesterday, 11:20 AM', amount: '+85 W', icon: Coffee, color: 'text-primary' },
                    { name: 'Vue Cinema Elite Access', time: 'Oct 24, 8:15 PM', amount: '+1,200 W', icon: Ticket, color: 'text-primary' },
                  ].map((tx, idx) => (
                    <div key={idx} className="bg-primary/5 border border-primary/10 rounded-lg p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center">
                          <tx.icon size={20} className="text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{tx.name}</p>
                          <p className="text-[10px] text-slate-500">{tx.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`${tx.color} font-bold neon-glow`}>{tx.amount}</p>
                        <p className="text-[10px] text-slate-500">Gained</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      {activeTab !== 'destockage_detail' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-background-dark border-t border-primary/10 px-4 pb-6 pt-2 z-50 flex gap-2 max-w-md mx-auto">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'community', label: 'Communauté', icon: Users },
            { id: 'invest', label: 'Invest', icon: Rocket },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'wallet', label: 'Wallet', icon: Wallet },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => navigateTo(tab.id as Tab)}
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-all ${
                activeTab === tab.id ? 'text-primary' : 'text-slate-500'
              }`}
            >
              <tab.icon size={20} className={activeTab === tab.id ? 'fill-primary' : ''} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="active-tab" className="size-1 bg-primary rounded-full mt-0.5" />
              )}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
