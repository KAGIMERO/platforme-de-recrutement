/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  CreditCard, 
  Layers, 
  CheckCircle, 
  ChevronRight, 
  UploadCloud, 
  FileText, 
  Bell, 
  Heart, 
  Star, 
  User, 
  ArrowLeft, 
  Trash2,
  Clock,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { JobOffer, CandidateApplication, ContractType, WorkMode, PipelineStep } from '../types';

interface CandidatePortalProps {
  jobs: JobOffer[];
  applications: CandidateApplication[];
  onApply: (application: Omit<CandidateApplication, 'id' | 'createdAt' | 'score' | 'notes' | 'interviews' | 'consentDate'>) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  candidateEmail: string;
}

export default function CandidatePortal({
  jobs,
  applications,
  onApply,
  favorites,
  onToggleFavorite,
  candidateEmail
}: CandidatePortalProps) {
  // Navigation
  const [activeTab, setActiveTab] = useState<'listings' | 'dashboard' | 'profile'>('listings');
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedContract, setSelectedContract] = useState<string>('Tous');
  const [selectedWorkMode, setSelectedWorkMode] = useState<string>('Tous');
  const [minSalary, setMinSalary] = useState<number>(30000);
  
  // Selected offer detail drawer
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);

  // Application Form Wizard State
  const [applyStep, setApplyStep] = useState<1 | 2 | 3>(1);
  const [isApplying, setIsApplying] = useState(false);
  const [applyForm, setApplyForm] = useState({
    firstName: 'Thomas',
    lastName: 'Dubois',
    email: candidateEmail || 'thomas.dubois@gmail.com',
    phone: '06 12 34 56 78',
    resumeName: '',
    resumeSize: 0,
    coverLetter: "Bonjour,\n\nJe suis très motivé d'intégrer vos équipes pour collaborer à la croissance de votre plateforme SaaS. J'ai de l'expérience sur les technologies énoncées.",
    answers: [] as { question: string; answer: string }[],
    consentGiven: true
  });
  const [dragActive, setDragActive] = useState(false);
  const [uploadedSkills, setUploadedSkills] = useState<string[]>([]);
  const [formErrors, setFormErrors] = useState<string>('');

  // Email Alerts state
  const [alerts, setAlerts] = useState<{ id: string; search: string; contract: string }[]>([
    { id: 'al-1', search: 'React', contract: 'CDI' },
    { id: 'al-2', search: 'Architecture', contract: 'Tous' }
  ]);
  const [newAlertSearch, setNewAlertSearch] = useState('');

  // Filter published job offers
  const publishedOffers = jobs.filter(j => j.status === 'publiée');

  // Filter listings based on search parameters
  const filteredJobs = publishedOffers.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === '' || job.location.toLowerCase().includes(selectedLocation.toLowerCase());
    const matchesContract = selectedContract === 'Tous' || job.contractType === selectedContract;
    const matchesWorkMode = selectedWorkMode === 'Tous' || job.workMode === selectedWorkMode;
    const matchesSalary = job.salaryMax >= minSalary;
    return matchesSearch && matchesLocation && matchesContract && matchesWorkMode && matchesSalary;
  });

  // Handle Drag Events for CV Upload
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      setFormErrors('Le fichier dépasse la limite autorisée de 5 Mo.');
      return;
    }
    setFormErrors('');
    
    // Simulate smart parser
    let parsedSkills = ['TypeScript', 'Git'];
    if (file.name.toLowerCase().includes('dev') || file.name.toLowerCase().includes('fullstack')) {
      parsedSkills = ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Vite', 'Tailwind'];
    } else if (file.name.toLowerCase().includes('architect') || file.name.toLowerCase().includes('ops')) {
      parsedSkills = ['Kubernetes', 'Terraform', 'AWS', 'Docker', 'CI/CD'];
    } else if (file.name.toLowerCase().includes('product') || file.name.toLowerCase().includes('owner')) {
      parsedSkills = ['Agile', 'Jira', 'Figma', 'Product Backlog'];
    }
    
    setApplyForm(prev => ({
      ...prev,
      resumeName: file.name,
      resumeSize: Math.round(file.size / (1024 * 1024) * 100) / 100
    }));
    setUploadedSkills(parsedSkills);
  };

  // Open candidate apply form
  const handleOpenApply = (job: JobOffer) => {
    setSelectedJob(job);
    setApplyStep(1);
    setApplyForm(prev => ({
      ...prev,
      answers: job.questions.map(q => ({ question: q, answer: '' }))
    }));
    setIsApplying(true);
  };

  const submitApplication = () => {
    if (!applyForm.resumeName) {
      setFormErrors('Le CV est obligatoire pour soumettre votre candidature.');
      return;
    }
    if (!applyForm.consentGiven) {
      setFormErrors('Vous devez consentir au traitement de vos données conformément au RGPD.');
      return;
    }

    if (!selectedJob) return;

    onApply({
      offerId: selectedJob.id,
      offerTitle: selectedJob.title,
      firstName: applyForm.firstName,
      lastName: applyForm.lastName,
      email: applyForm.email,
      phone: applyForm.phone,
      resumeUrl: '#',
      resumeName: applyForm.resumeName,
      coverLetter: applyForm.coverLetter,
      answers: applyForm.answers,
      status: 'Nouveau',
      skills: uploadedSkills.length > 0 ? uploadedSkills : ['TypeScript', 'Figma', 'Agile'],
      consentGiven: applyForm.consentGiven
    });

    setIsApplying(false);
    setSelectedJob(null);
    setApplyStep(1);
    // Redirect to candidate's dashboard to see the timeline
    setActiveTab('dashboard');
  };

  // Filter applications for current logged candidate
  const myApplications = applications.filter(app => app.email.toLowerCase() === applyForm.email.toLowerCase());

  // Render application step tracker on the candidate portal
  const getTimelineSteps = (status: PipelineStep) => {
    const steps: { name: string; completed: boolean; current: boolean }[] = [
      { name: 'Candidature', completed: true, current: status === 'Nouveau' },
      { name: 'Sûre-sélection', completed: !['Nouveau'].includes(status), current: status === 'Pré-qualifié' },
      { name: 'Entretiens', completed: ['Entretien RH', 'Entretien technique', 'Offre envoyée', 'Accepté'].includes(status), current: ['Entretien RH', 'Entretien technique'].includes(status) },
      { name: 'Proposition', completed: ['Offre envoyée', 'Accepté'].includes(status), current: status === 'Offre envoyée' },
      { name: 'Final', completed: status === 'Accepté', current: ['Accepté', 'Refusé'].includes(status) }
    ];
    return steps;
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlertSearch.trim()) return;
    setAlerts(prev => [
      ...prev,
      { id: 'al-' + Date.now(), search: newAlertSearch, contract: 'Tous' }
    ]);
    setNewAlertSearch('');
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(al => al.id !== id));
  };

  return (
    <div id="candidate-portal-root" className="space-y-6">
      {/* Sub tabs Candidat */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('listings')}
            className={`pb-3 text-sm font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'listings'
                ? 'border-slate-800 text-slate-800 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Recherche d’Offres
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`pb-3 text-sm font-medium border-b-2 transition-all cursor-pointer relative ${
              activeTab === 'dashboard'
                ? 'border-slate-800 text-slate-800 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Suivi Candidatures
            {myApplications.length > 0 && (
              <span className="absolute -top-1 -right-4 bg-emerald-500 text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                {myApplications.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 text-sm font-medium border-b-2 transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'border-slate-800 text-slate-800 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Mon Profil & Alertes
          </button>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full font-mono">
          <User size={14} className="text-slate-600" />
          <span>Thomas Dubois (Candidat)</span>
        </div>
      </div>

      {/* DETAILED SEARCH & LISTINGS TAB */}
      {activeTab === 'listings' && !isApplying && (
        <div className="space-y-6 animate-fadeIn">
          {/* Advanced Search Panel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Search size={16} /> Rechercher des opportunités de recrutement
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Keyword Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Mots-clés (React, DevOps...)"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400 focus:border-slate-400"
                />
              </div>

              {/* Location */}
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Localisation (Paris, Lyon...)"
                  value={selectedLocation}
                  onChange={e => setSelectedLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400 focus:border-slate-400"
                />
              </div>

              {/* Contract selector */}
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                <select
                  value={selectedContract}
                  onChange={e => setSelectedContract(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-400"
                >
                  <option value="Tous">Tous Contrats</option>
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Alternance">Alternance</option>
                  <option value="Stage">Stage</option>
                </select>
              </div>

              {/* Work Mode */}
              <div className="relative">
                <Layers className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                <select
                  value={selectedWorkMode}
                  onChange={e => setSelectedWorkMode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-400"
                >
                  <option value="Tous">Tous Modes (Télétravail...)</option>
                  <option value="Sur site">Sur site</option>
                  <option value="Hybride">Hybride</option>
                  <option value="Télétravail">Télétravail</option>
                </select>
              </div>
            </div>

            {/* Salary filter & Dynamic Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-4 flex-1">
                <label className="text-xs text-slate-500 font-medium whitespace-nowrap min-w-[120px] flex items-center gap-1.5">
                  <CreditCard size={14} /> Salaire Min (€/an) :
                </label>
                <input
                  type="range"
                  min="30000"
                  max="100000"
                  step="5000"
                  value={minSalary}
                  onChange={e => setMinSalary(Number(e.target.value))}
                  className="w-full max-w-xs accent-slate-800 cursor-ew-resize"
                />
                <span className="text-xs font-mono font-bold text-slate-700 whitespace-nowrap">
                  {minSalary.toLocaleString()} €
                </span>
              </div>
              <div className="text-xs text-slate-500 font-mono">
                Résultat : <strong className="text-slate-800">{filteredJobs.length}</strong> offre(s) publiée(s) trouvée(s)
              </div>
            </div>
          </div>

          {/* Job listings Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left side listings column */}
            <div className="lg:col-span-2 space-y-4">
              {filteredJobs.length === 0 ? (
                <div className="bg-slate-50 border border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-500">
                  Aucun résultat ne correspond à vos filtres de recherche. Essayez d'élargir le salaire ou de modifier les critères.
                </div>
              ) : (
                filteredJobs.map(job => (
                  <div 
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`bg-white border rounded-xl p-5 cursor-pointer transition-all hover:shadow duration-200 flex flex-col md:flex-row justify-between gap-4 ${
                      selectedJob?.id === job.id 
                        ? 'border-slate-800 ring-1 ring-slate-800/20 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                          {job.department}
                        </span>
                        <span className="text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 rounded border border-emerald-100">
                          {job.contractType}
                        </span>
                        <span className="text-[10px] font-mono text-indigo-600 bg-indigo-50 px-2 rounded border border-indigo-100">
                          {job.workMode}
                        </span>
                      </div>
                      
                      <h4 className="font-sans font-bold text-slate-900 leading-snug">
                        {job.title}
                      </h4>
                      
                      <div className="flex items-center gap-3 text-slate-500 text-xs">
                        <span className="flex items-center gap-1">
                          <MapPin size={12} /> {job.location}
                        </span>
                        <span>•</span>
                        <span className="font-mono font-semibold text-slate-600">
                          {job.salaryMin.toLocaleString()}-{job.salaryMax.toLocaleString()} €
                        </span>
                      </div>
                      
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <div className="flex md:flex-col items-center justify-between md:justify-center gap-3 md:min-w-[110px] border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(job.id);
                        }}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          favorites.includes(job.id)
                            ? 'bg-rose-50 border-rose-200 text-rose-500'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-slate-50'
                        }`}
                      >
                        <Heart size={14} className={favorites.includes(job.id) ? 'fill-rose-500' : ''} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenApply(job);
                        }}
                        className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-1.5 px-4 rounded-lg shadow-sm cursor-pointer transition-all w-full md:w-auto text-center"
                      >
                        Postuler
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right side static/selected details column */}
            <div className="lg:col-span-1">
              {selectedJob ? (
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5 sticky top-4 animate-fadeIn">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {selectedJob.department}
                      </span>
                      <h3 className="font-sans font-bold text-slate-900 mt-2 text-base leading-snug">
                        {selectedJob.title}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-mono">
                        <MapPin size={12} className="text-slate-400" /> {selectedJob.location}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-b border-slate-100 py-3 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-medium">Contrat</span>
                      <strong className="text-slate-800">{selectedJob.contractType}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-medium">Présence</span>
                      <strong className="text-slate-800">{selectedJob.workMode}</strong>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[10px] text-slate-400 block uppercase font-medium">Fourchette Salariale</span>
                      <strong className="text-slate-800 font-mono text-xs">
                        {selectedJob.salaryMin.toLocaleString()} € - {selectedJob.salaryMax.toLocaleString()} € / an
                      </strong>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide">Mission</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1 text-justify">
                        {selectedJob.description}
                      </p>
                    </div>

                    {selectedJob.requirements.length > 0 && (
                      <div>
                        <h4 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide">Pré-requis requis</h4>
                        <ul className="text-xs text-slate-600 space-y-1.5 mt-1.5 list-disc list-inside">
                          {selectedJob.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => handleOpenApply(selectedJob)}
                      className="w-full bg-emerald-500 text-slate-950 font-bold text-xs py-2 px-4 rounded-xl shadow hover:bg-emerald-400 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Postuler à cette opportunité <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center text-slate-400 space-y-3 sticky top-4">
                  <Briefcase size={28} className="mx-auto text-slate-400" />
                  <p className="text-xs font-medium">Sélectionnez une offre pour voir l'ensemble de ses caractéristiques de recrutement.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MULTI_STEP APPLICATION WIZARD (FORM) */}
      {isApplying && selectedJob && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6 max-w-3xl mx-auto animate-fadeIn space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <button
              onClick={() => setIsApplying(false)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
            >
              <ArrowLeft size={14} /> Revenir aux offres
            </button>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-semibold uppercase">Tunnel de candidature</span>
              <span className="text-xs font-bold text-slate-800">
                {selectedJob.title}
              </span>
            </div>
          </div>

          {/* Stepper Wizard Indicator */}
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-sans font-semibold">
            <div className={`pb-2 border-b-2 ${applyStep >= 1 ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-slate-100 text-slate-400'}`}>
              1. Infos Personnelles
            </div>
            <div className={`pb-2 border-b-2 ${applyStep >= 2 ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-slate-100 text-slate-400'}`}>
              2. CV upload (Simulé)
            </div>
            <div className={`pb-2 border-b-2 ${applyStep >= 3 ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-slate-100 text-slate-400'}`}>
              3. Questionnaire & Envoi
            </div>
          </div>

          {formErrors && (
            <div className="bg-rose-50 border border-rose-200 text-rose-600 text-xs px-4 py-2.5 rounded-xl font-medium">
              ⚠️ {formErrors}
            </div>
          )}

          {/* STEP 1: Personal info */}
          {applyStep === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Prénom <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    value={applyForm.firstName}
                    onChange={e => setApplyForm(prev => ({ ...prev, firstName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Nom <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    value={applyForm.lastName}
                    onChange={e => setApplyForm(prev => ({ ...prev, lastName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Adresse E-mail <span className="text-rose-500">*</span></label>
                  <input
                    type="email"
                    value={applyForm.email}
                    onChange={e => setApplyForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400 font-mono"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Téléphone</label>
                  <input
                    type="text"
                    value={applyForm.phone}
                    onChange={e => setApplyForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400 font-mono"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-3.5 border border-slate-150 rounded-xl space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="consent-check"
                    checked={applyForm.consentGiven}
                    onChange={e => setApplyForm(prev => ({ ...prev, consentGiven: e.target.checked }))}
                    className="mt-1 h-3.5 w-3.5 border-slate-300 rounded text-slate-800 focus:ring-slate-500"
                  />
                  <label htmlFor="consent-check" className="text-[11px] leading-relaxed text-slate-600 select-none">
                    <strong className="text-slate-800 flex items-center gap-1"><ShieldCheck size={14} className="text-emerald-500 inline" /> Consentement RGPD obligatoire :</strong> 
                    En cochant cette case, j’autorise TalentFlow ainsi que ses filiales de recrutement à conserver mes pièces jointes (CV) ainsi que mes coordonnées de contact afin d'évaluer mon profil. Les données seront hébergées en Europe de manière sécurisée et purgées sous les 2 ans après notre dernier contact.
                  </label>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsApplying(false)}
                  className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!applyForm.firstName || !applyForm.lastName || !applyForm.email) {
                      setFormErrors("Veuillez remplir l'ensemble des champs requis de contact.");
                      return;
                    }
                    if (!applyForm.consentGiven) {
                      setFormErrors("Consentement RGPD obligatoire pour continuer.");
                      return;
                    }
                    setFormErrors('');
                    setApplyStep(2);
                  }}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  Continuer <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CV drag and drop upload */}
          {applyStep === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Téléversez votre CV <span className="text-rose-500">*</span></label>
                <span className="text-[10px] text-slate-400 block pb-1">Format autorisés : PDF, DOCX (Taille max de 5 Mo)</span>
                
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center transition-all ${
                    dragActive 
                      ? 'border-indigo-500 bg-indigo-50/50' 
                      : applyForm.resumeName 
                        ? 'border-emerald-300 bg-emerald-50/10' 
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                  }`}
                >
                  <UploadCloud size={32} className={applyForm.resumeName ? 'text-emerald-500' : 'text-slate-400'} />
                  
                  {applyForm.resumeName ? (
                    <div className="mt-3 space-y-1.5">
                      <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5 justify-center">
                        <FileText size={14} className="text-emerald-500" /> {applyForm.resumeName} ({applyForm.resumeSize} Mo)
                      </p>
                      <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 text-[10px] px-2.5 py-1 rounded inline-block font-medium">
                        ✨ Optionnel : Option de présélection active. Compétences détectées !
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1">
                        {uploadedSkills.map((sk, index) => (
                          <span key={index} className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs text-slate-600">Glissez-déposez votre CV ici, ou</p>
                      <label className="text-xs text-indigo-600 font-bold hover:underline cursor-pointer">
                        Parcourir vos fichiers locaux
                        <input
                          type="file"
                          accept=".pdf,.docx"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {applyForm.resumeName && (
                <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-2 text-slate-600">
                  <CheckCircle size={14} className="text-emerald-500" />
                  <span className="text-[11px]">Le fichier respecte les limites règlementaires de conformité RGPD.</span>
                </div>
              )}

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setApplyStep(1)}
                  className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Étape précédente
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!applyForm.resumeName) {
                      setFormErrors("Veuillez téléverser votre CV d'abord.");
                      return;
                    }
                    setFormErrors('');
                    setApplyStep(3);
                  }}
                  className="px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  Continuer <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: custom questions + cover letter */}
          {applyStep === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Lettre de Motivation / Intro court</label>
                <textarea
                  value={applyForm.coverLetter}
                  onChange={e => setApplyForm(prev => ({ ...prev, coverLetter: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400 h-24"
                  placeholder="Expliquez brièvement votre intérêt..."
                />
              </div>

              {applyForm.answers.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide">
                    Questionnaire Recruteur Personnalisé
                  </h4>
                  {applyForm.answers.map((answerObj, idx) => (
                    <div key={idx} className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Q : {answerObj.question} <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={answerObj.answer}
                        onChange={e => {
                          const val = e.target.value;
                          setApplyForm(prev => {
                            const updated = [...prev.answers];
                            updated[idx] = { ...updated[idx], answer: val };
                            return { ...prev, answers: updated };
                          });
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400"
                        placeholder="Rédigez votre réponse ici..."
                        required
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setApplyStep(2)}
                  className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Étape précédente
                </button>
                <button
                  type="button"
                  onClick={submitApplication}
                  className="px-4 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-emerald-400 shadow flex items-center gap-1 cursor-pointer animate-bounce"
                >
                  Soumettre ma Candidature <CheckCircle size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TRACK STATUS AND APPLICATIONS TIMELINE TAB */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 animate-fadeIn">
          {myApplications.length === 0 ? (
            <div className="bg-white border rounded-2xl p-8 text-center text-slate-500 space-y-3 shadow-sm">
              <Clock size={36} className="mx-auto text-slate-300" />
              <p className="text-xs font-medium">Vous n’avez déposé aucune candidature sous l'adresse e-mail <strong>{applyForm.email}</strong>.</p>
              <button 
                onClick={() => setActiveTab('listings')}
                className="bg-slate-900 text-white text-xs px-4 py-1.5 rounded-lg font-bold hover:bg-slate-800 transition-all cursor-pointer"
              >
                Découvrir les offres
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <h3 className="text-sm font-semibold text-slate-800">
                Suivi de vos {myApplications.length} candidatures en cours (Persistance synchronisée)
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {myApplications.map(app => (
                  <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400">ID Candidature: {app.id}• Déposé le: {app.createdAt}</span>
                        <h4 className="font-sans font-bold text-slate-950 text-base">
                          {app.offerTitle}
                        </h4>
                      </div>
                      <div>
                        {app.status === 'Accepté' ? (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full">
                            ✨ Proposition acceptée !
                          </span>
                        ) : app.status === 'Refusé' ? (
                          <span className="text-xs font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
                            Dossier non retenu
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                            Etape active: {app.status}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stepper tracker timeline */}
                    <div className="space-y-3 pt-1">
                      <span className="text-[10px] uppercase text-slate-400 font-bold block">Chronologie du Pipeline :</span>
                      <div className="grid grid-cols-5 gap-1.5 sm:gap-3 text-center text-[10px] sm:text-xs">
                        {getTimelineSteps(app.status).map((st, idx) => (
                          <div key={idx} className="space-y-1.5 flex flex-col items-center">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold relative ${
                              st.current 
                                ? 'bg-indigo-600 text-white border-2 border-indigo-300 animate-pulse' 
                                : st.completed 
                                  ? 'bg-emerald-500 text-white' 
                                  : 'bg-slate-100 text-slate-400'
                            }`}>
                              {idx + 1}
                            </div>
                            <span className={`font-medium leading-none whitespace-nowrap ${st.current ? 'text-indigo-600 font-bold' : st.completed ? 'text-slate-800' : 'text-slate-400'}`}>
                              {st.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Scheduled Interviews associated */}
                    {app.interviews && app.interviews.length > 0 && (
                      <div className="bg-slate-50/80 border border-slate-150 p-3.5 rounded-xl space-y-2 mt-2">
                        <span className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1">
                          <Clock size={12} className="text-indigo-600 animate-spin" /> Entretien planifié par les RH :
                        </span>
                        {app.interviews.map((intr, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                            <div>
                              <strong className="text-slate-800">Entretien {intr.type}</strong>
                              <p className="text-slate-500 text-[10px] font-mono mt-0.5">Le {intr.date} à {intr.time}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {intr.status === 'Planifié' ? (
                                <span className="bg-amber-100 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded border border-amber-200">
                                  Confirmation requise
                                </span>
                              ) : (
                                <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded">
                                  Passé
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MON PROFIL & EMAIL ALERTS */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {/* Saved profile info */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <User size={16} /> Édition de mon dossier Candidat
            </h3>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Statut RGPD européen</span>
                  <strong className="text-emerald-600">Conforme (Consenti)</strong>
                </div>
                <span className="text-[10px] bg-emerald-100 font-bold px-2 py-0.5 rounded text-emerald-800">
                  Actif
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Adresse E-mail</span>
                <input 
                  type="text" 
                  value={applyForm.email} 
                  disabled
                  className="w-full bg-slate-100 border border-slate-200 rounded p-2 text-slate-500 font-mono text-xs"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Téléphone</span>
                <input 
                  type="text" 
                  value={applyForm.phone} 
                  onChange={e => setApplyForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 font-mono text-xs"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Auto-éval compétences détectées</span>
                <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 border border-slate-150 rounded-lg min-h-[40px]">
                  {uploadedSkills.length > 0 ? (
                    uploadedSkills.map((sk, index) => (
                      <span key={index} className="bg-indigo-50 border border-indigo-150 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {sk}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 italic text-[10px] p-0.5">Glissez votre CV à l'étape 2 pour peupler vos skills.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Email alerts setup */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Bell size={16} /> Gestion de mes alertes mail (Récord local)
            </h3>
            
            <form onSubmit={handleAddAlert} className="flex gap-2">
              <input
                type="text"
                placeholder="Ex. React, DevOps, PM"
                value={newAlertSearch}
                onChange={e => setNewAlertSearch(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400"
              />
              <button
                type="submit"
                className="bg-slate-900 text-white rounded-lg text-xs font-bold py-1.5 px-4 hover:bg-slate-800 cursor-pointer"
              >
                Créer l'alerte
              </button>
            </form>

            <div className="space-y-2 pt-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Alertes actives :</span>
              {alerts.length === 0 ? (
                <p className="text-xs text-slate-400 italic">Aucune alerte paramétrée.</p>
              ) : (
                alerts.map(al => (
                  <div key={al.id} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-150 text-xs text-slate-700">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle size={12} className="text-emerald-500" />
                      <span>Recherche : <strong>"{al.search}"</strong> ({al.contract})</span>
                    </div>
                    <button
                      onClick={() => handleDeleteAlert(al.id)}
                      className="text-slate-400 hover:text-rose-500 cursor-pointer p-0.5"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
