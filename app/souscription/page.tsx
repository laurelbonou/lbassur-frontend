"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/souscription/StepIndicator";
import DynamicForm from "@/components/souscription/DynamicForm";
import DocumentUploader from "@/components/souscription/DocumentUploader";
import BrokerSelector from "@/components/souscription/BrokerSelector";

import SubscriptionSummary from "@/components/souscription/SubscriptionSummary";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, CheckCircle, CreditCard, ChevronLeft, ChevronRight, Download, ShieldCheck, AlertCircle, Printer } from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { FeexPayProvider, FeexPayButton } from "@feexpay/react-sdk";
import "@feexpay/react-sdk/style.css";
import { getFormConfigByInsuranceType, getFormsByAudience } from "@/lib/insurance-forms";
import type { InsuranceFormConfig } from "@/lib/insurance-forms";

// ── Steps ────────────────────────────────────────────────────────────────────

const STEPS = [
  { id: "select",    title: "Type d'Assurance",      shortTitle: "Type" },
  { id: "form",      title: "Fiche de Cotation",     shortTitle: "Fiche" },
  { id: "documents", title: "Pièces Justificatives", shortTitle: "Pièces" },
  { id: "broker",    title: "Courtier",              shortTitle: "Courtier" },
  { id: "summary",   title: "Récapitulatif",         shortTitle: "Résumé" },
  { id: "payment",   title: "Paiement",              shortTitle: "Paiement" },
  { id: "success",   title: "Confirmation",          shortTitle: "Confirmé" },
];

// ── Identité du souscripteur ─────────────────────────────────────────────────

/**
 * Chaque fiche nomme ses champs selon son métier : une fiche particulier
 * demande un `nom`, une fiche entreprise une `raison_sociale`, le Tous Risques
 * Chantier un `souscripteur`. Le parcours de souscription, lui, doit toujours
 * remonter un nom, un téléphone et un email au backend.
 *
 * La liste vit donc ici, à un seul endroit. Elle était auparavant recopiée
 * dans les deux appels, et ne connaissait que `nom` et `prenom` : les dix
 * fiches entreprise auraient enregistré leurs demandes sous « Client En
 * Ligne », laissant le courtier avec un dossier anonyme.
 */
const CLES_NOM = ["fullName", "nom", "raison_sociale", "souscripteur", "prenom"];
const CLES_TELEPHONE = ["phone", "telephone"];
const CLES_EMAIL = ["email", "courriel"];

function premiereValeur(
  data: Record<string, unknown>,
  cles: string[],
): string | undefined {
  for (const cle of cles) {
    const valeur = data[cle];
    if (typeof valeur === "string" && valeur.trim() !== "") return valeur.trim();
  }
  return undefined;
}

function identiteSouscripteur(data: Record<string, unknown>) {
  return {
    fullName: premiereValeur(data, CLES_NOM) ?? "Client En Ligne",
    phone: premiereValeur(data, CLES_TELEPHONE) ?? "00000000",
    email: premiereValeur(data, CLES_EMAIL),
  };
}

// ── Main Page ────────────────────────────────────────────────────────────────

export default function SouscriptionPage() {
  return <SouscriptionContent />;
}

function SouscriptionQuerySync({
  onResolved,
  onUnresolved,
  onSelectedOffer,
}: {
  onResolved: (config: InsuranceFormConfig) => void;
  onUnresolved: (type: string) => void;
  onSelectedOffer: (offer: {
    id: string;
    insurer: string;
    price: number;
    guarantees: string;
    type: string;
  }) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const offerId = searchParams.get("offerId");
    const type = searchParams.get("type");
    const insurer = searchParams.get("insurer");
    const price = searchParams.get("price");
    const guarantees = searchParams.get("guarantees");

    if (type) {
      const config = getFormConfigByInsuranceType(type);
      if (config && config.available) {
        onResolved(config);
      } else {
        onUnresolved(type);
      }
    }

    if (offerId && insurer && price) {
      onSelectedOffer({
        id: offerId,
        insurer: decodeURIComponent(insurer),
        price: parseInt(price, 10) || 0,
        guarantees: guarantees ? decodeURIComponent(guarantees) : "",
        type: type ? decodeURIComponent(type) : "",
      });
    }
  }, [searchParams, onResolved, onUnresolved, onSelectedOffer]);

  return null;
}

function SouscriptionContent() {
  // State
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedConfig, setSelectedConfig] = useState<InsuranceFormConfig | null>(null);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [uploadedFiles, setUploadedFiles] = useState<{ docId: string; file: File; preview?: string }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [brokerCode, setBrokerCode] = useState<string | null>(null);
  const [brokerName, setBrokerName] = useState<string | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<{
    id: string;
    insurer: string;
    price: number;
    guarantees: string;
    type: string;
  } | null>(null);
  /** Branche demandée dans l'URL mais introuvable : affichée, jamais ignorée. */
  const [typeNonResolu, setTypeNonResolu] = useState<string | null>(null);

  const fichesParAudience = getFormsByAudience();

  const handleResolvedType = useCallback((config: InsuranceFormConfig) => {
    setSelectedConfig(config);
    setCurrentStep(1);
    setTypeNonResolu(null);
  }, []);

  const handleUnresolvedType = useCallback((type: string) => {
    setTypeNonResolu(type);
  }, []);

  const handleSelectedOffer = useCallback(
    (offer: { id: string; insurer: string; price: number; guarantees: string; type: string }) => {
      setSelectedOffer(offer);
    },
    [],
  );

  // Navigation
  const goToStep = (step: number) => setCurrentStep(step);

  const handleSelectType = (config: InsuranceFormConfig) => {
    setSelectedConfig(config);
    setCurrentStep(1);
  };

  const handleFormComplete = (data: Record<string, unknown>) => {
    setFormData(data);
    setCurrentStep(2);
  };

  const handleDocumentsComplete = (files: { docId: string; file: File; preview?: string }[]) => {
    setUploadedFiles(files);
    setCurrentStep(3); // Go to broker selection
  };

  const handleBrokerComplete = (data: { brokerCode: string | null; brokerName: string | null }) => {
    setBrokerCode(data.brokerCode);
    setBrokerName(data.brokerName);
    setCurrentStep(4); // Go to summary
  };

  const handleProceedToPayment = async (signature: string | null) => {
    setSignatureData(signature);
    setIsProcessing(true);
    try {
      const formDataUpload = new FormData();
      uploadedFiles.forEach((f) => formDataUpload.append("files", f.file));
      
      let documents: any[] = [];
      if (uploadedFiles.length > 0) {
        const uploadData = await api.uploadDocuments(formDataUpload);
        documents = uploadData.files.map((f: any) => {
          const originalDoc = uploadedFiles.find(u => u.file.name === f.originalname);
          return {
            type: originalDoc ? originalDoc.docId : "document",
            filename: f.filename,
            url: f.url,
            mimeType: f.mimeType,
            size: f.size,
          };
        });
      }

      const quotePayload = {
          ...identiteSouscripteur(formData),
          insuranceType: selectedConfig?.id,
          budget: selectedOffer?.price || 0,
          payload: { ...formData, price: selectedOffer?.price },
          documents,
          signatureData: signature || undefined,
          selectedOfferId: selectedOffer?.id,
          brokerCode: brokerCode || undefined,
      };

      let quote;
      if (draftId) {
        quote = await api.updateQuoteRequest(draftId, quotePayload);
      } else {
        quote = await api.createQuoteRequest(quotePayload);
      }

      setQuoteId(quote.id);
      setCurrentStep(5); // Go to payment
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors du traitement.");
    } finally {
      setIsProcessing(false);
    }
  };

  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [receiptUrl, setReceiptUrl] = useState<string | null>(null);
  const [draftId, setDraftId] = useState<string | null>(null);
  const [quoteId, setQuoteId] = useState<string | null>(null);

  const handleSectionComplete = async (sectionIndex: number, data: Record<string, unknown>) => {
    if (sectionIndex === 0 && !draftId) {
      try {
        const draft = await api.createDraft(identiteSouscripteur(data));
        setDraftId(draft.id);
      } catch (err) {
        console.error("Failed to save draft", err);
      }
    } else if (draftId) {
      try {
        await api.updateQuoteRequest(draftId, { payload: data });
      } catch (err) {
        console.error("Failed to update draft", err);
      }
    }
  };

  const onPaymentSuccess = (response: any) => {
    console.log("FeexPay Response:", response);
    setReference(response?.reference || `LB-${Date.now().toString(36).toUpperCase().slice(-8)}`);
    setCurrentStep(6); // Go to success
  };

  const currentStepId = STEPS[currentStep]?.id;

  return (
    <FeexPayProvider>
    <main className="bg-black min-h-screen text-white relative">
      <Suspense fallback={null}>
        <SouscriptionQuerySync
          onResolved={handleResolvedType}
          onUnresolved={handleUnresolvedType}
          onSelectedOffer={handleSelectedOffer}
        />
      </Suspense>
      <Navbar />

      <div className="pt-32 pb-24 container mx-auto px-6 max-w-4xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-500 mb-8 block"
          >
            Souscription 100% Digitale
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-24 uppercase tracking-tighter"
          >
            {selectedConfig ? selectedConfig.title : "Souscription"}{" "}
            <span className="text-gray-600">en Ligne</span>
          </motion.h1>

          {/* Step Indicator */}
          {currentStep < STEPS.length - 1 && (
            <StepIndicator
              steps={STEPS.slice(0, -1)}
              currentStep={currentStep}
            />
          )}
        </div>

        {/* Form Container */}
        <div className="bg-[#050505] border border-white/10 p-6 md:p-10 shadow-2xl relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {/* ── STEP 0: TYPE SELECTION ── */}
            {currentStepId === "select" && (
              <motion.div
                key="select"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
                  <Shield className="text-gray-400" size={20} />
                  <h2 className="text-lg font-black uppercase tracking-widest text-white">
                    Choisissez votre type d&apos;assurance
                  </h2>
                </div>

                {/*
                  Le visiteur arrivé du comparateur avec une branche que nous ne
                  savons pas rattacher à une fiche ne doit pas se retrouver
                  devant une grille muette, à se demander où est passé son
                  choix. On le lui dit, et on lui laisse une sortie.
                */}
                {typeNonResolu && (
                  <div className="border border-amber-500/30 bg-amber-500/5 p-5 flex gap-3">
                    <AlertCircle size={16} className="text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-amber-200 mb-1.5">
                        Branche non reconnue : {typeNonResolu}
                      </p>
                      <p className="text-[11px] text-gray-400 leading-relaxed">
                        Choisissez la fiche correspondante ci-dessous, ou
                        écrivez-nous à{" "}
                        <a href="mailto:contact@lbassur.bj" className="text-white underline">
                          contact@lbassur.bj
                        </a>{" "}
                        : un conseiller établit la cotation directement.
                      </p>
                    </div>
                  </div>
                )}

                {[
                  { titre: "Particuliers", fiches: fichesParAudience.particuliers },
                  { titre: "Professionnels & Entreprises", fiches: fichesParAudience.entreprises },
                ]
                  .filter((groupe) => groupe.fiches.length > 0)
                  .map((groupe) => (
                    <div key={groupe.titre} className="space-y-4">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] pt-2">
                        {groupe.titre}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {groupe.fiches.map((config) => (
                          <button
                            key={config.id}
                            onClick={() => handleSelectType(config)}
                            className="bg-white/5 p-6 border border-white/10 hover:border-white/40 hover:bg-white/10 transition-all duration-500 text-left group"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <span className="text-[12px] font-black uppercase tracking-widest text-white block mb-1 group-hover:translate-x-1 transition-transform">
                                  {config.title}
                                </span>
                                <span className="text-[10px] text-gray-500">{config.subtitle}</span>
                              </div>
                              <ChevronRight size={16} className="text-gray-600 group-hover:text-white transition-colors shrink-0" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
              </motion.div>
            )}

            {/* ── STEP 1: DYNAMIC FORM ── */}
            {currentStepId === "form" && selectedConfig && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <DynamicForm
                  config={selectedConfig}
                  onComplete={handleFormComplete}
                  onBack={() => goToStep(0)}
                  onSectionComplete={handleSectionComplete}
                  initialData={formData}
                />
              </motion.div>
            )}

            {/* ── STEP 2: DOCUMENTS ── */}
            {currentStepId === "documents" && selectedConfig && (
              <motion.div
                key="documents"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <DocumentUploader
                  requiredDocuments={selectedConfig.requiredDocuments}
                  onComplete={handleDocumentsComplete}
                  onBack={() => goToStep(1)}
                  initialFiles={uploadedFiles}
                />
              </motion.div>
            )}

            {/* ── STEP 3: BROKER SELECTION ── */}
            {currentStepId === "broker" && (
              <motion.div
                key="broker"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <BrokerSelector
                  onComplete={handleBrokerComplete}
                  onBack={() => goToStep(2)}
                  initialBrokerCode={brokerCode}
                />
              </motion.div>
            )}

            {/* ── STEP 4: SUMMARY ── */}
            {currentStepId === "summary" && selectedConfig && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <SubscriptionSummary
                  config={selectedConfig}
                  formData={formData}
                  uploadedFilesCount={uploadedFiles.length}
                  selectedOffer={selectedOffer}
                  onProceedToPayment={handleProceedToPayment}
                  onBack={() => goToStep(3)}
                  onEditStep={(step) => goToStep(step)}
                />
              </motion.div>
            )}

            {/* ── STEP 4: PAYMENT ── */}
            {currentStepId === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 relative"
              >
                {isProcessing && (
                  <div className="absolute inset-0 bg-[#050505]/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-2 border-white/20 border-t-white rounded-full animate-spin mb-6" />
                    <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white animate-pulse">
                      Traitement Sécurisé en cours...
                    </p>
                    <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-wider">
                      Ne fermez pas cette page
                    </p>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
                  <CreditCard className="text-gray-400" size={20} />
                  <h2 className="text-lg font-black uppercase tracking-widest">Règlement</h2>
                </div>

                {/* Amount */}
                <div className="bg-white/5 border border-white/10 p-6 flex justify-between items-center">
                  <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                    Montant à Payer
                  </span>
                  <span className="text-2xl font-black text-white tabular-nums">
                    {selectedOffer ? selectedOffer.price.toLocaleString("fr-FR") : "—"}{" "}
                    <small className="text-xs text-gray-500">F.CFA</small>
                  </span>
                </div>

                {/* Payment Methods */}
                <div className="flex justify-center py-4">
                {quoteId ? (
                    <FeexPayButton 
                      amount={selectedOffer?.price || 0} 
                      description={`Souscription ${selectedConfig?.title || "Assurance"}`.replace(/[^a-zA-Z0-9\s]/g, '')} 
                      id={process.env.NEXT_PUBLIC_FEEXPAY_SHOP_ID!} 
                      token={process.env.NEXT_PUBLIC_FEEXPAY_TOKEN!} 
                      callback={onPaymentSuccess}
                      callback_url={`${typeof window !== 'undefined' ? window.location.origin : ''}/souscription?step=success`}
                      callback_info={{
                        description: `Souscription ${selectedConfig?.title || "Assurance"}`,
                        fullname: String(formData["fullName"] || formData["nom"] || "Client"),
                        email: String(formData["email"] || formData["courriel"] || ""),
                        phone: String(formData["phone"] || formData["telephone"] || ""),
                      }}
                      mode="LIVE"
                      currency="XOF"
                      customId={quoteId}
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">Préparation du paiement...</p>
                    </div>
                  )}
                </div>

                {/* Notice */}
                <div className="flex items-start gap-3 bg-white/[0.02] border border-white/10 p-4">
                  <AlertCircle size={14} className="text-gray-500 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    Le paiement est sécurisé et chiffré par FeexPay. Vous recevrez une attestation provisoire par email
                    immédiatement après confirmation du paiement.
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                  <button
                    onClick={() => goToStep(4)}
                    className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
                  >
                    <ChevronLeft size={14} /> Retour
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── STEP 5: SUCCESS ── */}
            {currentStepId === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10, delay: 0.2 }}
                  className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                >
                  <ShieldCheck size={48} className="text-black" />
                </motion.div>

                <h2 className="text-3xl font-bold uppercase tracking-tight text-white mb-4">
                  Souscription Confirmée
                </h2>
                <p className="text-gray-400 text-sm mb-4 max-w-md mx-auto">
                  Votre demande de souscription{" "}
                  <span className="text-white font-bold">{selectedConfig?.title}</span>{" "}
                  {selectedOffer && (
                    <>
                      auprès de{" "}
                      <span className="text-white font-bold">{selectedOffer.insurer}</span>
                    </>
                  )}{" "}
                  a bien été enregistrée.
                </p>
                <p className="text-gray-500 text-xs mb-8 max-w-md mx-auto">
                  Vous recevrez un retour sous 30 minutes. Un email et un message WhatsApp contenant votre quittance vous ont été envoyés.
                </p>

                {/* Reference Number */}
                <div className="bg-white/5 border border-white/10 p-4 max-w-sm mx-auto mb-8">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">
                    Numéro de référence
                  </span>
                  <span className="text-lg font-black text-white tabular-nums tracking-widest">
                    {reference || `LB-${Date.now().toString(36).toUpperCase().slice(-8)}`}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {receiptUrl ? (
                    <a
                      href={receiptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 bg-white !text-black px-8 py-4 text-[13px] font-black uppercase tracking-widest hover:bg-gray-200 transition-colors"
                    >
                      <Download size={14} />
                      Télécharger la Quittance
                    </a>
                  ) : (
                    <button className="inline-flex items-center justify-center gap-3 bg-white/5 text-gray-500 px-8 py-4 text-[13px] font-black uppercase tracking-widest cursor-not-allowed">
                      <Download size={14} />
                      Quittance non disponible
                    </button>
                  )}
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-3 border border-white/20 text-white px-8 py-4 text-[13px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors"
                  >
                    <Printer size={14} />
                    Imprimer la Page
                  </button>
                </div>

                <div className="mt-10">
                  <Link
                    href="/"
                    className="text-[11px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
                  >
                    Retour à l&apos;accueil
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />
    </main>
    </FeexPayProvider>
  );
}
