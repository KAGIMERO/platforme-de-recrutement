/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  BarChart, 
  Users, 
  Calendar, 
  CheckCircle, 
  Mail, 
  Download, 
  FileText, 
  Filter, 
  ArrowRight, 
  Star, 
  MessageSquare, 
  X, 
  Check, 
  AlertCircle,
  TrendingUp,
  Clock,
  ExternalLink,
  Edit2
} from 'lucide-react';
import { 
  JobOffer, 
  CandidateApplication, 
  PipelineStep, 
  INITIAL_OFFERS, 
  OfferStatus, 
  ContractType, 
  WorkMode, 
  DEFAULT_EMAIL_TEMPLATES, 
  EmailTemplate 
} from '../types';

interface RecruiterPortalProps {
  jobs: JobOffer[];
  applications: CandidateApplication[];
  onAddJob: (job: JobOffer) => void;
  onUpdateJob: (id: string, updated: Partial<JobOffer>) => void;
  onUpdateApplicationStep: (appId: string, step: PipelineStep) => void;
  onAddNote: (appId: string, note: string) => void;
  onSetScore: (appId: string, score: number) => void;
  onScheduleInterview: (appId: string, interview: { type: 'RH' | 'Technique' | 'Final'; date: string; time: string }) => void;
}

export default function RecruiterPortal({
  jobs,
  applications,
  onAddJob,
  onUpdateJob,
  onUpdateApplicationStep,
  onAddNote,
  onSetScore,
  onScheduleInterview
}: RecruiterPortalProps) {
  // Navigation inside Recruiter Portal
  const [activeTab, setActiveTab] = useState<'kpis' | 'pipeline' | 'jobs' | 'templates'>('pipeline');

  // Selected candidate for detail view modal
  const [selectedApp, setSelectedApp] = useState<CandidateApplication | null>(null);

  // New Job Offer Creator State
  const [isCreatingJob, setIsCreatingJob] = useState(false);
  const [newJobForm, setNewJobForm] = useState({
    title: '',
    department: 'Engineering',
    location: '',
    contractType: 'CDI' as ContractType,
    workMode: 'Hybride' as WorkMode,
    salaryMin: 45000,
    salaryMax: 65000,
    description: '',
    requirements: '',
    questions: 'Quelle est votre experience ?'
  });

  // Note text input
  const [newNoteText, setNewNoteText] = useState('');

  // Interview Planner Form State
  const [isPlanningInterview, setIsPlanningInterview] = useState(false);
  const [interviewForm, setInterviewForm] = useState({
    type: 'RH' as 'RH' | 'Technique' | 'Final',
    date: '2026-06-15',
    time: '14:00'
  });

  // Email template selected on fly
  const [activeTemplateId, setActiveTemplateId] = useState<string>('emp-1');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [emailTriggeredStatus, setEmailTriggeredStatus] = useState(false);

  // Filter pipeline candidate by specific offer
  const [selectedOfferFilter, setSelectedOfferFilter] = useState<string>('Tous');

  // Recruiter Dashboard KPI Calculator
  const activeJobsCount = jobs.filter(j => j.status === 'publiée').length;
  const totalAppsCount = applications.length;
  const scheduledInterviewsCount = applications.flatMap(app => app.interviews || []).filter(i => i.status === 'Planifié').length;
  const averageHiringTimeDays = 18.5;

  // Pipeline Steps
  const PIPELINE_COLUMNS: PipelineStep[] = [
    'Nouveau',
    'Pré-qualifié',
    'Entretien RH',
    'Entretien technique',
    'Offre envoyée',
    'Accepté',
    'Refusé'
  ];

  // Colors mapping for pipeline steps
  const getStepColorClass = (step: PipelineStep) => {
    switch (step) {
      case 'Nouveau': return 'border-t-blue-500 bg-blue-50/50';
      case 'Pré-qualifié': return 'border-t-teal-500 bg-teal-50/50';
      case 'Entretien RH': return 'border-t-amber-500 bg-amber-50/50';
      case 'Entretien technique': return 'border-t-purple-500 bg-purple-50/50';
      case 'Offre envoyée': return 'border-t-orange-500 bg-orange-50/50';
      case 'Accepté': return 'border-t-emerald-500 bg-emerald-50/50';
      case 'Refusé': return 'border-t-slate-400 bg-slate-50/50';
    }
  };

  // Convert templates to actual customer text on fly
  const loadEmailTemplate = (templateId: string, app: CandidateApplication) => {
    const template = DEFAULT_EMAIL_TEMPLATES.find(t => t.id === templateId);
    if (!template) return;
    
    let renderedSubject = template.subject
      .replace('{{PRENOM}}', app.firstName)
      .replace('{{OFFRE_TITRE}}', app.offerTitle);
      
    let renderedBody = template.body
      .replace('{{PRENOM}}', app.firstName)
      .replace('{{OFFRE_TITRE}}', app.offerTitle);

    setEmailSubject(renderedSubject);
    setEmailBody(renderedBody);
  };

  // Export applications to CSV file
  const handleExportCSV = () => {
    const header = "ID_Application,ID_Offre,Titre_Poste,Candidat_Nom,Candidat_Prenom,Email,Telephone,Score_Interne,Etape_Actuelle,Consentement_RGPD\n";
    const rows = applications.map(app => 
      `"${app.id}","${app.offerId}","${app.offerTitle}","${app.lastName}","${app.firstName}","${app.email}","${app.phone}",${app.score},"${app.status}",${app.consentGiven}`
    ).join("\n");
    
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + encodeURIComponent(header + rows);
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", `TalentFlow_Candidates_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Create active offer submit handler
  const handleCreateJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobForm.title || !newJobForm.location) return;

    const newOffer: JobOffer = {
      id: 'off-' + Date.now(),
      title: newJobForm.title,
      department: newJobForm.department,
      location: newJobForm.location,
      contractType: newJobForm.contractType,
      workMode: newJobForm.workMode,
      salaryMin: Number(newJobForm.salaryMin),
      salaryMax: Number(newJobForm.salaryMax),
      description: newJobForm.description || "Aucune description fournie.",
      requirements: newJobForm.requirements ? newJobForm.requirements.split(',').map(r => r.trim()) : [],
      responsibilities: ["Contribuer aux sprints d'itération produit", "Maintenir un code typé"],
      questions: newJobForm.questions ? [newJobForm.questions] : [],
      status: 'publiée',
      createdAt: new Date().toISOString().split('T')[0],
      viewsCount: 15,
      clicksCount: 3
    };

    onAddJob(newOffer);
    setIsCreatingJob(false);
    setNewJobForm({
      title: '',
      department: 'Engineering',
      location: '',
      contractType: 'CDI',
      workMode: 'Hybride',
      salaryMin: 45000,
      salaryMax: 65000,
      description: '',
      requirements: '',
      questions: 'Quelle est votre experience ?'
    });
  };

  const selectAndFillCandidate = (app: CandidateApplication) => {
    setSelectedApp(app);
    loadEmailTemplate('emp-1', app);
    setEmailTriggeredStatus(false);
  };

  return (
    <div id="recruiter-portal-root" className="space-y-6">
      {/* Super Header stats bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex flex-row flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'pipeline'
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-600'
            }`}
          >
            Pipeline & Kanban
          </button>
          <button
            onClick={() => setActiveTab('kpis')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'kpis'
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-600'
            }`}
          >
            Statistiques & KPIs
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
              activeTab === 'jobs'
                ? 'bg-slate-900 text-white'
                : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-600'
            }`}
          >
            Offres d'Emplois (CRUD)
          </button>
        </div>

        <div className="flex gap-2 self-end">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold py-1.5 px-3 rounded-lg shadow-sm cursor-pointer"
          >
            <Download size={13} /> Export CSV Candidates
          </button>
          
          <button
            onClick={() => setIsCreatingJob(true)}
            className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-1.5 px-3.5 rounded-lg shadow cursor-pointer"
          >
            <Plus size={14} /> Publier une offre
          </button>
        </div>
      </div>

      {/* 1. PIPELINE & VISUAL KANBAN TAB */}
      {activeTab === 'pipeline' && (
        <div className="space-y-5 animate-fadeIn">
          {/* Top filtering controller */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div className="flex items-center gap-2">
              <Filter size={15} className="text-slate-500" />
              <span className="text-xs text-slate-600 font-medium">Filtrer le pipeline par offre :</span>
              <select
                value={selectedOfferFilter}
                onChange={e => setSelectedOfferFilter(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs rounded-lg py-1 px-2.5 focus:outline-none focus:ring-1 focus:ring-slate-400"
              >
                <option value="Tous">Toutes les offres d'emplois ({publishedOffersCount(jobs)} actives)</option>
                {jobs.map(j => (
                  <option key={j.id} value={j.id}>{j.title}</option>
                ))}
              </select>
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              💡 Glissez-déposez ou cliquez sur les boutons directionnels pour faire évoluer l'état d'un candidat.
            </div>
          </div>

          {/* Actual Kanban Columns grid container */}
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-[1200px]" style={{ height: 'calc(100vh - 380px)', minHeight: '450px' }}>
              {PIPELINE_COLUMNS.map(step => {
                const stepApplications = applications.filter(app => {
                  const matchStep = app.status === step;
                  const matchOffer = selectedOfferFilter === 'Tous' || app.offerId === selectedOfferFilter;
                  return matchStep && matchOffer;
                });

                return (
                  <div 
                    key={step}
                    className={`flex-1 flex flex-col rounded-xl border border-slate-200 bg-white/40 overflow-hidden relative shadow-sm ${getStepColorClass(step)}`}
                  >
                    {/* Column Header */}
                    <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[11px] font-sans font-bold text-slate-800 truncate">
                          {step}
                        </span>
                        <span className="bg-slate-200 text-slate-700 font-mono font-bold text-[9px] px-1.5 py-0.5 rounded-full flex-shrink-0">
                          {stepApplications.length}
                        </span>
                      </div>
                    </div>

                    {/* Column candidates list */}
                    <div className="p-2 gap-3 flex flex-col overflow-y-auto flex-1 h-full min-h-[300px] bg-slate-50/20">
                      {stepApplications.length === 0 ? (
                        <div className="text-[10px] text-slate-400 text-center py-6 italic border border-dashed border-slate-150 rounded-lg m-1">
                          Aucun dossier
                        </div>
                      ) : (
                        stepApplications.map(app => (
                          <div
                            key={app.id}
                            onClick={() => selectAndFillCandidate(app)}
                            className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:ring-1 hover:ring-slate-400 transition-all cursor-pointer space-y-2 group relative"
                          >
                            <div className="space-y-1">
                              <span className="text-[9px] text-slate-400 font-mono flex items-center gap-1">
                                <Clock size={10} /> {app.createdAt}
                              </span>
                              <h5 className="font-sans font-bold text-[12px] text-slate-900 group-hover:text-indigo-600 truncate">
                                {app.lastName} {app.firstName}
                              </h5>
                              <p className="text-[10px] text-slate-600 truncate font-semibold">
                                {app.offerTitle}
                              </p>
                            </div>

                            {/* Skills tags preview */}
                            <div className="flex flex-wrap gap-1">
                              {app.skills.slice(0, 3).map((sk, index) => (
                                <span key={index} className="text-[8px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-medium">
                                  {sk}
                                </span>
                              ))}
                              {app.skills.length > 3 && (
                                <span className="text-[8px] text-slate-400 font-mono font-bold">
                                  +{app.skills.length - 3}
                                </span>
                              )}
                            </div>

                            {/* Ratings stars */}
                            <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-400">
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map(starIdx => (
                                  <Star 
                                    key={starIdx} 
                                    size={10} 
                                    className={`${starIdx <= app.score ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                                  />
                                ))}
                              </div>
                              
                              {/* Quick Move Action Trigger layout */}
                              <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                                {getColumnTargetSteps(step).map((targetStep, i) => (
                                  <button
                                    key={i}
                                    title={`Déplacer vers: ${targetStep}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onUpdateApplicationStep(app.id, targetStep);
                                    }}
                                    className="p-1 hover:bg-slate-150 rounded text-slate-600 font-bold border border-slate-100 flex items-center justify-center cursor-pointer hover:border-slate-300"
                                  >
                                    <ArrowRight size={8} />
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. KPIS & TRAFFIC STATS TAB */}
      {activeTab === 'kpis' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Stat Cards Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Users size={20} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Candidatures</span>
                <strong className="text-xl font-sans font-bold text-slate-800">{totalAppsCount}</strong>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle size={20} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Offres Actives</span>
                <strong className="text-xl font-sans font-bold text-slate-800">{activeJobsCount}</strong>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <Calendar size={20} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Entretiens Planifiés</span>
                <strong className="text-xl font-sans font-bold text-slate-800">{scheduledInterviewsCount}</strong>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                <Clock size={20} />
              </div>
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">Délai Embauche Moyen</span>
                <strong className="text-xl font-sans font-bold text-slate-800">{averageHiringTimeDays} j</strong>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Offer Views Analytics panel */}
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                <BarChart size={16} /> Statistiques d'audience et taux de conversion par Offre
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="p-2.5">Titre du Poste de Recrutement</th>
                      <th className="p-2.5 text-center">Vues</th>
                      <th className="p-2.5 text-center">Clicks</th>
                      <th className="p-2.5 text-center">Inscriptions/CVs</th>
                      <th className="p-2.5 text-center">Ratio de conversion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {jobs.map(job => {
                      const cvsCount = applications.filter(app => app.offerId === job.id).length;
                      const conversionRate = job.viewsCount > 0 ? Math.round((cvsCount / job.viewsCount) * 100 * 10) / 10 : 0;
                      return (
                        <tr key={job.id} className="hover:bg-slate-50/50">
                          <td className="p-2.5 font-bold text-slate-800">{job.title}</td>
                          <td className="p-2.5 text-center font-mono">{job.viewsCount}</td>
                          <td className="p-2.5 text-center font-mono">{job.clicksCount}</td>
                          <td className="p-2.5 text-center font-mono">{cvsCount}</td>
                          <td className="p-2.5 text-center font-mono">
                            <span className="text-emerald-600 bg-emerald-50 px-2 rounded-full font-bold">
                              {conversionRate}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Application source logs */}
            <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                <TrendingUp size={16} /> Sources d'acquisition des Talents
              </h3>
              
              <div className="space-y-3">
                <SourceProgressRow label="LinkedIn Recruteur" count={122} percent={50} bgClass="bg-blue-600" />
                <SourceProgressRow label="Candidature Directe / Site" count={73} percent={30} bgClass="bg-emerald-600" />
                <SourceProgressRow label="Flots d'Indeed / Pôle Emploi" count={36} percent={15} bgClass="bg-amber-600" />
                <SourceProgressRow label="Cooptation Interne" count={12} percent={5} bgClass="bg-purple-600" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CRUD OFFER MANAGER TAB */}
      {activeTab === 'jobs' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-[10px] text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Titre de l’Offre d’Emploi</th>
                  <th className="p-3">Département</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Lieu</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map(job => (
                  <tr key={job.id} className="hover:bg-slate-50/50">
                    <td className="p-3">
                      <strong className="text-slate-800 font-bold block">{job.title}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">Date: {job.createdAt}</span>
                    </td>
                    <td className="p-3 font-mono">{job.department}</td>
                    <td className="p-3">{job.contractType} / {job.workMode}</td>
                    <td className="p-3">{job.location}</td>
                    <td className="p-3">
                      <select
                        value={job.status}
                        onChange={e => onUpdateJob(job.id, { status: e.target.value as OfferStatus })}
                        className="p-1 bg-white border border-slate-200 text-slate-700 text-[11px] font-sans font-bold rounded"
                      >
                        <option value="brouillon">brouillon (Interne)</option>
                        <option value="publiée">publiée (Candidats)</option>
                        <option value="pourvu">pourvu (Pourvu)</option>
                        <option value="archivée">archivée (Archivé)</option>
                      </select>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onUpdateJob(job.id, { status: 'archivée' })}
                        title="Archiver l'offre"
                        disabled={job.status === 'archivée'}
                        className="text-slate-400 hover:text-rose-500 disabled:opacity-30 p-1 cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DETAILED CANDIDATE MODAL / PROFILE EXPLORER */}
      {selectedApp && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-2xl">
              <div>
                <span className="text-[10px] text-slate-400 block font-mono">
                  Détail du Dossier • ID: {selectedApp.id}
                </span>
                <h3 className="font-sans font-bold text-slate-900 text-lg leading-tight">
                  {selectedApp.lastName} {selectedApp.firstName}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedApp(null)}
                className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content Body Grid */}
            <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column: Personal info & CV answers */}
              <div className="md:col-span-2 space-y-5">
                {/* Info contact */}
                <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-medium">Poste visé</span>
                    <strong className="text-slate-800 block text-sm">{selectedApp.offerTitle}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-medium">Date de Candidature</span>
                    <strong className="text-slate-700 block font-mono">{selectedApp.createdAt}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-medium">Adresse E-mail</span>
                    <strong className="text-slate-700 block font-mono">{selectedApp.email}</strong>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-medium">Téléphone</span>
                    <strong className="text-slate-700 block font-mono">{selectedApp.phone || 'Non spécifié'}</strong>
                  </div>
                </div>

                {/* Cover letter */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide">
                    Lettre de Motivation / Commentaire introductif
                  </h4>
                  <p className="text-xs text-slate-600 bg-slate-50 hover:bg-slate-100/50 p-3.5 border border-slate-150 rounded-xl leading-relaxed text-justify whitespace-pre-wrap">
                    {selectedApp.coverLetter || "Aucune lettre de motivation fournie."}
                  </p>
                </div>

                {/* Screening answers */}
                {selectedApp.answers && selectedApp.answers.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-sans font-bold text-slate-800 uppercase tracking-wide">
                      Réponses au Questionnaire de Sélection
                    </h4>
                    <div className="space-y-2">
                      {selectedApp.answers.map((ans, idx) => (
                        <div key={idx} className="bg-slate-50 p-3 border border-slate-150 rounded-xl text-xs">
                          <strong className="text-slate-800 block mb-1">Q : {ans.question}</strong>
                          <span className="text-slate-600 italic block">R : {ans.answer || "Pas de réponse"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CV Storage */}
                <div className="bg-emerald-50/20 border border-emerald-100 rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                      <FileText size={18} />
                    </div>
                    <div>
                      <strong className="text-xs text-slate-800 block">{selectedApp.resumeName}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">Stocké de manière sécurisée sur AWS S3</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert(`Téléchargement sécurisé simulé du CV: ${selectedApp.resumeName}`)}
                    className="p-1 text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
                  >
                    Visualiser <ExternalLink size={12} />
                  </button>
                </div>
              </div>

              {/* Right Column: Recruiter grading & notes & interviews */}
              <div className="md:col-span-1 border-t md:border-t-0 md:border-l border-slate-200 md:pl-5 space-y-5">
                {/* PIPELINE UPDATE ACTION */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide block">Changer d'Étape (Pipeline)</label>
                  <select
                    value={selectedApp.status}
                    onChange={(e) => onUpdateApplicationStep(selectedApp.id, e.target.value as PipelineStep)}
                    className="w-full bg-white border border-slate-200 text-slate-700 text-xs rounded-lg p-1.5 focus:outline-none focus:ring-1 focus:ring-slate-400"
                  >
                    {PIPELINE_COLUMNS.map(column => (
                      <option key={column} value={column}>{column}</option>
                    ))}
                  </select>
                </div>

                {/* RATING ACTION */}
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide block">Évaluation Interne :</span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((starIdx) => (
                      <button
                        key={starIdx}
                        onClick={() => onSetScore(selectedApp.id, starIdx)}
                        className="hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Star 
                          size={18} 
                          className={`${
                            starIdx <= selectedApp.score 
                              ? 'text-amber-400 fill-amber-400' 
                              : 'text-slate-200 hover:text-amber-300'
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* INTERNAL NOTES LIST */}
                <div className="space-y-2">
                  <span className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide block">
                    Notes et Commentaires ({selectedApp.notes?.length || 0})
                  </span>
                  <div className="space-y-2 max-h-[140px] overflow-y-auto">
                    {selectedApp.notes && selectedApp.notes.map(note => (
                      <div key={note.id} className="bg-slate-50 border border-slate-150 p-2.5 rounded-lg text-[11px] leading-relaxed">
                        <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1">
                          <strong>{note.author}</strong>
                          <span>Le {note.createdAt.split('T')[0]}</span>
                        </div>
                        <p className="text-slate-600">{note.content}</p>
                      </div>
                    ))}
                  </div>

                  {/* Add note */}
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Ajouter un avis interne..."
                      value={newNoteText}
                      onChange={e => setNewNoteText(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800"
                    />
                    <button
                      onClick={() => {
                        if (!newNoteText.trim()) return;
                        onAddNote(selectedApp.id, newNoteText);
                        setNewNoteText('');
                      }}
                      className="bg-slate-900 hover:bg-slate-800 text-white p-2 rounded-lg text-xs"
                    >
                      OK
                    </button>
                  </div>
                </div>

                {/* INTERVIEW PLANNER TRIGGER */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide block">
                    Coordination d'Agenda (Entretiens)
                  </span>
                  
                  {isPlanningInterview ? (
                    <div className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg space-y-2 text-xs">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400">Type de Rencontre :</label>
                        <select
                          value={interviewForm.type}
                          onChange={e => setInterviewForm(prev => ({ ...prev, type: e.target.value as any }))}
                          className="w-full bg-white border border-slate-200 p-1 text-xs text-slate-700"
                        >
                          <option value="RH">RH (1er tour)</option>
                          <option value="Technique">Technique</option>
                          <option value="Final">Final (Direction)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Date :</label>
                          <input
                            type="date"
                            value={interviewForm.date}
                            onChange={e => setInterviewForm(prev => ({ ...prev, date: e.target.value }))}
                            className="w-full bg-white border border-slate-200 p-1 text-[11px] text-slate-700 font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Heure :</label>
                          <input
                            type="time"
                            value={interviewForm.time}
                            onChange={e => setInterviewForm(prev => ({ ...prev, time: e.target.value }))}
                            className="w-full bg-white border border-slate-200 p-1 text-[11px] text-slate-700 font-mono"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between gap-2 pt-1">
                        <button
                          onClick={() => setIsPlanningInterview(false)}
                          className="text-[10px] text-slate-400"
                        >
                          Annuler
                        </button>
                        <button
                          onClick={() => {
                            onScheduleInterview(selectedApp.id, {
                              type: interviewForm.type,
                              date: interviewForm.date,
                              time: interviewForm.time
                            });
                            setIsPlanningInterview(false);
                            // Auto charge templates
                            loadEmailTemplate('emp-2', selectedApp);
                          }}
                          className="bg-emerald-500 text-slate-950 font-bold px-3 py-1 text-[10px] rounded hover:bg-emerald-400 cursor-pointer"
                        >
                          Enregistrer
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsPlanningInterview(true)}
                      className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold py-1.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus size={14} /> Planifier un Entretien
                    </button>
                  )}
                </div>

                {/* COLD EMAIL CORRESPONDENCE TEMPLATES */}
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <span className="text-[10px] font-sans font-bold text-slate-800 uppercase tracking-wide block">
                    Messagerie & Modèles de Recrutement
                  </span>
                  
                  <div className="space-y-1.5">
                    <select
                      value={activeTemplateId}
                      onChange={(e) => {
                        setActiveTemplateId(e.target.value);
                        loadEmailTemplate(e.target.value, selectedApp);
                      }}
                      className="w-full bg-white border border-slate-200 text-slate-700 text-[11px] font-sans rounded p-1"
                    >
                      {DEFAULT_EMAIL_TEMPLATES.map(temp => (
                        <option key={temp.id} value={temp.id}>{temp.name}</option>
                      ))}
                    </select>

                    <div className="p-2 bg-slate-950 rounded text-[9px] font-mono text-emerald-400 space-y-1 max-h-[140px] overflow-y-auto">
                      <div><span className="text-slate-500">Sujet:</span> {emailSubject}</div>
                      <div className="border-t border-slate-900 pt-1 text-slate-300 whitespace-pre-wrap">{emailBody}</div>
                    </div>

                    <button
                      onClick={() => {
                        setEmailTriggeredStatus(true);
                        setTimeout(() => setEmailTriggeredStatus(false), 3000);
                      }}
                      className="w-full bg-slate-950 text-white font-mono text-[10px] py-1.5 rounded hover:bg-slate-900 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Mail size={12} /> Envoyer l’E-mail (Simulé)
                    </button>

                    {emailTriggeredStatus && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-medium p-1.5 rounded text-center">
                        ✓ E-mail envoyé avec succès au candidat !
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CREER NEW OFFRES D'EMPLOIS */}
      {isCreatingJob && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="font-sans font-bold text-slate-900 text-base">
                Créer et Publier une Offre d'Emploi
              </h3>
              <button onClick={() => setIsCreatingJob(false)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateJobSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1 col-span-2">
                  <label className="font-bold text-slate-700">Intitulé du Poste <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Développeur Frontend React"
                    value={newJobForm.title}
                    onChange={e => setNewJobForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Département</label>
                  <select
                    value={newJobForm.department}
                    onChange={e => setNewJobForm(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Produit">Produit / Design</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="RH">Ressources Humaines</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Localisation <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Paris, France"
                    value={newJobForm.location}
                    onChange={e => setNewJobForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Type de Contrat</label>
                  <select
                    value={newJobForm.contractType}
                    onChange={e => setNewJobForm(prev => ({ ...prev, contractType: e.target.value as ContractType }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs"
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Alternance">Alternance</option>
                    <option value="Stage">Stage</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Présence</label>
                  <select
                    value={newJobForm.workMode}
                    onChange={e => setNewJobForm(prev => ({ ...prev, workMode: e.target.value as WorkMode }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs"
                  >
                    <option value="Sur site">Sur site</option>
                    <option value="Hybride">Hybride</option>
                    <option value="Télétravail">Télétravail</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Salaire Min (€)</label>
                  <input
                    type="number"
                    value={newJobForm.salaryMin}
                    onChange={e => setNewJobForm(prev => ({ ...prev, salaryMin: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Salaire Max (€)</label>
                  <input
                    type="number"
                    value={newJobForm.salaryMax}
                    onChange={e => setNewJobForm(prev => ({ ...prev, salaryMax: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description du poste</label>
                <textarea
                  placeholder="Objectif de la mission..."
                  value={newJobForm.description}
                  onChange={e => setNewJobForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs h-16 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Pré-requis (Séparés par virgule)</label>
                <input
                  type="text"
                  placeholder="React, TypeScript, 5 ans d'experience"
                  value={newJobForm.requirements}
                  onChange={e => setNewJobForm(prev => ({ ...prev, requirements: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreatingJob(false)}
                  className="px-4 py-1.5 border border-slate-200 rounded text-xs text-slate-500 hover:text-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded text-xs"
                >
                  Publier l'Offre
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Inline Subcomponent for active published jobs counter
function publishedOffersCount(jobs: JobOffer[]): number {
  return jobs.filter(j => j.status === 'publiée').length;
}

// Quick action target columns selector based on current step
function getColumnTargetSteps(currentStep: PipelineStep): PipelineStep[] {
  switch (currentStep) {
    case 'Nouveau': return ['Pré-qualifié', 'Refusé'];
    case 'Pré-qualifié': return ['Entretien RH', 'Refusé'];
    case 'Entretien RH': return ['Entretien technique', 'Refusé'];
    case 'Entretien technique': return ['Offre envoyée', 'Refusé'];
    case 'Offre envoyée': return ['Accepté', 'Refusé'];
    default: return [];
  }
}

// Helper visual subcomponents
interface SourceProgressRowProps {
  label: string;
  count: number;
  percent: number;
  bgClass: string;
}

function SourceProgressRow({ label, count, percent, bgClass }: SourceProgressRowProps) {
  return (
    <div className="space-y-1 text-xs text-slate-700">
      <div className="flex justify-between font-medium">
        <span>{label}</span>
        <span className="font-mono text-slate-500 font-semibold">{count} ({percent}%)</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${bgClass}`} style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}
