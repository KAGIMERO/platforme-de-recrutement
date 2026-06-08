/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Briefcase, 
  Layers, 
  ShieldCheck, 
  BookOpen, 
  UserCheck, 
  ArrowRight, 
  Bell, 
  CheckCircle, 
  Sparkles,
  Info,
  Menu,
  X,
  Compass,
  Activity
} from 'lucide-react';
import { 
  JobOffer, 
  CandidateApplication, 
  UserRole, 
  OfferStatus, 
  PipelineStep, 
  INITIAL_OFFERS, 
  INITIAL_APPLICATIONS 
} from './types';
import CandidatePortal from './components/CandidatePortal';
import RecruiterPortal from './components/RecruiterPortal';
import AdminPortal from './components/AdminPortal';
import DocumentationTab from './components/DocumentationTab';

export default function App() {
  // Master Section Switcher: 'demo' (Platform SaaS) or 'specs' (Relational model & APIs)
  const [masterView, setMasterView] = useState<'demo' | 'specs'>('demo');

  // React State for shared ATS DB Simulation
  const [jobs, setJobs] = useState<JobOffer[]>(INITIAL_OFFERS);
  const [applications, setApplications] = useState<CandidateApplication[]>(INITIAL_APPLICATIONS);
  
  // Simulated Logged-In User Role State
  const [currentRole, setCurrentRole] = useState<UserRole>('CANDIDAT');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Candidate portal specific states
  const [favorites, setFavorites] = useState<string[]>(['off-1']);
  const candidateEmail = 'thomas.dubois@gmail.com';

  // GDPR parameters state
  const [retentionMonths, setRetentionMonths] = useState<number>(24);
  const [consentMessage, setConsentMessage] = useState<string>(
    "En cochant cette case, j'autorise TalentFlow à conserver mon CV et mes coordonnées de contact afin d'évaluer mon profil pour d'éventuels recrutements."
  );

  // In-app Notification Feed
  const [notifications, setNotifications] = useState<{ id: string; text: string; time: string }[]>([
    { id: 'n-0', text: 'Bienvenue sur la démonstration interactive ATS TalentFlow.', time: 'À l’instant' },
    { id: 'n-1', text: 'Thomas Dubois a été déplacé à l’étape "Pré-qualifié".', time: 'Il y a 5 min' }
  ]);

  // Add Notification Helper
  const triggerNotification = (text: string) => {
    setNotifications(prev => [
      { id: 'notif-' + Date.now(), text, time: 'À l’instant' },
      ...prev
    ]);
  };

  // ----------------------------------------------------
  // PLATFORM ACTIONS HANDLERS
  // ----------------------------------------------------

  // Application flow: candidate submits
  const handleApply = (newApplyData: Omit<CandidateApplication, 'id' | 'createdAt' | 'score' | 'notes' | 'interviews' | 'consentDate'>) => {
    const newApplication: CandidateApplication = {
      ...newApplyData,
      id: 'app-' + (applications.length + 1),
      createdAt: new Date().toISOString().split('T')[0],
      score: 3, // starts with neutral score
      notes: [],
      interviews: [],
      consentDate: new Date().toISOString()
    };

    setApplications(prev => [newApplication, ...prev]);
    triggerNotification(`Nouvelle candidature de ${newApplication.firstName} ${newApplication.lastName} reçue pour "${newApplication.offerTitle}" !`);
    
    // Auto incremental views counter
    setJobs(prev => prev.map(job => 
      job.id === newApplyData.offerId 
        ? { ...job, clicksCount: job.clicksCount + 1 }
        : job
    ));
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  // Recruiter actions: Publish Job offer
  const handleAddJob = (newJob: JobOffer) => {
    setJobs(prev => [newJob, ...prev]);
    triggerNotification(`Nouvelle offre d’emploi publiée : "${newJob.title}" !`);
  };

  // Recruiter actions: Update existing offer (e.g. status transition)
  const handleUpdateJob = (id: string, updated: Partial<JobOffer>) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, ...updated } : j));
    if (updated.status) {
      triggerNotification(`Statut de l'offre mis à jour vers: "${updated.status}"`);
    }
  };

  // Recruiter actions: Update pipeline step (Drag and Drop model)
  const handleUpdateApplicationStep = (appId: string, step: PipelineStep) => {
    setApplications(prev => prev.map(app => 
      app.id === appId 
        ? { ...app, status: step }
        : app
    ));
    const targetApp = applications.find(a => a.id === appId);
    if (targetApp) {
      triggerNotification(`${targetApp.firstName} ${targetApp.lastName} déplacé vers "${step}" !`);
    }
  };

  // Recruiter actions: Add notes internally
  const handleAddNote = (appId: string, content: string) => {
    const newNote = {
      id: 'note-' + Date.now(),
      author: 'Sophie RH',
      content,
      createdAt: new Date().toISOString()
    };

    setApplications(prev => prev.map(app => 
      app.id === appId 
        ? { ...app, notes: [...(app.notes || []), newNote] }
        : app
    ));
    triggerNotification(`Note interne ajoutée par l'équipe de recrutement.`);
  };

  // Recruiter actions: Set Score candidate
  const handleSetScore = (appId: string, score: number) => {
    setApplications(prev => prev.map(app => 
      app.id === appId 
        ? { ...app, score }
        : app
    ));
    triggerNotification(`Évaluation candidat mise à jour à ${score} étoiles.`);
  };

  // Recruiter actions: Plan Interview slots
  const handleScheduleInterview = (appId: string, interviewData: { type: 'RH' | 'Technique' | 'Final'; date: string; time: string }) => {
    const newInterview = {
      id: 'int-' + Date.now(),
      type: interviewData.type,
      date: interviewData.date,
      time: interviewData.time,
      status: 'Planifié' as const
    };

    setApplications(prev => prev.map(app => 
      app.id === appId 
        ? { ...app, interviews: [...(app.interviews || []), newInterview], status: 'Entretien RH' as PipelineStep }
        : app
    ));
    triggerNotification(`Entretien ${interviewData.type} planifié pour le candidat.`);
  };

  // GDPR Actions: Purge simulated Database
  const handlePurgeAllMockData = () => {
    setApplications([]);
    setJobs(INITIAL_OFFERS);
    setFavorites([]);
    triggerNotification("L'ensemble des dossiers candidats et des indexes d'offres ont été purgés.");
  };

  // GDPR Actions: Download machine readable JSON (Droit a la portabilite)
  const handleDownloadGdprJson = () => {
    const candidateData = applications.filter(app => app.email === candidateEmail);
    const exportPayload = {
      schema: "TalentFlow_GDPR_Export_v1",
      exportedAt: new Date().toISOString(),
      retentionPolicyMonths: retentionMonths,
      targetUser: {
        email: candidateEmail,
        authorizedConsent: true,
      },
      savedFavorites: favorites.map(id => jobs.find(j => j.id === id)?.title || id),
      personalDataApplications: candidateData
    };

    const jsonString = `data:text/json;charset=utf-8,` + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `Thomas_Dubois_GDPR_Export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
    triggerNotification("Fichier d'audit RGPD JSON téléchargé.");
  };

  return (
    <div id="app-root" className="flex flex-col md:flex-row h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      
      {/* 1. DESKTOP PERMANENT SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0 h-full">
        {/* Brand Header */}
        <div className="p-5 flex items-center gap-3 border-b border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-blue-500/10">
            TF
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-white block">TalentFlow ATS</span>
            <span className="text-[10px] text-slate-400 font-mono block">Plateforme Recrutement</span>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 p-4 space-y-5 overflow-y-auto">
          {/* Main Navigation links */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 block">DASHBOARD</span>
            
            <button
              onClick={() => setMasterView('demo')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                masterView === 'demo'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles size={14} className={masterView === 'demo' ? 'text-white' : 'text-slate-400'} />
              <span>Démonstration SaaS</span>
            </button>
            <button
              onClick={() => setMasterView('specs')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                masterView === 'specs'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen size={14} className={masterView === 'specs' ? 'text-white' : 'text-slate-400'} />
              <span>Spécifications Tech</span>
            </button>
          </div>

          {/* Role Simulation group (Active on demo) */}
          {masterView === 'demo' && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 block">PORTAILS / SIMULATION JWT</span>
              
              <button
                onClick={() => setCurrentRole('CANDIDAT')}
                className={`w-full flex flex-col text-left px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  currentRole === 'CANDIDAT'
                    ? 'bg-slate-800 text-white border-l-4 border-blue-500 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2 justify-between w-full">
                  <span className="text-xs">1. Espace Candidat</span>
                  <UserCheck size={12} className={currentRole === 'CANDIDAT' ? 'text-blue-400' : 'text-slate-500'} />
                </div>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5 truncate block">Thomas Dubois (thomas)</span>
              </button>

              <button
                onClick={() => setCurrentRole('RECRUTEUR')}
                className={`w-full flex flex-col text-left px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  currentRole === 'RECRUTEUR'
                    ? 'bg-slate-800 text-white border-l-4 border-blue-500 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2 justify-between w-full">
                  <span className="text-xs">2. Espace Recruteur</span>
                  <Briefcase size={12} className={currentRole === 'RECRUTEUR' ? 'text-blue-400' : 'text-slate-500'} />
                </div>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5 truncate block">Sophie RH (sophie.rh)</span>
              </button>

              <button
                onClick={() => setCurrentRole('ADMIN')}
                className={`w-full flex flex-col text-left px-3 py-2 rounded-lg transition-all cursor-pointer ${
                  currentRole === 'ADMIN'
                    ? 'bg-slate-800 text-white border-l-4 border-blue-500 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2 justify-between w-full">
                  <span className="text-xs">3. Admin & RGPD</span>
                  <ShieldCheck size={12} className={currentRole === 'ADMIN' ? 'text-blue-400' : 'text-slate-500'} />
                </div>
                <span className="text-[9px] text-slate-500 font-mono mt-0.5 truncate block">DPO / Admin (gouvernance)</span>
              </button>
            </div>
          )}

          {/* Dynamic Compact Notifications Block in Sidebar */}
          <div className="space-y-2 pt-2 border-t border-slate-800/60">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 flex justify-between items-center">
              <span>ALERTES SYSTÈME</span>
              <span className="bg-blue-900/60 text-blue-300 px-1 py-0.2 rounded text-[9px] font-mono">{notifications.length}</span>
            </span>

            <div className="space-y-1.5 max-h-[140px] overflow-y-auto px-1">
              {notifications.slice(0, 3).map(notif => (
                <div key={notif.id} className="text-[10px] bg-slate-950/40 border border-slate-800/50 p-2 rounded-lg text-slate-400 leading-normal">
                  <p>{notif.text}</p>
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Sidebar Footer User detail */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
              {currentRole === 'CANDIDAT' ? 'TD' : currentRole === 'RECRUTEUR' ? 'SR' : 'AD'}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-semibold text-white block truncate">
                {currentRole === 'CANDIDAT' ? 'Thomas Dubois' : currentRole === 'RECRUTEUR' ? 'Sophie RH' : 'DPO Administrateur'}
              </span>
              <span className="text-[9px] text-slate-500 block font-mono truncate">
                {currentRole === 'CANDIDAT' ? 'thomas@gmail.com' : currentRole === 'RECRUTEUR' ? 'sophie@talentflow' : 'admin@talentflow'}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HEADER & NAVIGATION DRAWER */}
      <div className="md:hidden flex flex-col bg-slate-900 text-white shrink-0">
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center text-white font-extrabold text-xs">
              TF
            </div>
            <span className="text-sm font-bold tracking-tight">TalentFlow ATS</span>
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-300"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Collapsing drawer container */}
        {isMobileMenuOpen && (
          <div className="bg-slate-950/95 border-b border-slate-800 p-4 space-y-4 animate-fadeIn">
            {/* Nav Group */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">NAVIGATION</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setMasterView('demo'); setIsMobileMenuOpen(false); }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold text-center ${
                    masterView === 'demo' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  Démo SaaS
                </button>
                <button
                  onClick={() => { setMasterView('specs'); setIsMobileMenuOpen(false); }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold text-center ${
                    masterView === 'specs' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  Spécifications
                </button>
              </div>
            </div>

            {/* Role simulation buttons inside Mobile Menu */}
            {masterView === 'demo' && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">SIMULATEUR DE RÔLES</span>
                <div className="space-y-1">
                  <button
                    onClick={() => { setCurrentRole('CANDIDAT'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center ${
                      currentRole === 'CANDIDAT' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 bg-slate-905'
                    }`}
                  >
                    <span>1. Portail Candidat - Thomas</span>
                    <UserCheck size={14} className={currentRole === 'CANDIDAT' ? 'text-blue-400' : 'text-slate-600'} />
                  </button>
                  <button
                    onClick={() => { setCurrentRole('RECRUTEUR'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center ${
                      currentRole === 'RECRUTEUR' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 bg-slate-905'
                    }`}
                  >
                    <span>2. Portail Recruteur - Sophie</span>
                    <Briefcase size={14} className={currentRole === 'RECRUTEUR' ? 'text-blue-400' : 'text-slate-600'} />
                  </button>
                  <button
                    onClick={() => { setCurrentRole('ADMIN'); setIsMobileMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex justify-between items-center ${
                      currentRole === 'ADMIN' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 bg-slate-905'
                    }`}
                  >
                    <span>3. Administration & RGPD</span>
                    <ShieldCheck size={14} className={currentRole === 'ADMIN' ? 'text-blue-400' : 'text-slate-600'} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. MAIN WORKSPACE CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-slate-50">
        
        {/* Workspace Top Fixed Header panel */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sm:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <div>
              <h1 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                {masterView === 'demo' ? (
                  currentRole === 'CANDIDAT' ? (
                    <>Espace Candidat <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-[10px] border border-blue-105">JWT Simulateur</span></>
                  ) : currentRole === 'RECRUTEUR' ? (
                    <>Espace Recrutement & RH <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-[10px] border border-blue-105">ATS Cockpit</span></>
                  ) : (
                    <>Contrôle Gouvernance / DPO <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-[10px] border border-blue-105">RGPD Strict</span></>
                  )
                ) : (
                  <>Livrable Spécifications Techniques <span className="bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded text-[10px]">Senior Architect</span></>
                )}
              </h1>
              <p className="hidden sm:block text-[11px] text-slate-500">
                {masterView === 'demo' 
                  ? "Démonstrateur d’indexation de CV et d’intégrité transactionnelle" 
                  : "Modèle relationnel SQL tierce, specs API OpenAPI v3 et calendrier"
                }
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Live system status cluster indicator */}
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">État Service</span>
              <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Node.js Multi-Tenant Cluster Online
              </span>
            </div>
          </div>
        </header>

        {/* Informative warning alert block */}
        <div className="bg-blue-50/60 border-b border-blue-100 py-3 px-6 text-xs text-blue-900 flex-shrink-0">
          <div className="max-w-7xl flex items-center gap-2.5">
            <Info size={14} className="text-blue-500 flex-shrink-0" />
            <span className="leading-tight">
              {masterView === 'demo' 
                ? "Actions stockées réactivement à chaud. Utilisez l'avatar du bas ou la barre latérale pour basculer d'identité."
                : "Spécifications d'ingénierie complètes rédigées de façon pragmatique d'après la feuille de route ATS."
              }
            </span>
          </div>
        </div>

        {/* Scrollable Work Area Column */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
          <div className="max-w-7xl mx-auto">
            {/* DOCUMENTATION VIEW */}
            {masterView === 'specs' && (
              <div className="space-y-6 animate-fadeIn pb-12">
                <DocumentationTab />
              </div>
            )}

            {/* DEMONSTRATION VIEW */}
            {masterView === 'demo' && (
              <div className="space-y-6 animate-fadeIn pb-12">
                {currentRole === 'CANDIDAT' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
                      <div className="relative z-10 space-y-2">
                        <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-200 font-mono font-bold uppercase tracking-wider text-[10px] px-2.5 py-1 rounded-full border border-blue-400/10">
                          <Compass size={12} className="animate-spin" style={{ animationDuration: '6s' }} /> Portail Recherche d'Équipe TalentFlow
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
                          Trouvez l’opportunité d’ingénierie logicielle idéale
                        </h2>
                        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                          Recherchez nos offres à pourvoir d'après vos aptitudes, versez votre CV de manière conforme à la réglementation RGPD, et suivez en direct l'avis de nos recruteurs.
                        </p>
                      </div>
                      <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center justify-center p-8 pointer-events-none">
                        <Briefcase size={120} />
                      </div>
                    </div>

                    <CandidatePortal
                      jobs={jobs}
                      applications={applications}
                      onApply={handleApply}
                      favorites={favorites}
                      onToggleFavorite={handleToggleFavorite}
                      candidateEmail={candidateEmail}
                    />
                  </div>
                )}

                {currentRole === 'RECRUTEUR' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
                      <div className="relative z-10 space-y-2">
                        <span className="inline-flex items-center gap-1.5 bg-white/10 text-slate-200 font-mono font-bold uppercase tracking-wider text-[10px] px-2.5 py-1 rounded-full border border-white/5">
                          <Activity size={12} className="text-blue-400" /> Cockpit Administrateur du Système ATS
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
                          Pilotez votre pipeline d'embauche de Talents
                        </h2>
                        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                          Visualisez les indicateurs clés (KPIs), pilotez la progression de la sélection au tableau Kanban réactif, déposez des notes et programmez les froids rituels d'évaluation.
                        </p>
                      </div>
                      <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center justify-center p-8 pointer-events-none">
                        <Layers size={120} />
                      </div>
                    </div>

                    <RecruiterPortal
                      jobs={jobs}
                      applications={applications}
                      onAddJob={handleAddJob}
                      onUpdateJob={handleUpdateJob}
                      onUpdateApplicationStep={handleUpdateApplicationStep}
                      onAddNote={handleAddNote}
                      onSetScore={handleSetScore}
                      onScheduleInterview={handleScheduleInterview}
                    />
                  </div>
                )}

                {currentRole === 'ADMIN' && (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
                      <div className="relative z-10 space-y-2">
                        <span className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 font-mono font-bold uppercase tracking-wider text-[10px] px-2.5 py-1 rounded-full border border-blue-400/10">
                          <ShieldCheck size={12} className="text-emerald-400" /> Règlementation Protection & Conformité DPO
                        </span>
                        <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
                          Options de Gouvernance et RGPD stricte
                        </h2>
                        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                          Fixez les limites d'expiration légitime des CV, déterminez le message contractuel d'opt-in de consentement et exécutez de régulières purges de démonstration de portabilité.
                        </p>
                      </div>
                      <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center justify-center p-8 pointer-events-none">
                        <ShieldCheck size={120} />
                      </div>
                    </div>

                    <AdminPortal
                      currentRole={currentRole}
                      onChangeRole={setCurrentRole}
                      retentionMonths={retentionMonths}
                      onSetRetentionMonths={setRetentionMonths}
                      consentMessage={consentMessage}
                      onSetConsentMessage={setConsentMessage}
                      onPurgeAllMockData={handlePurgeAllMockData}
                      onDownloadGdprJson={handleDownloadGdprJson}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Global Compact Footer */}
        <footer className="bg-white text-slate-400 py-3.5 px-6 border-t border-slate-200 text-center text-[10px] font-mono shrink-0">
          <p>© 2026 TalentFlow SaaS ATS • Version stable conforme RGPD • Conçu avec soin pour un Design Épuré.</p>
        </footer>
      </main>
    </div>
  );
}
