// src/routes/list-your-property.tsx
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ListingForm } from "@/components/listing/ListingForm";
import { initialDraft } from "@/lib/listing-draft";
import { listingStore } from "@/lib/listing-store";

export const Route = createFileRoute("/list-your-property")({
    component: CreateListing,
});

function CreateListing() {
    const navigate = useNavigate();

    const handleSubmit = (draft: any) => {
        listingStore.create(draft);
        navigate({ to: "/account/listings" });
    };

    return <ListingForm initialData={initialDraft} isEditMode={false} onSubmit={handleSubmit} />;
}






// // src/routes/list-your-property.tsx
// import { createFileRoute, useNavigate } from "@tanstack/react-router";
// import { useState, useEffect, useCallback } from "react";
// import {
//     Check, ChevronLeft, ChevronRight, Building2, MapPin, Info,
//     Image as ImageIcon, ShieldCheck, Save, Upload, FileText,
//     Landmark, Smartphone, Trash2, AlertTriangle,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { cn } from "@/lib/utils";
// import {
//     ListingDraft, initialDraft, PropertyFamily, UploadedDoc,
// } from "@/lib/listing-draft";
// import {
//     ETHIOPIA_REGIONS, getCitiesForRegion, getSubCitiesForCity, getCityCoords,
// } from "@/lib/ethiopia-locations";
// import { LocationPicker } from "@/components/listing/LocationPicker";

// export const Route = createFileRoute("/list-your-property")({
//     component: ListPropertyWizard,
// });

// const STEPS = [
//     { id: "type", title: "Property Type", icon: Building2 },
//     { id: "location", title: "Location", icon: MapPin },
//     { id: "details", title: "Details", icon: Info },
//     { id: "media", title: "Photos", icon: ImageIcon },
//     { id: "legal", title: "Legal & Payout", icon: ShieldCheck },
// ];

// const PROPERTY_TYPES = [
//     { type: "Hotel", family: "Hotel-style" },
//     { type: "Lodge", family: "Hotel-style" },
//     { type: "Guest house", family: "Hosted" },
//     { type: "Apartment", family: "Whole-place" },
//     { type: "Villa", family: "Whole-place" },
//     { type: "Campsite", family: "Outdoor" },
// ];

// const ETHIOPIAN_BANKS = [
//     "Commercial Bank of Ethiopia (CBE)",
//     "Awash Bank",
//     "Dashen Bank",
//     "Bank of Abyssinia",
//     "Wegagen Bank",
//     "United Bank",
//     "Nib International Bank",
//     "Cooperative Bank of Oromia",
// ];

// const MOBILE_PROVIDERS = ["Telebirr", "CBE Birr", "M-Pesa", "Ebirr"];

// function ListPropertyWizard() {
//     const navigate = useNavigate();
//     const [draft, setDraft] = useState<ListingDraft>(() => {
//         try {
//             const saved = localStorage.getItem("chilimo_listing_draft");
//             return saved ? JSON.parse(saved) : initialDraft;
//         } catch {
//             return initialDraft;
//         }
//     });
//     const [uploading, setUploading] = useState<string | null>(null);

//     useEffect(() => {
//         localStorage.setItem("chilimo_listing_draft", JSON.stringify(draft));
//     }, [draft]);

//     const updateDraft = useCallback((updates: Partial<ListingDraft>) => {
//         setDraft((prev) => ({ ...prev, ...updates }));
//     }, []);

//     const nextStep = () =>
//         updateDraft({ currentStep: Math.min(draft.currentStep + 1, STEPS.length - 1) });
//     const prevStep = () =>
//         updateDraft({ currentStep: Math.max(draft.currentStep - 1, 0) });

//     // Cascading location helpers
//     const availableCities = getCitiesForRegion(draft.region);
//     const availableSubCities = getSubCitiesForCity(draft.city);

//     const onRegionChange = (region: string) => {
//         updateDraft({ region, city: "", subCity: "", lat: null, lng: null });
//     };

//     const onCityChange = (city: string) => {
//         const coords = getCityCoords(city);
//         updateDraft({
//             city,
//             subCity: "",
//             lat: coords?.lat ?? null,
//             lng: coords?.lng ?? null,
//         });
//     };

//     const onSubCityChange = (subCity: string) => {
//         const subs = getSubCitiesForCity(draft.city);
//         const found = subs.find((s) => s.name === subCity);
//         updateDraft({
//             subCity,
//             lat: found?.lat ?? draft.lat,
//             lng: found?.lng ?? draft.lng,
//         });
//     };

//     // Document upload (simulated — backend would return the stored doc)
//     const handleDocUpload = (type: UploadedDoc["type"], file: File) => {
//         setUploading(type);
//         // Simulate async upload
//         setTimeout(() => {
//             const doc: UploadedDoc = {
//                 id: `doc-${Date.now()}`,
//                 name: file.name,
//                 type,
//                 size: file.size,
//                 uploadedAt: new Date().toISOString(),
//                 status: "uploaded",
//             };
//             updateDraft({ documents: [...draft.documents, doc] });
//             setUploading(null);
//         }, 900);
//     };

//     const removeDoc = (id: string) => {
//         updateDraft({ documents: draft.documents.filter((d) => d.id !== id) });
//     };

//     const handleSubmit = () => {
//         console.log("Submitting listing:", draft);
//         localStorage.removeItem("chilimo_listing_draft");
//         navigate({ to: "/account/listings" });
//     };

//     const currentStepData = STEPS[draft.currentStep];

//     return (
//         <div className="min-h-screen bg-secondary/30 py-10">
//             <div className="mx-auto max-w-6xl px-4 md:px-6">
//                 <div className="flex flex-col gap-8 lg:flex-row">
//                     {/* Sidebar */}
//                     <aside className="w-full lg:w-64 shrink-0">
//                         <div className="sticky top-24 space-y-2">
//                             <h2 className="font-display text-2xl mb-6">List your property</h2>
//                             {STEPS.map((step, idx) => {
//                                 const Icon = step.icon;
//                                 const isActive = idx === draft.currentStep;
//                                 const isComplete = idx < draft.currentStep;
//                                 return (
//                                     <button
//                                         key={step.id}
//                                         onClick={() => updateDraft({ currentStep: idx })}
//                                         className={cn(
//                                             "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition",
//                                             isActive
//                                                 ? "bg-primary text-primary-foreground shadow-soft"
//                                                 : isComplete
//                                                     ? "text-primary font-semibold"
//                                                     : "text-muted-foreground hover:bg-secondary",
//                                         )}
//                                     >
//                                         <div
//                                             className={cn(
//                                                 "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
//                                                 isActive
//                                                     ? "border-primary-foreground/30"
//                                                     : isComplete
//                                                         ? "border-primary bg-primary text-primary-foreground"
//                                                         : "border-muted",
//                                             )}
//                                         >
//                                             {isComplete ? (
//                                                 <Check className="size-4" />
//                                             ) : (
//                                                 <Icon className="size-4" />
//                                             )}
//                                         </div>
//                                         <span className="text-sm">{step.title}</span>
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </aside>

//                     <main className="flex-1">
//                         <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-10">
//                             {/* Mobile progress */}
//                             <div className="mb-8 lg:hidden">
//                                 <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
//                                     <span>
//                                         Step {draft.currentStep + 1} of {STEPS.length}
//                                     </span>
//                                     <span>
//                                         {Math.round(((draft.currentStep + 1) / STEPS.length) * 100)}%
//                                     </span>
//                                 </div>
//                                 <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
//                                     <div
//                                         className="h-full bg-primary transition-all duration-300"
//                                         style={{
//                                             width: `${((draft.currentStep + 1) / STEPS.length) * 100}%`,
//                                         }}
//                                     />
//                                 </div>
//                             </div>

//                             <div className="mb-10">
//                                 <h3 className="font-display text-3xl mb-2">
//                                     {currentStepData.title}
//                                 </h3>
//                                 <p className="text-muted-foreground">
//                                     {draft.currentStep === 0 &&
//                                         "What kind of property are you listing?"}
//                                     {draft.currentStep === 1 &&
//                                         "Where is your property? Select the region, city, and sub-city, then pin the exact location."}
//                                     {draft.currentStep === 2 &&
//                                         "Tell us about the space. A great description increases bookings."}
//                                     {draft.currentStep === 3 &&
//                                         "Upload high-quality photos. Listings with 20+ photos get 3x more bookings."}
//                                     {draft.currentStep === 4 &&
//                                         "Set up your payout method and upload your legal documents (optional at this stage, required for verification)."}
//                                 </p>
//                             </div>

//                             {/* ── STEP 0: Type ── */}
//                             {draft.currentStep === 0 && (
//                                 <div className="grid gap-4 sm:grid-cols-2">
//                                     {PROPERTY_TYPES.map((pt) => (
//                                         <button
//                                             key={pt.type}
//                                             onClick={() =>
//                                                 updateDraft({
//                                                     propertyType: pt.type,
//                                                     propertyFamily: pt.family as PropertyFamily,
//                                                 })
//                                             }
//                                             className={cn(
//                                                 "flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition",
//                                                 draft.propertyType === pt.type
//                                                     ? "border-primary bg-primary/5"
//                                                     : "border-border hover:border-primary/50",
//                                             )}
//                                         >
//                                             <span className="font-bold">{pt.type}</span>
//                                             <span className="text-xs text-muted-foreground">
//                                                 {pt.family} setup
//                                             </span>
//                                         </button>
//                                     ))}
//                                 </div>
//                             )}

//                             {/* ── STEP 1: Location (Cascading + Map) ── */}
//                             {draft.currentStep === 1 && (
//                                 <div className="space-y-6">
//                                     {/* Region / City / Sub-city cascade */}
//                                     <div className="grid gap-4 sm:grid-cols-3">
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 Region
//                                             </label>
//                                             <select
//                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                 value={draft.region}
//                                                 onChange={(e) => onRegionChange(e.target.value)}
//                                             >
//                                                 <option value="">Select region</option>
//                                                 {ETHIOPIA_REGIONS.map((r) => (
//                                                     <option key={r} value={r}>
//                                                         {r}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                         </div>

//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 City / Zone
//                                             </label>
//                                             <select
//                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                 value={draft.city}
//                                                 onChange={(e) => onCityChange(e.target.value)}
//                                                 disabled={!draft.region}
//                                             >
//                                                 <option value="">Select city</option>
//                                                 {availableCities.map((c) => (
//                                                     <option key={c.name} value={c.name}>
//                                                         {c.name}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                             {draft.region && availableCities.length === 0 && (
//                                                 <p className="text-xs text-muted-foreground">
//                                                     No cities seeded for this region yet. Type below.
//                                                 </p>
//                                             )}
//                                         </div>

//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 Sub-city / Woreda
//                                             </label>
//                                             <select
//                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                 value={draft.subCity}
//                                                 onChange={(e) => onSubCityChange(e.target.value)}
//                                                 disabled={availableSubCities.length === 0}
//                                             >
//                                                 <option value="">Select sub-city (optional)</option>
//                                                 {availableSubCities.map((s) => (
//                                                     <option key={s.name} value={s.name}>
//                                                         {s.name}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                         </div>
//                                     </div>

//                                     {/* Fallback manual input when region not seeded */}
//                                     {draft.region && availableCities.length === 0 && (
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 City name (type manually)
//                                             </label>
//                                             <Input
//                                                 placeholder="e.g. Woldiya"
//                                                 value={draft.city}
//                                                 onChange={(e) =>
//                                                     updateDraft({ city: e.target.value })
//                                                 }
//                                             />
//                                         </div>
//                                     )}

//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Street address (optional)
//                                         </label>
//                                         <Input
//                                             placeholder="e.g. Bole Road, 123"
//                                             value={draft.address}
//                                             onChange={(e) =>
//                                                 updateDraft({ address: e.target.value })
//                                             }
//                                         />
//                                     </div>

//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Directions / landmark (required if no address)
//                                         </label>
//                                         <Textarea
//                                             placeholder="e.g. 200m past Fasilides Bath on the Azezo road, blue gate"
//                                             value={draft.directions}
//                                             onChange={(e) =>
//                                                 updateDraft({ directions: e.target.value })
//                                             }
//                                         />
//                                     </div>

//                                     {/* Real interactive map */}
//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Exact location
//                                         </label>
//                                         <LocationPicker
//                                             lat={draft.lat}
//                                             lng={draft.lng}
//                                             onChange={(lat, lng) => updateDraft({ lat, lng })}
//                                             defaultCenter={
//                                                 draft.city
//                                                     ? getCityCoords(draft.city) ?? undefined
//                                                     : undefined
//                                             }
//                                         />
//                                     </div>
//                                 </div>
//                             )}

//                             {/* ── STEP 2: Details (unchanged) ── */}
//                             {draft.currentStep === 2 && (
//                                 <div className="space-y-5">
//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Property Name
//                                         </label>
//                                         <Input
//                                             placeholder="e.g. Maribela Hotel"
//                                             value={draft.name}
//                                             onChange={(e) =>
//                                                 updateDraft({ name: e.target.value })
//                                             }
//                                         />
//                                     </div>
//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Short Summary
//                                         </label>
//                                         <Input
//                                             placeholder="One-line hook for search results"
//                                             maxLength={200}
//                                             value={draft.summary}
//                                             onChange={(e) =>
//                                                 updateDraft({ summary: e.target.value })
//                                             }
//                                         />
//                                     </div>
//                                     <div className="space-y-2">
//                                         <label className="text-sm font-semibold">
//                                             Description
//                                         </label>
//                                         <Textarea
//                                             placeholder="Tell guests what makes your property special..."
//                                             className="min-h-[150px]"
//                                             value={draft.description}
//                                             onChange={(e) =>
//                                                 updateDraft({ description: e.target.value })
//                                             }
//                                         />
//                                     </div>
//                                     <div className="grid gap-4 sm:grid-cols-2">
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 Star Rating
//                                             </label>
//                                             <select
//                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                 value={draft.starRating ?? ""}
//                                                 onChange={(e) =>
//                                                     updateDraft({
//                                                         starRating: e.target.value
//                                                             ? Number(e.target.value)
//                                                             : null,
//                                                     })
//                                                 }
//                                             >
//                                                 <option value="">Not rated</option>
//                                                 <option value="1">1 Star</option>
//                                                 <option value="2">2 Stars</option>
//                                                 <option value="3">3 Stars</option>
//                                                 <option value="4">4 Stars</option>
//                                                 <option value="5">5 Stars</option>
//                                             </select>
//                                         </div>
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">
//                                                 Total Rooms
//                                             </label>
//                                             <Input
//                                                 type="number"
//                                                 placeholder="e.g. 24"
//                                                 value={draft.totalRooms ?? ""}
//                                                 onChange={(e) =>
//                                                     updateDraft({
//                                                         totalRooms: e.target.value
//                                                             ? Number(e.target.value)
//                                                             : null,
//                                                     })
//                                                 }
//                                             />
//                                         </div>
//                                     </div>
//                                 </div>
//                             )}

//                             {/* ── STEP 3: Photos (unchanged placeholder) ── */}
//                             {draft.currentStep === 3 && (
//                                 <div className="rounded-2xl border-2 border-dashed bg-secondary/20 p-12 text-center">
//                                     <ImageIcon className="mx-auto size-12 text-muted-foreground/50 mb-4" />
//                                     <h4 className="font-semibold text-lg mb-1">
//                                         Upload Photos
//                                     </h4>
//                                     <p className="text-sm text-muted-foreground mb-6">
//                                         Minimum 5 photos including exterior and rooms.
//                                     </p>
//                                     <Button variant="outline" className="rounded-full">
//                                         Select Files
//                                     </Button>
//                                 </div>
//                             )}

//                             {/* ── STEP 4: Legal & Payout (UPDATED) ── */}
//                             {draft.currentStep === 4 && (
//                                 <div className="space-y-8">
//                                     {/* Info banner */}
//                                     <div className="flex gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm">
//                                         <AlertTriangle className="size-5 shrink-0 text-warning" />
//                                         <p>
//                                             Your listing will not go live until our team verifies
//                                             these details. You can save this as a draft and
//                                             submit documents later.
//                                         </p>
//                                     </div>

//                                     {/* Legal entity */}
//                                     <div className="space-y-4">
//                                         <h4 className="font-display text-xl">
//                                             Legal entity
//                                         </h4>
//                                         <div className="grid gap-4 sm:grid-cols-2">
//                                             <div className="space-y-2">
//                                                 <label className="text-sm font-semibold">
//                                                     Registered business name
//                                                 </label>
//                                                 <Input
//                                                     placeholder="e.g. Maribela Hospitality PLC"
//                                                     value={draft.legalEntityName}
//                                                     onChange={(e) =>
//                                                         updateDraft({
//                                                             legalEntityName: e.target.value,
//                                                         })
//                                                     }
//                                                 />
//                                             </div>
//                                             <div className="space-y-2">
//                                                 <label className="text-sm font-semibold">
//                                                     Tax ID (TIN)
//                                                 </label>
//                                                 <Input
//                                                     placeholder="e.g. 0001234567"
//                                                     value={draft.taxId}
//                                                     onChange={(e) =>
//                                                         updateDraft({ taxId: e.target.value })
//                                                     }
//                                                 />
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Payout method */}
//                                     <div className="space-y-4">
//                                         <h4 className="font-display text-xl">
//                                             Payout method
//                                         </h4>
//                                         <p className="text-sm text-muted-foreground">
//                                             How would you like to receive your earnings from
//                                             Chilimo? Guests pay online via Chapa (Telebirr,
//                                             CBE Birr, cards), and we pay you minus commission.
//                                         </p>

//                                         <div className="grid gap-3 sm:grid-cols-2">
//                                             <button
//                                                 onClick={() =>
//                                                     updateDraft({ payoutMethod: "bank" })
//                                                 }
//                                                 className={cn(
//                                                     "flex items-start gap-3 rounded-2xl border-2 p-5 text-left transition",
//                                                     draft.payoutMethod === "bank"
//                                                         ? "border-primary bg-primary/5"
//                                                         : "border-border hover:border-primary/50",
//                                                 )}
//                                             >
//                                                 <Landmark className="mt-0.5 size-5 text-primary" />
//                                                 <div>
//                                                     <p className="font-bold">Bank transfer</p>
//                                                     <p className="text-xs text-muted-foreground">
//                                                         CBE, Awash, Dashen, and 7 more
//                                                     </p>
//                                                 </div>
//                                             </button>
//                                             <button
//                                                 onClick={() =>
//                                                     updateDraft({ payoutMethod: "mobile" })
//                                                 }
//                                                 className={cn(
//                                                     "flex items-start gap-3 rounded-2xl border-2 p-5 text-left transition",
//                                                     draft.payoutMethod === "mobile"
//                                                         ? "border-primary bg-primary/5"
//                                                         : "border-border hover:border-primary/50",
//                                                 )}
//                                             >
//                                                 <Smartphone className="mt-0.5 size-5 text-primary" />
//                                                 <div>
//                                                     <p className="font-bold">Mobile money</p>
//                                                     <p className="text-xs text-muted-foreground">
//                                                         Telebirr, CBE Birr, M-Pesa
//                                                     </p>
//                                                 </div>
//                                             </button>
//                                         </div>

//                                         {draft.payoutMethod === "bank" && (
//                                             <div className="grid gap-4 sm:grid-cols-2">
//                                                 <div className="space-y-2">
//                                                     <label className="text-sm font-semibold">
//                                                         Bank
//                                                     </label>
//                                                     <select
//                                                         className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                         value={draft.bankName}
//                                                         onChange={(e) =>
//                                                             updateDraft({
//                                                                 bankName: e.target.value,
//                                                             })
//                                                         }
//                                                     >
//                                                         <option value="">
//                                                             Select bank
//                                                         </option>
//                                                         {ETHIOPIAN_BANKS.map((b) => (
//                                                             <option key={b} value={b}>
//                                                                 {b}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                 </div>
//                                                 <div className="space-y-2">
//                                                     <label className="text-sm font-semibold">
//                                                         Account number
//                                                     </label>
//                                                     <Input
//                                                         placeholder="e.g. 1000123456789"
//                                                         value={draft.bankAccount}
//                                                         onChange={(e) =>
//                                                             updateDraft({
//                                                                 bankAccount: e.target.value,
//                                                             })
//                                                         }
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}

//                                         {draft.payoutMethod === "mobile" && (
//                                             <div className="grid gap-4 sm:grid-cols-2">
//                                                 <div className="space-y-2">
//                                                     <label className="text-sm font-semibold">
//                                                         Provider
//                                                     </label>
//                                                     <select
//                                                         className="w-full rounded-xl border border-input bg-background px-4 py-2"
//                                                         value={draft.mobileProvider}
//                                                         onChange={(e) =>
//                                                             updateDraft({
//                                                                 mobileProvider: e.target.value,
//                                                             })
//                                                         }
//                                                     >
//                                                         {MOBILE_PROVIDERS.map((p) => (
//                                                             <option key={p} value={p}>
//                                                                 {p}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                 </div>
//                                                 <div className="space-y-2">
//                                                     <label className="text-sm font-semibold">
//                                                         Mobile number
//                                                     </label>
//                                                     <Input
//                                                         placeholder="e.g. 0911234567"
//                                                         value={draft.mobileNumber}
//                                                         onChange={(e) =>
//                                                             updateDraft({
//                                                                 mobileNumber: e.target.value,
//                                                             })
//                                                         }
//                                                     />
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>

//                                     {/* Documents (optional) */}
//                                     <div className="space-y-4">
//                                         <div>
//                                             <h4 className="font-display text-xl">
//                                                 Documents (optional now)
//                                             </h4>
//                                             <p className="text-sm text-muted-foreground">
//                                                 Upload your business licence and proof of
//                                                 ownership. Required for verification — you can
//                                                 add them later from your dashboard.
//                                             </p>
//                                         </div>

//                                         <div className="grid gap-3 sm:grid-cols-2">
//                                             {/* Business licence */}
//                                             <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed bg-secondary/20 p-6 text-center transition hover:border-primary/50">
//                                                 <FileText className="size-8 text-muted-foreground/60" />
//                                                 <span className="text-sm font-semibold">
//                                                     Business licence
//                                                 </span>
//                                                 <span className="text-xs text-muted-foreground">
//                                                     PDF, JPG, PNG · max 20MB
//                                                 </span>
//                                                 <input
//                                                     type="file"
//                                                     className="hidden"
//                                                     accept=".pdf,.jpg,.jpeg,.png"
//                                                     onChange={(e) => {
//                                                         const file =
//                                                             e.target.files?.[0];
//                                                         if (file)
//                                                             handleDocUpload(
//                                                                 "business_licence",
//                                                                 file,
//                                                             );
//                                                     }}
//                                                 />
//                                                 {uploading === "business_licence" && (
//                                                     <span className="text-xs text-primary">
//                                                         Uploading...
//                                                     </span>
//                                                 )}
//                                             </label>

//                                             {/* Ownership proof */}
//                                             <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed bg-secondary/20 p-6 text-center transition hover:border-primary/50">
//                                                 <FileText className="size-8 text-muted-foreground/60" />
//                                                 <span className="text-sm font-semibold">
//                                                     Ownership / lease proof
//                                                 </span>
//                                                 <span className="text-xs text-muted-foreground">
//                                                     Title deed, lease, or management agreement
//                                                 </span>
//                                                 <input
//                                                     type="file"
//                                                     className="hidden"
//                                                     accept=".pdf,.jpg,.jpeg,.png"
//                                                     onChange={(e) => {
//                                                         const file =
//                                                             e.target.files?.[0];
//                                                         if (file)
//                                                             handleDocUpload(
//                                                                 "ownership_proof",
//                                                                 file,
//                                                             );
//                                                     }}
//                                                 />
//                                                 {uploading === "ownership_proof" && (
//                                                     <span className="text-xs text-primary">
//                                                         Uploading...
//                                                     </span>
//                                                 )}
//                                             </label>
//                                         </div>

//                                         {/* Uploaded documents list */}
//                                         {draft.documents.length > 0 && (
//                                             <div className="space-y-2">
//                                                 {draft.documents.map((doc) => (
//                                                     <div
//                                                         key={doc.id}
//                                                         className="flex items-center gap-3 rounded-xl border bg-background p-3"
//                                                     >
//                                                         <FileText className="size-4 text-primary" />
//                                                         <div className="min-w-0 flex-1">
//                                                             <p className="truncate text-sm font-semibold">
//                                                                 {doc.name}
//                                                             </p>
//                                                             <p className="text-xs text-muted-foreground">
//                                                                 {(doc.size / 1024).toFixed(0)} KB ·{" "}
//                                                                 {doc.type ===
//                                                                     "business_licence"
//                                                                     ? "Business licence"
//                                                                     : "Ownership proof"}
//                                                             </p>
//                                                         </div>
//                                                         <Button
//                                                             variant="ghost"
//                                                             size="sm"
//                                                             className="rounded-full text-destructive hover:bg-destructive/10"
//                                                             onClick={() =>
//                                                                 removeDoc(doc.id)
//                                                             }
//                                                         >
//                                                             <Trash2 className="size-3.5" />
//                                                         </Button>
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         )}
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Footer */}
//                             <div className="mt-10 flex items-center justify-between border-t pt-6">
//                                 <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                                     <Save className="size-3.5" />
//                                     Draft saved automatically
//                                 </div>
//                                 <div className="flex gap-3">
//                                     {draft.currentStep > 0 && (
//                                         <Button
//                                             variant="outline"
//                                             className="rounded-full"
//                                             onClick={prevStep}
//                                         >
//                                             <ChevronLeft className="size-4" /> Back
//                                         </Button>
//                                     )}
//                                     {draft.currentStep < STEPS.length - 1 ? (
//                                         <Button
//                                             variant="gold"
//                                             className="rounded-full"
//                                             onClick={nextStep}
//                                         >
//                                             Continue <ChevronRight className="size-4" />
//                                         </Button>
//                                     ) : (
//                                         <Button
//                                             variant="gold"
//                                             className="rounded-full"
//                                             onClick={handleSubmit}
//                                         >
//                                             Submit for Review{" "}
//                                             <Check className="size-4" />
//                                         </Button>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>
//                     </main>
//                 </div>
//             </div>
//         </div>
//     );
// }









// // // src/routes/list-your-property.tsx
// // import { createFileRoute, useNavigate } from "@tanstack/react-router";
// // import { useState, useEffect, useCallback } from "react";
// // import {
// //     Check, ChevronLeft, ChevronRight, MapPin, Building2,
// //     Image as ImageIcon, ShieldCheck, Save, Info
// // } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { cn } from "@/lib/utils";
// // import { ListingDraft, initialDraft, PropertyFamily } from "@/lib/listing-draft";

// // export const Route = createFileRoute("/list-your-property")({
// //     component: ListPropertyWizard,
// // });

// // const STEPS = [
// //     { id: "type", title: "Property Type", icon: Building2 },
// //     { id: "location", title: "Location", icon: MapPin },
// //     { id: "details", title: "Details", icon: Info },
// //     { id: "media", title: "Photos", icon: ImageIcon },
// //     { id: "legal", title: "Legal & Payout", icon: ShieldCheck },
// // ];

// // const PROPERTY_TYPES = [
// //     { type: "Hotel", family: "Hotel-style" },
// //     { type: "Lodge", family: "Hotel-style" },
// //     { type: "Guest house", family: "Hosted" },
// //     { type: "Apartment", family: "Whole-place" },
// //     { type: "Villa", family: "Whole-place" },
// //     { type: "Campsite", family: "Outdoor" },
// // ];

// // function ListPropertyWizard() {
// //     const navigate = useNavigate();
// //     const [draft, setDraft] = useState<ListingDraft>(() => {
// //         const saved = localStorage.getItem("chilimo_listing_draft");
// //         return saved ? JSON.parse(saved) : initialDraft;
// //     });

// //     // Auto-save to localStorage on every change
// //     useEffect(() => {
// //         localStorage.setItem("chilimo_listing_draft", JSON.stringify(draft));
// //     }, [draft]);

// //     const updateDraft = useCallback((updates: Partial<ListingDraft>) => {
// //         setDraft((prev) => ({ ...prev, ...updates }));
// //     }, []);

// //     const nextStep = () => updateDraft({ currentStep: Math.min(draft.currentStep + 1, STEPS.length - 1) });
// //     const prevStep = () => updateDraft({ currentStep: Math.max(draft.currentStep - 1, 0) });

// //     const handleSubmit = () => {
// //         // In a real app, this would POST to the backend.
// //         console.log("Submitting listing:", draft);
// //         localStorage.removeItem("chilimo_listing_draft"); // Clear draft on success
// //         navigate({ to: "/account/listings" });
// //     };

// //     const currentStepData = STEPS[draft.currentStep];

// //     return (
// //         <div className="min-h-screen bg-secondary/30 py-10">
// //             <div className="mx-auto max-w-6xl px-4 md:px-6">
// //                 <div className="flex flex-col gap-8 lg:flex-row">

// //                     {/* Left Sidebar: Step Tracker */}
// //                     <aside className="w-full lg:w-64 shrink-0">
// //                         <div className="sticky top-24 space-y-2">
// //                             <h2 className="font-display text-2xl mb-6">List your property</h2>
// //                             {STEPS.map((step, idx) => {
// //                                 const Icon = step.icon;
// //                                 const isActive = idx === draft.currentStep;
// //                                 const isComplete = idx < draft.currentStep;
// //                                 return (
// //                                     <button
// //                                         key={step.id}
// //                                         onClick={() => updateDraft({ currentStep: idx })}
// //                                         disabled={idx > draft.currentStep && !draft.name} // Optional: lock future steps
// //                                         className={cn(
// //                                             "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition",
// //                                             isActive ? "bg-primary text-primary-foreground shadow-soft" :
// //                                                 isComplete ? "text-primary font-semibold" : "text-muted-foreground hover:bg-secondary"
// //                                         )}
// //                                     >
// //                                         <div className={cn(
// //                                             "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
// //                                             isActive ? "border-primary-foreground/30" :
// //                                                 isComplete ? "border-primary bg-primary text-primary-foreground" : "border-muted"
// //                                         )}>
// //                                             {isComplete ? <Check className="size-4" /> : <Icon className="size-4" />}
// //                                         </div>
// //                                         <span className="text-sm">{step.title}</span>
// //                                     </button>
// //                                 );
// //                             })}
// //                         </div>
// //                     </aside>

// //                     {/* Main Content Area */}
// //                     <main className="flex-1">
// //                         <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-10">

// //                             {/* Top Progress Bar (Mobile) */}
// //                             <div className="mb-8 lg:hidden">
// //                                 <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
// //                                     <span>Step {draft.currentStep + 1} of {STEPS.length}</span>
// //                                     <span>{Math.round(((draft.currentStep + 1) / STEPS.length) * 100)}%</span>
// //                                 </div>
// //                                 <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
// //                                     <div
// //                                         className="h-full bg-primary transition-all duration-300"
// //                                         style={{ width: `${((draft.currentStep + 1) / STEPS.length) * 100}%` }}
// //                                     />
// //                                 </div>
// //                             </div>

// //                             {/* Step Content */}
// //                             <div className="mb-10">
// //                                 <h3 className="font-display text-3xl mb-2">{currentStepData.title}</h3>
// //                                 <p className="text-muted-foreground">
// //                                     {draft.currentStep === 0 && "What kind of property are you listing? This helps us tailor the rest of the setup."}
// //                                     {draft.currentStep === 1 && "Where is your property located? We'll use this to place it on the map."}
// //                                     {draft.currentStep === 2 && "Tell us about the space. A great description increases bookings."}
// //                                     {draft.currentStep === 3 && "Upload high-quality photos. Listings with 20+ photos get 3x more bookings."}
// //                                     {draft.currentStep === 4 && "We need these details to verify your business and set up payouts."}
// //                                 </p>
// //                             </div>

// //                             {/* Render Step Forms */}
// //                             {draft.currentStep === 0 && (
// //                                 <div className="grid gap-4 sm:grid-cols-2">
// //                                     {PROPERTY_TYPES.map((pt) => (
// //                                         <button
// //                                             key={pt.type}
// //                                             onClick={() => updateDraft({ propertyType: pt.type, propertyFamily: pt.family as PropertyFamily })}
// //                                             className={cn(
// //                                                 "flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition",
// //                                                 draft.propertyType === pt.type
// //                                                     ? "border-primary bg-primary/5"
// //                                                     : "border-border hover:border-primary/50"
// //                                             )}
// //                                         >
// //                                             <span className="font-bold">{pt.type}</span>
// //                                             <span className="text-xs text-muted-foreground">{pt.family} setup</span>
// //                                         </button>
// //                                     ))}
// //                                 </div>
// //                             )}

// //                             {draft.currentStep === 1 && (
// //                                 <div className="space-y-5">
// //                                     <div className="grid gap-4 sm:grid-cols-2">
// //                                         <div className="space-y-2">
// //                                             <label className="text-sm font-semibold">Country</label>
// //                                             <select
// //                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
// //                                                 value={draft.country}
// //                                                 onChange={(e) => updateDraft({ country: e.target.value })}
// //                                             >
// //                                                 <option>Ethiopia</option>
// //                                                 <option>Kenya</option>
// //                                                 <option>Tanzania</option>
// //                                             </select>
// //                                         </div>
// //                                         <div className="space-y-2">
// //                                             <label className="text-sm font-semibold">City</label>
// //                                             <Input
// //                                                 placeholder="e.g. Addis Ababa"
// //                                                 value={draft.city}
// //                                                 onChange={(e) => updateDraft({ city: e.target.value })}
// //                                             />
// //                                         </div>
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Street Address</label>
// //                                         <Input
// //                                             placeholder="e.g. Bole Road, 123"
// //                                             value={draft.address}
// //                                             onChange={(e) => updateDraft({ address: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Directions (optional)</label>
// //                                         <Textarea
// //                                             placeholder="e.g. 200m past the blue gate..."
// //                                             value={draft.directions}
// //                                             onChange={(e) => updateDraft({ directions: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     {/* Map Picker Placeholder */}
// //                                     <div className="flex h-48 items-center justify-center rounded-xl border-2 border-dashed bg-secondary/50 text-muted-foreground">
// //                                         <MapPin className="mr-2 size-5" /> Interactive Map Picker Here
// //                                     </div>
// //                                 </div>
// //                             )}

// //                             {draft.currentStep === 2 && (
// //                                 <div className="space-y-5">
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Property Name</label>
// //                                         <Input
// //                                             placeholder="e.g. Maribela Hotel"
// //                                             value={draft.name}
// //                                             onChange={(e) => updateDraft({ name: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Short Summary</label>
// //                                         <Input
// //                                             placeholder="One-line hook for search results"
// //                                             maxLength={200}
// //                                             value={draft.summary}
// //                                             onChange={(e) => updateDraft({ summary: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Description</label>
// //                                         <Textarea
// //                                             placeholder="Tell guests what makes your property special..."
// //                                             className="min-h-[150px]"
// //                                             value={draft.description}
// //                                             onChange={(e) => updateDraft({ description: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="grid gap-4 sm:grid-cols-2">
// //                                         <div className="space-y-2">
// //                                             <label className="text-sm font-semibold">Star Rating</label>
// //                                             <select
// //                                                 className="w-full rounded-xl border border-input bg-background px-4 py-2"
// //                                                 value={draft.starRating || ""}
// //                                                 onChange={(e) => updateDraft({ starRating: Number(e.target.value) })}
// //                                             >
// //                                                 <option value="">Not rated</option>
// //                                                 <option value="1">1 Star</option>
// //                                                 <option value="2">2 Stars</option>
// //                                                 <option value="3">3 Stars</option>
// //                                                 <option value="4">4 Stars</option>
// //                                                 <option value="5">5 Stars</option>
// //                                             </select>
// //                                         </div>
// //                                         <div className="space-y-2">
// //                                             <label className="text-sm font-semibold">Total Rooms</label>
// //                                             <Input
// //                                                 type="number"
// //                                                 placeholder="e.g. 24"
// //                                                 value={draft.totalRooms || ""}
// //                                                 onChange={(e) => updateDraft({ totalRooms: Number(e.target.value) })}
// //                                             />
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                             )}

// //                             {draft.currentStep === 3 && (
// //                                 <div className="rounded-2xl border-2 border-dashed bg-secondary/20 p-12 text-center">
// //                                     <ImageIcon className="mx-auto size-12 text-muted-foreground/50 mb-4" />
// //                                     <h4 className="font-semibold text-lg mb-1">Upload Photos</h4>
// //                                     <p className="text-sm text-muted-foreground mb-6">Minimum 5 photos including exterior and rooms.</p>
// //                                     <Button variant="outline" className="rounded-full">
// //                                         Select Files
// //                                     </Button>
// //                                 </div>
// //                             )}

// //                             {draft.currentStep === 4 && (
// //                                 <div className="space-y-5">
// //                                     <div className="rounded-xl border border-warning/30 bg-warning/10 p-4 text-sm text-warning-foreground flex gap-3">
// //                                         <Info className="size-5 shrink-0" />
// //                                         <p>Your listing will not be visible to guests until our team verifies these details (usually 2 business days).</p>
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Registered Business Name</label>
// //                                         <Input
// //                                             placeholder="e.g. Maribela Hospitality PLC"
// //                                             value={draft.legalEntityName}
// //                                             onChange={(e) => updateDraft({ legalEntityName: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Tax ID (TIN)</label>
// //                                         <Input
// //                                             placeholder="e.g. 0001234567"
// //                                             value={draft.taxId}
// //                                             onChange={(e) => updateDraft({ taxId: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div className="space-y-2">
// //                                         <label className="text-sm font-semibold">Payout Method</label>
// //                                         <select
// //                                             className="w-full rounded-xl border border-input bg-background px-4 py-2"
// //                                             value={draft.payoutMethod}
// //                                             onChange={(e) => updateDraft({ payoutMethod: e.target.value })}
// //                                         >
// //                                             <option value="bank">Local Bank Transfer</option>
// //                                             <option value="mobile">Mobile Money (Telebirr)</option>
// //                                         </select>
// //                                     </div>
// //                                 </div>
// //                             )}

// //                             {/* Navigation Footer */}
// //                             <div className="mt-10 flex items-center justify-between border-t pt-6">
// //                                 <div className="flex items-center gap-2 text-xs text-muted-foreground">
// //                                     <Save className="size-3.5" />
// //                                     Draft saved automatically
// //                                 </div>
// //                                 <div className="flex gap-3">
// //                                     {draft.currentStep > 0 && (
// //                                         <Button variant="outline" className="rounded-full" onClick={prevStep}>
// //                                             <ChevronLeft className="size-4" /> Back
// //                                         </Button>
// //                                     )}
// //                                     {draft.currentStep < STEPS.length - 1 ? (
// //                                         <Button variant="gold" className="rounded-full" onClick={nextStep}>
// //                                             Continue <ChevronRight className="size-4" />
// //                                         </Button>
// //                                     ) : (
// //                                         <Button variant="gold" className="rounded-full" onClick={handleSubmit}>
// //                                             Submit for Review <Check className="size-4" />
// //                                         </Button>
// //                                     )}
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </main>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // }










// // // // src/routes/list-your-property.tsx
// // // import { createFileRoute, Link } from "@tanstack/react-router";
// // // import { CheckCircle2, BedDouble, Camera, Wallet, ArrowRight } from "lucide-react";
// // // import { MarketingShell } from "@/components/site/Shell";
// // // import { Button } from "@/components/ui/button";
// // // import { images } from "@/lib/data";

// // // export const Route = createFileRoute("/list-your-property")({
// // //     head: () => ({
// // //         meta: [
// // //             { title: "List your property on Chilimo — Reach travelers across Ethiopia" },
// // //             { name: "description", content: "Join Chilimo's marketplace of verified Ethiopian stays. Free to list, 20-minute setup, payouts in ETB or USD." },
// // //             { property: "og:title", content: "List your property on Chilimo" },
// // //             { property: "og:description", content: "Reach travelers from around the world. Free to list." },
// // //             { property: "og:type", content: "website" },
// // //             { name: "twitter:card", content: "summary_large_image" },
// // //         ],
// // //     }),
// // //     component: ListYourProperty,
// // // });

// // // function ListYourProperty() {
// // //     return (
// // //         <MarketingShell overlay>
// // //             <section className="relative flex min-h-[80vh] items-end overflow-hidden">
// // //                 <img src={images.lalibela} alt="" className="absolute inset-0 size-full object-cover" />
// // //                 <div className="absolute inset-0 bg-hero-overlay" />
// // //                 <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 lg:px-8">
// // //                     <p className="eyebrow !text-gold">Partner with Chilimo</p>
// // //                     <h1 className="mt-4 max-w-3xl text-5xl font-medium text-ink-foreground md:text-7xl">
// // //                         List your property on Ethiopia's most trusted travel platform
// // //                     </h1>
// // //                     <p className="mt-5 max-w-2xl text-lg text-ink-foreground/85">
// // //                         Free to list. 20-minute setup. Reach travelers from around the world. Payouts in ETB or USD.
// // //                     </p>
// // //                     <div className="mt-8 flex flex-wrap gap-3">
// // //                         <Button asChild variant="gold" size="xl" className="rounded-full">
// // //                             <Link to="/account/listings">Continue setup <ArrowRight className="size-4" /></Link>
// // //                         </Button>
// // //                         <Button asChild variant="glass" size="xl" className="rounded-full">
// // //                             <Link to="/about">How it works</Link>
// // //                         </Button>
// // //                     </div>
// // //                 </div>
// // //             </section>

// // //             <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
// // //                 <p className="eyebrow">Why list with Chilimo</p>
// // //                 <h2 className="mt-3 max-w-2xl text-4xl font-medium md:text-5xl">A marketplace built for Ethiopian hosts</h2>

// // //                 <div className="mt-12 grid gap-6 md:grid-cols-3">
// // //                     {[
// // //                         { icon: BedDouble, title: "20-minute setup", body: "A wizard designed for phones. Add rooms, rates, photos, and policies from anywhere." },
// // //                         { icon: Wallet, title: "Payouts in ETB or USD", body: "Weekly payouts to your local bank or mobile money. Clear commission, transparent invoices." },
// // //                         { icon: Camera, title: "Free professional photos", body: "Our team photographs your first listing at no charge, so you look your best." },
// // //                         { icon: CheckCircle2, title: "Verified partners only", body: "KYC, licence checks, and listing review. Guests trust Chilimo-listed properties." },
// // //                         { icon: BedDouble, title: "Instant bookings", body: "Calendar sync, real-time availability, no double bookings. Manage everything from one screen." },
// // //                         { icon: Wallet, title: "Map-native discovery", body: "Guests find you by distance to Chilimo attractions, events, and tours — not just city name." },
// // //                     ].map(({ icon: Icon, title, body }) => (
// // //                         <div key={title} className="rounded-3xl border bg-card p-6 shadow-soft">
// // //                             <Icon className="size-7 text-primary" />
// // //                             <h3 className="mt-4 font-display text-xl">{title}</h3>
// // //                             <p className="mt-2 text-sm text-muted-foreground">{body}</p>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </section>

// // //             <section className="border-y bg-secondary/30 py-20">
// // //                 <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
// // //                     <p className="eyebrow">Get started</p>
// // //                     <h2 className="mt-3 text-4xl font-medium md:text-5xl">Ready to list your property?</h2>
// // //                     <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
// // //                         Submit a listing today and reach travelers from Ethiopia and around the world.
// // //                     </p>
// // //                     <div className="mt-8 flex flex-wrap justify-center gap-3">
// // //                         <Button asChild variant="gold" size="xl" className="rounded-full">
// // //                             <Link to="/account/listings">Start setup <ArrowRight className="size-4" /></Link>
// // //                         </Button>
// // //                         <Button asChild variant="outline" size="xl" className="rounded-full">
// // //                             <Link to="/contact">Talk to the team</Link>
// // //                         </Button>
// // //                     </div>
// // //                 </div>
// // //             </section>
// // //         </MarketingShell>
// // //     );
// // // }