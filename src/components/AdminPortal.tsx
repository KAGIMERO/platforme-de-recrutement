/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Trash2, 
  Download, 
  Settings, 
  Clock, 
  Lock, 
  CheckCircle, 
  AlertTriangle,
  FileCheck,
  UserCheck,
  Briefcase
} from 'lucide-react';
import { UserRole } from '../types';

interface AdminPortalProps {
  currentRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  retentionMonths: number;
  onSetRetentionMonths: (months: number) => void;
  consentMessage: string;
  onSetConsentMessage: (msg: string) => void;
  onPurgeAllMockData: () => void;
  onDownloadGdprJson: () => void;
}

export default function AdminPortal({
  currentRole,
  onChangeRole,
  retentionMonths,
  onSetRetentionMonths,
  consentMessage,
  onSetConsentMessage,
  onPurgeAllMockData,
  onDownloadGdprJson
}: AdminPortalProps) {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [purgeSuccess, setPurgeSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handlePurgeAction = () => {
    const confirm = window.confirm("ATTENTION : Cette action va réinitialiser l'ensemble des candidatures et des CVs stockés dans le système TalentFlow. Voulez-vous continuer ?");
    if (confirm) {
      onPurgeAllMockData();
      setPurgeSuccess(true);
      setTimeout(() => setPurgeSuccess(false), 3000);
    }
  };

  return (
    <div id="admin-portal-root" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
      {/* 1. ROLE PLAYGROUND SIMULATOR COCKPIT */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <Settings size={16} /> Cockpit de simulation de rôles JWT
        </h3>
        
        <p className="text-xs text-slate-500 leading-relaxed">
          Pour les besoins d'évaluation de l'application SaaS ATS, vous pouvez basculer instantanément de rôle utilisateur. En production, cela est régi par des jetons sécurisés cryptographiques <strong>JWT (JSON Web Tokens)</strong>.
        </p>

        <div className="space-y-2.5">
          <button
            onClick={() => onChangeRole('CANDIDAT')}
            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
              currentRole === 'CANDIDAT'
                ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs block">Portail Candidat</span>
              <span className="text-[10px] text-slate-400 font-mono block">Thomas Dubois (thomas.dubois@gmail.com)</span>
            </div>
            <UserCheck size={16} className={currentRole === 'CANDIDAT' ? 'text-emerald-400' : 'text-slate-400'} />
          </button>

          <button
            onClick={() => onChangeRole('RECRUTEUR')}
            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
              currentRole === 'RECRUTEUR'
                ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs block">Portail Recruteur & RH</span>
              <span className="text-[10px] text-slate-400 font-mono block">Sophie RH (sophie.rh@talentflow.com)</span>
            </div>
            <Briefcase size={16} className={currentRole === 'RECRUTEUR' ? 'text-emerald-400' : 'text-slate-400'} />
          </button>

          <button
            onClick={() => onChangeRole('ADMIN')}
            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
              currentRole === 'ADMIN'
                ? 'bg-slate-900 border-slate-900 text-white font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs block">Super Administrateur</span>
              <span className="text-[10px] text-slate-400 font-mono block">DPO / Admin (admin@talentflow.eu)</span>
            </div>
            <ShieldCheck size={16} className={currentRole === 'ADMIN' ? 'text-emerald-400' : 'text-slate-400'} />
          </button>
        </div>
      </div>

      {/* 2. GDPR PARAMETERS CONFIGURATION */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm md:col-span-2 space-y-4">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
          <ShieldCheck size={16} className="text-emerald-500" /> Options de Conformité Règlementation RGPD Stricte
        </h3>

        <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
          {/* Retention period slider */}
          <div className="space-y-1 bg-slate-50 border border-slate-150 rounded-xl p-3.5 space-y-2">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-700 flex items-center gap-1">
                <Clock size={14} className="text-slate-500" /> Durée limite de conservation des données candidat :
              </label>
              <span className="bg-indigo-100 text-indigo-800 font-mono font-bold px-2 py-0.5 rounded text-[10px]">
                {retentionMonths} Mois (max 2 ans)
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Le RGPD impose une durée raisonnable d'inactivité avant la purge automatique des CVs. La recommandation de la CNIL est de 24 mois maximum.
            </p>
            <input
              type="range"
              min="6"
              max="36"
              step="6"
              value={retentionMonths}
              onChange={e => onSetRetentionMonths(Number(e.target.value))}
              className="w-full accent-slate-800 cursor-ew-resize mt-1"
            />
          </div>

          {/* Consent Statement editor */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700 flex items-center gap-1">
              <FileCheck size={14} className="text-slate-500" /> Texte de consentement à soumettre au candidat :
            </label>
            <textarea
              value={consentMessage}
              onChange={e => onSetConsentMessage(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 font-sans h-20"
              placeholder="En cochant cette case, j'accepte que mes données..."
            />
          </div>

          {/* Droit a la portabilite & droit a l'oubli interactive elements */}
          <div className="border-t border-slate-100 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Download complete json */}
            <div className="bg-emerald-50/20 border border-emerald-100 rounded-xl p-3 space-y-1">
              <strong className="text-emerald-800 text-[11px] block">Droit à la portability (Export Candidat)</strong>
              <p className="text-[10px] text-slate-500">Télécharger la structure de données complète d'un utilisateur sous forme structurée JSON lisible par machine.</p>
              <button
                type="button"
                onClick={onDownloadGdprJson}
                className="mt-1.5 flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[10px] py-1 px-2.5 rounded shadow-xs cursor-pointer"
              >
                <Download size={11} /> Télécharger mon JSON RGPD
              </button>
            </div>

            {/* Account deletion right to forgotten */}
            <div className="bg-rose-50/20 border border-rose-100 rounded-xl p-3 space-y-1">
              <strong className="text-rose-800 text-[11px] block">Droit à l'oubli (Purge totale)</strong>
              <p className="text-[10px] text-slate-500">Purge définitive de l'intégralité des candidatures fictives et des CVs joints pour simuler un audit de conformité.</p>
              
              <button
                type="button"
                onClick={handlePurgeAction}
                className="mt-1.5 flex items-center gap-1 bg-rose-600 hover:bg-rose-500 text-white font-semibold text-[10px] py-1 px-2.5 rounded shadow-xs cursor-pointer"
              >
                <Trash2 size={11} /> Réinitialiser le système
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-slate-150">
            <div className="text-[10px] text-slate-400 font-mono italic">
              * Les paramètres sont conservés en état réactif local.
            </div>
            
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-1.5 px-4 rounded-lg cursor-pointer"
            >
              Enregistrer les Règles RGPD
            </button>
          </div>
        </form>

        {saveSuccess && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-2.5 rounded-lg text-center font-medium animate-fadeIn">
            ✓ Les règles de protection des données et d'expiration RGPD ont été enregistrées avec succès !
          </div>
        )}

        {purgeSuccess && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs p-2.5 rounded-lg text-center font-medium animate-fadeIn">
            ✓ Le système d'information TalentFlow a été réinitialisé en état stable initial.
          </div>
        )}
      </div>
    </div>
  );
}
