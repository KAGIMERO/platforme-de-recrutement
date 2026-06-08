/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Layers, 
  Database, 
  Globe, 
  Mail, 
  Cpu, 
  ShieldAlert, 
  CheckCircle, 
  Code, 
  ArrowRight, 
  Zap, 
  Lock, 
  ChevronDown, 
  ChevronUp,
  FileText
} from 'lucide-react';

export default function DocumentationTab() {
  const [activeSubTab, setActiveSubTab] = useState<'architecture' | 'datamodel' | 'api' | 'roadmap'>('architecture');
  const [selectedApiDomain, setSelectedApiDomain] = useState<'auth' | 'jobs' | 'apps' | 'profiles' | 'dash' | 'notif'>('auth');
  const [expandedEndpoints, setExpandedEndpoints] = useState<Record<string, boolean>>({});

  const toggleEndpoint = (id: string) => {
    setExpandedEndpoints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="docs-tab-root" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl overflow-hidden">
      {/* Tab Navigation header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
            <Layers className="text-emerald-400 w-5 h-5 animate-pulse" />
            Spécifications de l'Architecte Logiciel
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Conception d'une plateforme SaaS ATS modulaire, sécurisée, résiliente et conforme au RGPD.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80">
          <button
            onClick={() => setActiveSubTab('architecture')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === 'architecture'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            1. Architecture Technique
          </button>
          <button
            onClick={() => setActiveSubTab('datamodel')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === 'datamodel'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            2. Modèle de Données
          </button>
          <button
            onClick={() => setActiveSubTab('api')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === 'api'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            3. API REST
          </button>
          <button
            onClick={() => setActiveSubTab('roadmap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === 'roadmap'
                ? 'bg-emerald-500 text-slate-950 font-semibold shadow'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            4. Plan & Roadmap
          </button>
        </div>
      </div>

      {/* 1. ARCHITECTURE TECHNIQUE */}
      {activeSubTab === 'architecture' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-emerald-950/30 border border-emerald-900/40 rounded-xl p-4 flex gap-3 text-emerald-300">
            <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <span className="font-bold block">Justification de la Stack SaaS</span>
              Cette architecture est calibrée pour un SaaS ATS exigeant des performances ultra-rapides au niveau de l'interface candidat, un traitement asynchrone sécurisé pour les documents sensibles (CV), un moteur relationnel robuste pour les étapes complexes du pipeline de recrutement, et une conformité règlementaire native (RGPD).
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* FRONTEND */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Frontend SPA Moderne</h3>
                  <span className="text-[10px] text-blue-400 font-mono">React 19 + TypeScript + Vite</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Utilisation de <strong>React 19 Core</strong> pour l'architecture réactive globale. 
                Le bundler <strong>Vite</strong> garantit un temps de génération extrêmement rapide (sous les 100ms grâce au non-bundling de fichiers ES natifs en dev).
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>State management : React Context / Zustand</li>
                <li>CSS : Tailwind CSS v4 (style optimisé)</li>
                <li>Animations : Framer Motion pour du Drag-&-Drop</li>
              </ul>
              <div className="text-[10px] bg-slate-900 p-2 rounded text-slate-400 font-mono border border-slate-800">
                ⚡ Mobile-First, SEO optimisé via SSR partiel pour les pages d'offres publiques.
              </div>
            </div>

            {/* BACKEND */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Backend Résilient</h3>
                  <span className="text-[10px] text-purple-400 font-mono">Node.js / NestJS ou Fastify</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Moteur d'exécution <strong>Node.js</strong> couplé à <strong>NestJS (TypeScript)</strong> facilitant une architecture modulaire solide de type DDD (Domain-Driven Design). 
                NestJS sécurise l'injection de dépendances et la validation stricte des inputs via validation-pipes.
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>Validation stricte des inputs (class-validator)</li>
                <li>Authentification : Double JWT sécurisé en cookies httpOnly</li>
                <li>Moteur ORM : Drizzle ou Prisma pour un typage parfait</li>
              </ul>
              <div className="text-[10px] bg-slate-900 p-2 rounded text-slate-400 font-mono border border-slate-800">
                🔒 Chiffrement des informations sensibles RGPD à la volée (crypto node suite).
              </div>
            </div>

            {/* DATABASE */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Persistance SQL</h3>
                  <span className="text-[10px] text-emerald-400 font-mono">PostgreSQL (Cloud SQL / Supabase)</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Le choix d'une base de données <strong>relationnelle SQL (PostgreSQL)</strong> est critique pour un ATS. Les candidatures dépendent directement de schémas stricts reliant les utilisateurs, les offres, et les étapes du pipeline d'embauche.
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>Garantie des transactions strictes ACID</li>
                <li>Indexation Full-Text search pour recherche de compétences</li>
                <li>Contraintes de clés étrangères assurant l'intégrité</li>
              </ul>
              <div className="text-[10px] bg-slate-900 p-2 rounded text-slate-400 font-mono border border-slate-800">
                📂 Idéal pour les statistiques agrégées (KPIs du dashboard).
              </div>
            </div>

            {/* FILE STORAGE */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Stockage des CV Cloud</h3>
                  <span className="text-[10px] text-amber-400 font-mono">AWS S3 / GCP Storage</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Les pièces jointes et les CVs candidats sont stockés au sein de buckets d'objets sécurisés (ex. <strong>Google Cloud Storage</strong> ou <strong>Amazon S3</strong>). Les fichiers ne sont jamais exposés publiquement à des fins de conformité.
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>Accès sécurisé temporaire via URLs pré-signées</li>
                <li>Validation antivirus en amont au chargement</li>
                <li>Politiques de cycle de vie (Purge automatique après 2 ans)</li>
              </ul>
              <div className="text-[10px] bg-slate-900 p-2 rounded text-slate-400 font-mono border border-slate-800">
                CV analysés asynchronement via parseur de texte ou Gemini extraction.
              </div>
            </div>

            {/* CACHE & JOBS queue */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Notification & Cache Express</h3>
                  <span className="text-[10px] text-red-400 font-mono">Redis + BullMQ (Node queues)</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Un serveur de cache <strong>Redis</strong> permet de garder en mémoire vive les requêtes d'offres d'emploi les plus populaires à fort trafic. Il soutient l'exécution de <strong>files d'attente fiables</strong> (avec BullMQ) pour l'envoi asynchrone d'emails de recrutement sans bloquer l'Event Loop de l'API Node.js.
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>Envoi différé de notifications / confirmations</li>
                <li>Gestion de l'expiration automatique de sessions</li>
                <li>Limitation de débit (Rate-limiting) native</li>
              </ul>
            </div>

            {/* DEVOPS & CI-CD */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Hébergement & Livraisons</h3>
                  <span className="text-[10px] text-teal-400 font-mono">Docker + Cloud Run + GitHub Actions</span>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Le code est conteneurisé à l'aide de fichiers <strong>Docker</strong> multi-stages pour minimiser le poids des images. L’hébergement est confié à des architectures Serverless hautement scalables en fonction du trafic comme <strong>Google Cloud Run</strong> ou <strong>AWS Fargate</strong>.
              </p>
              <ul className="text-xs space-y-1 text-slate-400 list-disc list-inside">
                <li>Déploiements automatisés par GitHub Actions</li>
                <li>Livrables vérifiés par Lint, Tests Unitaires automatisés</li>
                <li>Passerelle HTTP / Reverse Proxy avec Nginx & TLS 1.3</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 2. MODELE DE DONNEES */}
      {activeSubTab === 'datamodel' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-slate-300">
            <div className="text-xs space-y-1">
              <span className="font-bold text-emerald-400 block">Structure du schéma relationnel (PostgreSQL)</span>
              Afin de modéliser avec précision le système ATS, nous utilisons une structure strictement relationnelle en 3e forme normale (3NF) pour éviter les doublons et garantir l'intégrité référentielle des candidatures.
            </div>
            <div className="text-[10px] bg-slate-950 py-1.5 px-3 rounded-lg border border-slate-800 font-mono self-stretch md:self-auto text-center">
              Relations typiques: <span className="text-amber-400 font-bold">1:N</span> et <span className="text-red-400 font-bold">N:M</span>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* UTILISATEURS / ROLES */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-[11px] text-slate-300 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-white">
                <span className="font-bold text-xs flex items-center gap-1.5">
                  <Database className="text-emerald-400 w-4 h-4" /> TABLE: users (Utilisateurs)
                </span>
                <span className="text-[10px] text-emerald-500 font-bold">1:N avec applications</span>
              </div>
              <div className="space-y-1.5">
                <div><span className="text-emerald-400">id</span> <span className="text-slate-500">UUID PRIMARY KEY (Genere par defaut)</span></div>
                <div><span className="text-blue-400">email</span> <span className="text-slate-500">VARCHAR(255) UNIQUE NOT NULL (Indexe)</span></div>
                <div><span className="text-blue-400">password_hash</span> <span className="text-slate-500">VARCHAR(255) NOT NULL</span></div>
                <div><span className="text-blue-400">first_name</span> <span className="text-slate-500">VARCHAR(100) NOT NULL</span></div>
                <div><span className="text-blue-400">last_name</span> <span className="text-slate-500">VARCHAR(100) NOT NULL</span></div>
                <div><span className="text-blue-400">phone</span> <span className="text-slate-500">VARCHAR(20)</span></div>
                <div><span className="text-amber-400">role</span> <span className="text-slate-500">ENUM('CANDIDAT', 'RECRUTEUR', 'ADMIN') NOT NULL</span></div>
                <div><span className="text-purple-400">email_verified_at</span> <span className="text-slate-500">TIMESTAMP</span></div>
                <div><span className="text-purple-400">consent_gdpr</span> <span className="text-slate-500">BOOLEAN DEFAULT FALSE NOT NULL</span></div>
                <div><span className="text-purple-400">consent_gdpr_date</span> <span className="text-slate-500">TIMESTAMP</span></div>
                <div><span className="text-purple-400">created_at</span> <span className="text-slate-500">TIMESTAMP DEFAULT CURRENT_TIMESTAMP</span></div>
              </div>
            </div>

            {/* OFFRES */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-[11px] text-slate-300 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-white">
                <span className="font-bold text-xs flex items-center gap-1.5">
                  <Database className="text-emerald-400 w-4 h-4" /> TABLE: jobs (Offres d’Emploi)
                </span>
                <span className="text-[10px] text-amber-500 font-bold">1:N avec applications</span>
              </div>
              <div className="space-y-1.5">
                <div><span className="text-emerald-400">id</span> <span className="text-slate-500">UUID PRIMARY KEY</span></div>
                <div><span className="text-blue-400">title</span> <span className="text-slate-500">VARCHAR(255) NOT NULL (Indexe par Full-Text)</span></div>
                <div><span className="text-blue-400">department</span> <span className="text-slate-500">VARCHAR(100) NOT NULL</span></div>
                <div><span className="text-blue-400">location</span> <span className="text-slate-500">VARCHAR(150) NOT NULL</span></div>
                <div><span className="text-blue-400">contract_type</span> <span className="text-slate-500">VARCHAR(50) NOT NULL (CDI, CDD...)</span></div>
                <div><span className="text-blue-400">work_mode</span> <span className="text-slate-500">VARCHAR(50) NOT NULL (Telework...)</span></div>
                <div><span className="text-blue-400">salary_min</span> <span className="text-slate-500">INT</span></div>
                <div><span className="text-blue-400">salary_max</span> <span className="text-slate-500">INT</span></div>
                <div><span className="text-blue-400">description</span> <span className="text-slate-500">TEXT NOT NULL</span></div>
                <div><span className="text-blue-400">requirements</span> <span className="text-slate-500">TEXT[] (Tableau de d’exigences)</span></div>
                <div><span className="text-blue-400">custom_questions</span> <span className="text-slate-500">JSONB (Questions personnalisees ex: ["q1", "q2"])</span></div>
                <div><span className="text-amber-400">status</span> <span className="text-slate-500">ENUM('brouillon', 'publiée', 'pourvu', 'archivée')</span></div>
                <div><span className="text-purple-400">creator_id</span> <span className="text-slate-500">UUID REFERENCES users(id) ON DELETE RESTRICT</span></div>
                <div><span className="text-purple-400">created_at</span> <span className="text-slate-500">TIMESTAMP DEFAULT NOW()</span></div>
              </div>
            </div>

            {/* CANDIDATURES (APPLICATIONS) */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-[11px] text-slate-300 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-white">
                <span className="font-bold text-xs flex items-center gap-1.5">
                  <Database className="text-emerald-400 w-4 h-4" /> TABLE: applications (Candidatures)
                </span>
                <span className="text-[10px] text-amber-500 font-bold">Rôle pivot central</span>
              </div>
              <div className="space-y-1.5">
                <div><span className="text-emerald-400">id</span> <span className="text-slate-500">UUID PRIMARY KEY</span></div>
                <div><span className="text-purple-400">candidate_id</span> <span className="text-slate-500">UUID REFERENCES users(id) ON DELETE CASCADE</span></div>
                <div><span className="text-purple-400">job_id</span> <span className="text-slate-500">UUID REFERENCES jobs(id) ON DELETE CASCADE</span></div>
                <div><span className="text-blue-400">cover_letter</span> <span className="text-slate-500">TEXT</span></div>
                <div><span className="text-blue-400">resume_storage_path</span> <span className="text-slate-500">VARCHAR(512) NOT NULL (Chemin vers AWS S3)</span></div>
                <div><span className="text-blue-400">resume_filename</span> <span className="text-slate-500">VARCHAR(255) NOT NULL</span></div>
                <div><span className="text-blue-400">question_answers</span> <span className="text-slate-500">JSONB (Tableau cle/valeur reponses)</span></div>
                <div><span className="text-amber-400">pipeline_step</span> <span className="text-slate-500">VARCHAR(50) DEFAULT 'Nouveau' (Indexe)</span></div>
                <div><span className="text-blue-400">internal_score</span> <span className="text-slate-500">SMALLINT DEFAULT 0 (Etoiles recruteurs)</span></div>
                <div><span className="text-purple-400">created_at</span> <span className="text-slate-500">TIMESTAMP NOW()</span></div>
              </div>
            </div>

            {/* ENTRETIENS ET NOTES INTERNES */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-[11px] text-slate-300 space-y-4">
              <div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-white mb-2">
                  <span className="font-bold text-xs flex items-center gap-1.5">
                    <Database className="text-emerald-400 w-4 h-4" /> TABLE: interviews (Entretiens)
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">1:N avec applications</span>
                </div>
                <div className="space-y-1">
                  <div><span className="text-emerald-400">id</span> <span className="text-slate-500">UUID PRIMARY KEY</span></div>
                  <div><span className="text-purple-400">application_id</span> <span className="text-slate-500">UUID REFERENCES applications(id) ON DELETE CASCADE</span></div>
                  <div><span className="text-blue-400">type</span> <span className="text-slate-500">VARCHAR(50) ('RH', 'Technique', 'Final')</span></div>
                  <div><span className="text-blue-400">scheduled_time</span> <span className="text-slate-500">TIMESTAMP NOT NULL</span></div>
                  <div><span className="text-blue-400">status</span> <span className="text-slate-500">VARCHAR(50) DEFAULT 'Planifié'</span></div>
                  <div><span className="text-blue-400">feedback</span> <span className="text-slate-500">TEXT</span></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 text-white mb-2">
                  <span className="font-bold text-xs flex items-center gap-1.5">
                    <Database className="text-emerald-400 w-4 h-4" /> TABLE: internal_notes (Notes)
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">1:N avec applications</span>
                </div>
                <div className="space-y-1">
                  <div><span className="text-emerald-400">id</span> <span className="text-slate-500">UUID PRIMARY KEY</span></div>
                  <div><span className="text-purple-400">application_id</span> <span className="text-slate-500">UUID REFERENCES applications(id) ON DELETE CASCADE</span></div>
                  <div><span className="text-purple-400">author_id</span> <span className="text-slate-500">UUID REFERENCES users(id) ON DELETE RESTRICT</span></div>
                  <div><span className="text-blue-400">content</span> <span className="text-slate-500">TEXT NOT NULL</span></div>
                  <div><span className="text-purple-400">created_at</span> <span className="text-slate-500">TIMESTAMP NOW()</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. API REST */}
      {activeSubTab === 'api' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Domain tabs */}
          <div className="flex flex-wrap gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            {[
              { id: 'auth', label: 'Authentification' },
              { id: 'jobs', label: 'Offres' },
              { id: 'apps', label: 'Candidatures' },
              { id: 'profiles', label: 'Profils' },
              { id: 'dash', label: 'Dashboard' },
              { id: 'notif', label: 'Notifications' }
            ].map(domain => (
              <button
                key={domain.id}
                onClick={() => setSelectedApiDomain(domain.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedApiDomain === domain.id
                    ? 'bg-slate-800 text-white font-bold border border-slate-700'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {domain.label}
              </button>
            ))}
          </div>

          <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
              <span className="text-xs font-mono font-bold text-slate-400">LISTE DES ENDPOINTS / SWAGGER MOCKUP</span>
              <span className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-emerald-400 font-mono">
                API Version v1
              </span>
            </div>

            {/* AUTH ENDPOINTS */}
            {selectedApiDomain === 'auth' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/auth/register"
                  desc="Créer un compte utilisateur (Rôles: CANDIDAT, RECRUTEUR)."
                  reqBody={`{ "email": "dev@test.com", "password": "Hash123Password!", "first_name": "Julien", "last_name": "Dev", "role": "CANDIDAT", "consent_gdpr": true }`}
                  resBody={`{ "success": true, "message": "Compte créé. Veuillez valider votre e-mail" }`}
                />
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/auth/login"
                  desc="Se connecter avec identifiants."
                  reqBody={`{ "email": "dev@test.com", "password": "Hash123Password!" }`}
                  resBody={`{ "access_token": "eyJhbGciOi...", "user": { "id": "u-12", "first_name": "Julien", "role": "CANDIDAT" } }\n// Note: Le Refresh Token est injecté dans un cookie httpOnly.`}
                />
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/auth/verify-email"
                  desc="Validation de l'adresse e-mail de l'utilisateur."
                  reqBody={`{ "token": "vld-99812-7fa3" }`}
                  resBody={`{ "verified": true, "message": "Email validé avec succès." }`}
                />
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/auth/logout"
                  desc="Déconnexion, détruit les cookies de session."
                  reqBody="Non requis / JWT dans en-tête Authorization"
                  resBody={`{ "status": "disconnected" }`}
                />
              </div>
            )}

            {/* JOBS ENDPOINTS */}
            {selectedApiDomain === 'jobs' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/jobs"
                  desc="Lister les offres filtrées (Publique pour candidats, toutes pour recruteurs)."
                  reqBody="Query params: ?search=React&contractType=CDI&location=Paris&limit=10&page=1"
                  resBody={`{ "jobs": [ { "id": "off-1", "title": "Dev Senior" } ], "meta": { "total": 1, "page": 1, "pages": 1 } }`}
                />
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/jobs/:id"
                  desc="Obtenir les détails d'une offre spécifique."
                  reqBody="ID d'offre dans l'URL"
                  resBody={`{ "id": "off-1", "title": "Dev Senior", "description": "...", "questions": ["Q1", "Q2"] }`}
                />
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/jobs"
                  desc="[Recruteur / Admin] Créer une nouvelle offre d'emploi."
                  reqBody={`{ "title": "Dev Junior", "department": "Tech", "contractType": "CDI", "location": "Lyon", "status": "publiée", "requirements": ["React"], "questions": [] }`}
                  resBody={`{ "success": true, "job": { "id": "off-2", "title": "Dev Junior", "status": "publiée" } }`}
                />
                <ApiEndpointRow
                  method="PUT"
                  url="/api/v1/jobs/:id"
                  desc="[Recruteur / Admin] Mettre à jour une offre d'emploi."
                  reqBody={`{ "status": "pourvu" }`}
                  resBody={`{ "updated": true, "job": { "id": "off-1", "status": "pourvu" } }`}
                />
                <ApiEndpointRow
                  method="DELETE"
                  url="/api/v1/jobs/:id"
                  desc="[Recruteur / Admin] Supprimer/Archiver logiquement une offre."
                  reqBody="Aucun"
                  resBody={`{ "success": true, "archived": true }`}
                />
              </div>
            )}

            {/* APPLICATIONS ENDPOINTS */}
            {selectedApiDomain === 'apps' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/applications"
                  desc="[Candidat] Déposer sa candidature (Upload CV et formulaire)."
                  reqBody={`Form-Data (multipart):\n- resume: [Fichier PDF]\n- job_id: "off-1"\n- first_name: "Julie"\n- cover_letter: "Lettre..."\n- answers: '[{"question":"Q1","answer":"Ma reponse"}]'`}
                  resBody={`{ "success": true, "application_id": "app-998", "status": "Nouveau" }`}
                />
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/applications"
                  desc="[Recruteur/Admin] Lister les candidatures d'une offre d'emploi."
                  reqBody="Query: ?jobId=off-1&step=Nouveau"
                  resBody={`[ { "id": "app-1", "firstName": "Thomas", "status": "Nouveau" } ]`}
                />
                <ApiEndpointRow
                  method="PATCH"
                  url="/api/v1/applications/:id/step"
                  desc="[Recruteur/Admin] Mettre à jour l'étape du pipeline (Drag-and-Drop)."
                  reqBody={`{ "new_step": "Entretien RH" }`}
                  resBody={`{ "app_id": "app-1", "updated_step": "Entretien RH", "notified": true }`}
                />
                <ApiEndpointRow
                  method="POST"
                  url="/api/v1/applications/:id/notes"
                  desc="[Recruteur/Admin] Ajouter un avis/note de recrutement interne."
                  reqBody={`{ "content": "Entretien technique validé. Candidat motivé." }`}
                  resBody={`{ "success": true, "note": { "id": "n-22", "author": "Sophie RH", "content": "..." } }`}
                />
              </div>
            )}

            {/* PROFILES ENDPOINTS */}
            {selectedApiDomain === 'profiles' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/profiles/me"
                  desc="[Candidat] Récupérer mon profil complet et mes pièces jointes."
                  reqBody="JWT Headers"
                  resBody={`{ "user": { "id": "u-1", "email": "me@candidat.fr", "first_name": "Jean" }, "applications": [...] }`}
                />
                <ApiEndpointRow
                  method="PUT"
                  url="/api/v1/profiles/me"
                  desc="[Candidat] Mettre à jour mon profil Candidat."
                  reqBody={`{ "first_name": "Jean", "phone": "0606060606", "skills": ["React","AWS"] }`}
                  resBody={`{ "success": true, "updated_profile": { ... } }`}
                />
                <ApiEndpointRow
                  method="DELETE"
                  url="/api/v1/profiles/me"
                  desc="[Candidat] RGPD : Demander la suppression totale de mon compte (Droit à l'oubli)."
                  reqBody="Mot de passe de confirmation"
                  resBody={`{ "success": true, "message": "Votre compte et vos fichiers ont été définitivement purgés sous un délai de 24h." }`}
                />
              </div>
            )}

            {/* DASHBOARD ENDPOINTS */}
            {selectedApiDomain === 'dash' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/dashboard/recruiter"
                  desc="[Recruteur/Admin] Récupérer les indicateurs clés et KPIs consolidés."
                  reqBody="Non requis / Cookie JWT"
                  resBody={`{ "kpis": { "active_jobs": 12, "applications_count": 145, "interviews_scheduled": 8, "mean_hiring_time_days": 18.5 }, "conversion_by_source": { "LinkedIn": 45, "Direct": 30, "Indeed": 25 } }`}
                />
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/dashboard/jobs/:id/stats"
                  desc="[Recruteur] Récupérer l'entonnoir de conversion pour une offre spécifique."
                  reqBody="ID d'offre en paramètre"
                  resBody={`{ "job_id": "off-1", "views": 420, "clicks": 148, "conversions": 12, "conversion_rate_percent": 8.1 }`}
                />
              </div>
            )}

            {/* NOTIFICATIONS ENDPOINTS */}
            {selectedApiDomain === 'notif' && (
              <div className="space-y-3">
                <ApiEndpointRow
                  method="GET"
                  url="/api/v1/notifications"
                  desc="Lister les notifications in-app non lues pour l'utilisateur connecté."
                  reqBody="Non requis"
                  resBody={`[ { "id": "notif-1", "title": "Nouvelle candidature reçue", "read": false } ]`}
                />
                <ApiEndpointRow
                  method="PATCH"
                  url="/api/v1/notifications/:id/read"
                  desc="Marquer une notification spécifique comme lue."
                  reqBody="Aucun"
                  resBody={`{ "id": "notif-1", "read": true }`}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. PLAN DE DEVELOPPEMENT */}
      {activeSubTab === 'roadmap' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-5">
            <h3 className="text-sm font-semibold flex items-center gap-2 text-white">
              <CheckCircle className="text-emerald-400 w-4 h-4" />
              Plan de Déploiement et Phases Prioritaires (Pragmatique Production-Ready)
            </h3>
            
            <div className="space-y-6 relative border-l-2 border-slate-800 pl-6 ml-3">
              {/* PHASE 1 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 bg-emerald-500 text-slate-950 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[9px] border-2 border-slate-900">
                  1
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Phase 1 : MVP Core ATS (Lancement rapide en 4 semaines)
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono bg-emerald-900/20 px-2 py-0.5 rounded border border-emerald-900/40">
                      Complexité : MOYENNE
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Mise en place des fondations stables pour enregistrer des offres et recueillir les candidatures :
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1 mt-2 list-disc list-inside">
                    <li>Modélisation de la base PostgreSQL (Users, Jobs, Applications).</li>
                    <li>Portail candidat public : listing de jobs simples, filtres basiques et formulaire de candidature standard.</li>
                    <li>Portail Recruteur confidentiel : tableau Kanban statique simple et lecture des CV.</li>
                    <li>Double Authentification JWT (Candidats et RH) pour séparer les sessions.</li>
                  </ul>
                </div>
              </div>

              {/* PHASE 2 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 bg-emerald-500 text-slate-950 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[9px] border-2 border-slate-900">
                  2
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Phase 2 : V1 Pipeline & Intégration Fichiers (Semaines 5 à 8)
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono bg-emerald-900/20 px-2 py-0.5 rounded border border-emerald-900/40">
                      Complexité : MOYENNE-COMPLEXE
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Apporter de l'interaction et intégrer les services cloud indispensables :
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1 mt-2 list-disc list-inside">
                    <li>Intégration du stockage Cloud Bucket (AWS S3) pour héberger les CV avec génération de liens signés.</li>
                    <li>Kanban intégrant le Drag-and-Drop interactif et persistant côté recruteur.</li>
                    <li>Outils d'évaluation : score (1-5 etoiles) et ajout de notes internes des recruteurs.</li>
                    <li>Système de messagerie semi-automatique (Chargement de modèles prédéfinis d'intégration, refus ou offre).</li>
                  </ul>
                </div>
              </div>

              {/* PHASE 3 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 bg-emerald-500 text-slate-950 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[9px] border-2 border-slate-900">
                  3
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Phase 3 : V2 RGPD Strict & Entretiens (Semaines 9 à 12)
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-amber-400 font-mono bg-amber-900/20 px-2 py-0.5 rounded border border-amber-900/40">
                      Complexité : COMPLEXE
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Sécurisation réglementaire poussée et mécaniques de coordination d'agenda :
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1 mt-2 list-disc list-inside">
                    <li>Portail RGPD : Paramétrage de la durée d'expiration des données (ex: 24 mois), export complet du profil, bouton "Droit à l'oubli".</li>
                    <li>Module entretiens : Envoi d'invitations iCal automatiques, synchronisation d'agenda.</li>
                    <li>Alertes d'emploi candidats basées sur des critères programmés avec envois gérés via la file BullMQ.</li>
                  </ul>
                </div>
              </div>

              {/* PHASE 4 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0.5 bg-emerald-500 text-slate-950 rounded-full w-4 h-4 flex items-center justify-center font-bold text-[9px] border-2 border-slate-900">
                  4
                </div>
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Phase 4 : V3 Analytics Avancées & IA CV Screening (Semaines 13+)
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-red-400 font-mono bg-red-900/20 px-2 py-0.5 rounded border border-red-900/40">
                      Complexité : TRES COMPLEXE
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Optimisation fine par les métriques de conversion et l’Assistance IA de recrutement :
                  </p>
                  <ul className="text-xs text-slate-400 space-y-1 mt-2 list-disc list-inside">
                    <li>Rapports d'entonnoir d'offres (vues, clics, conversion, sources d'acquisition LinkedIn vs Indeed).</li>
                    <li>Moteur IA (Gemini API) : Analyse automatique du CV et résumé condensé des points forts face aux exigences de l'offre d'emploi.</li>
                    <li>Exports de statistiques consolidées au format Excel/CSV avec génération de graphiques PDF.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Subcomponent to render API endpoints elegantly
interface ApiEndpointRowProps {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  desc: string;
  reqBody: string;
  resBody: string;
}

function ApiEndpointRow({ method, url, desc, reqBody, resBody }: ApiEndpointRowProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getMethodColor = (m: string) => {
    switch (m) {
      case 'GET': return 'bg-emerald-600 border-emerald-500 text-white';
      case 'POST': return 'bg-blue-600 border-blue-500 text-white';
      case 'PUT': return 'bg-amber-600 border-amber-500 text-white';
      case 'PATCH': return 'bg-indigo-600 border-indigo-500 text-white';
      case 'DELETE': return 'bg-rose-600 border-rose-500 text-white';
      default: return 'bg-slate-600 border-slate-500 text-white';
    }
  };

  return (
    <div className="border border-slate-800 rounded-lg overflow-hidden transition-all bg-slate-900/50 hover:bg-slate-900">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-3 p-3 cursor-pointer select-none"
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wide border ${getMethodColor(method)}`}>
            {method}
          </span>
          <span className="text-xs font-mono font-semibold text-emerald-300 truncate">
            {url}
          </span>
          <span className="text-[11px] text-slate-400 hidden md:inline truncate">
            — {desc}
          </span>
        </div>
        <div className="text-slate-400 flex-shrink-0">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 border-t border-slate-800 bg-slate-950 space-y-3 font-mono text-[11px] animate-fadeIn">
          <div className="md:hidden text-[11px] text-slate-400 pb-1 italic border-b border-slate-900">
            {desc}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider font-sans">Données de requête (Request Body / Query)</span>
              <pre className="p-2.5 bg-slate-900 border border-slate-800 rounded text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {reqBody}
              </pre>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block mb-1 uppercase tracking-wider font-sans">Réponse serveur (Response Body - 200 OK)</span>
              <pre className="p-2.5 bg-slate-900 border border-slate-800 rounded text-emerald-400 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {resBody}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
