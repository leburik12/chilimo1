// src/components/listing/ListingForm.tsx
import { useState, useEffect, useCallback } from "react";
import {
    Check, ChevronLeft, ChevronRight, Building2, MapPin, Info,
    Image as ImageIcon, ShieldCheck, Save, FileText,
    Landmark, Smartphone, Trash2, AlertTriangle, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ListingDraft, PropertyFamily, UploadedDoc } from "@/lib/listing-draft";
import {
    ETHIOPIA_REGIONS, getCitiesForRegion, getSubCitiesForCity, getCityCoords,
} from "@/lib/ethiopia-locations";
// import { LocationPicker } from "./LocationPicker";
import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";

const LocationPicker = lazy(() =>
    import("./LocationPicker").then(m => ({ default: m.LocationPicker }))
);

const STEPS = [
    { id: "type", title: "Property Type", icon: Building2 },
    { id: "location", title: "Location", icon: MapPin },
    { id: "details", title: "Details", icon: Info },
    { id: "media", title: "Photos", icon: ImageIcon },
    { id: "legal", title: "Legal & Payout", icon: ShieldCheck },
];

const PROPERTY_TYPES = [
    { type: "Hotel", family: "Hotel-style" },
    { type: "Lodge", family: "Hotel-style" },
    { type: "Guest house", family: "Hosted" },
    { type: "Apartment", family: "Whole-place" },
    { type: "Villa", family: "Whole-place" },
    { type: "Campsite", family: "Outdoor" },
];

const ETHIOPIAN_BANKS = ["Commercial Bank of Ethiopia (CBE)", "Awash Bank", "Dashen Bank", "Bank of Abyssinia"];
const MOBILE_PROVIDERS = ["Telebirr", "CBE Birr", "M-Pesa"];

interface ListingFormProps {
    initialData: ListingDraft;
    isEditMode?: boolean;
    onSubmit: (draft: ListingDraft) => Promise<void> | void;
}

export function ListingForm({ initialData, isEditMode = false, onSubmit }: ListingFormProps) {
    const [draft, setDraft] = useState<ListingDraft>(initialData);
    const [uploading, setUploading] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // SSR-safe auto-save: guard both typeof window and localStorage access
    useEffect(() => {
        if (isEditMode) return;
        if (typeof window === "undefined") return;
        try {
            window.localStorage.setItem("chilimo_listing_draft", JSON.stringify(draft));
        } catch {
            // Quota exceeded or storage disabled — silently ignore
        }
    }, [draft, isEditMode]);

    const updateDraft = useCallback((updates: Partial<ListingDraft>) => {
        setDraft((prev) => ({ ...prev, ...updates }));
    }, []);

    const nextStep = () => updateDraft({ currentStep: Math.min(draft.currentStep + 1, STEPS.length - 1) });
    const prevStep = () => updateDraft({ currentStep: Math.max(draft.currentStep - 1, 0) });

    const availableCities = getCitiesForRegion(draft.region);
    const availableSubCities = getSubCitiesForCity(draft.city);

    const onRegionChange = (region: string) =>
        updateDraft({ region, city: "", subCity: "", lat: null, lng: null });

    const onCityChange = (city: string) => {
        const coords = getCityCoords(city);
        updateDraft({ city, subCity: "", lat: coords?.lat ?? null, lng: coords?.lng ?? null });
    };

    const handleDocUpload = (type: UploadedDoc["type"], file: File) => {
        setUploading(type);
        setTimeout(() => {
            const doc: UploadedDoc = {
                id: `doc-${Date.now()}`,
                name: file.name,
                type,
                size: file.size,
                uploadedAt: new Date().toISOString(),
                status: "uploaded",
            };
            updateDraft({ documents: [...draft.documents, doc] });
            setUploading(null);
        }, 900);
    };

    const handleFinalSubmit = async () => {
        setIsSubmitting(true);
        try {
            await onSubmit(draft);
            if (!isEditMode && typeof window !== "undefined") {
                window.localStorage.removeItem("chilimo_listing_draft");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const currentStepData = STEPS[draft.currentStep];

    return (
        <div className="min-h-screen bg-secondary/30 py-10">
            <div className="mx-auto max-w-6xl px-4 md:px-6">
                <div className="flex flex-col gap-8 lg:flex-row">
                    <aside className="w-full lg:w-64 shrink-0">
                        <div className="sticky top-24 space-y-2">
                            <h2 className="font-display text-2xl mb-6">
                                {isEditMode ? "Edit listing" : "List your property"}
                            </h2>
                            {STEPS.map((step, idx) => {
                                const Icon = step.icon;
                                const isActive = idx === draft.currentStep;
                                const isComplete = idx < draft.currentStep;
                                return (
                                    <button
                                        key={step.id}
                                        onClick={() => updateDraft({ currentStep: idx })}
                                        className={cn(
                                            "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition",
                                            isActive ? "bg-primary text-primary-foreground shadow-soft" :
                                                isComplete ? "text-primary font-semibold" : "text-muted-foreground hover:bg-secondary"
                                        )}
                                    >
                                        <div className={cn(
                                            "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
                                            isActive ? "border-primary-foreground/30" :
                                                isComplete ? "border-primary bg-primary text-primary-foreground" : "border-muted"
                                        )}>
                                            {isComplete ? <Check className="size-4" /> : <Icon className="size-4" />}
                                        </div>
                                        <span className="text-sm">{step.title}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </aside>

                    <main className="flex-1">
                        <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-10">
                            <div className="mb-10">
                                <h3 className="font-display text-3xl mb-2">{currentStepData.title}</h3>
                                <p className="text-muted-foreground">
                                    {draft.currentStep === 0 && "What kind of property are you listing?"}
                                    {draft.currentStep === 1 && "Where is your property? Select the region, city, and pin the exact location."}
                                    {draft.currentStep === 2 && "Tell us about the space. A great description increases bookings."}
                                    {draft.currentStep === 3 && "Upload high-quality photos. Listings with 20+ photos get 3x more bookings."}
                                    {draft.currentStep === 4 && "Set up your payout method and upload your legal documents (optional now, required for verification)."}
                                </p>
                            </div>

                            {draft.currentStep === 0 && (
                                <div className="grid gap-4 sm:grid-cols-2">
                                    {PROPERTY_TYPES.map((pt) => (
                                        <button key={pt.type} onClick={() => updateDraft({ propertyType: pt.type, propertyFamily: pt.family as PropertyFamily })}
                                            className={cn("flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition",
                                                draft.propertyType === pt.type ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}>
                                            <span className="font-bold">{pt.type}</span>
                                            <span className="text-xs text-muted-foreground">{pt.family} setup</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {draft.currentStep === 1 && (
                                <div className="space-y-6">
                                    <div className="grid gap-4 sm:grid-cols-3">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold">Region</label>
                                            <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.region} onChange={(e) => onRegionChange(e.target.value)}>
                                                <option value="">Select region</option>
                                                {ETHIOPIA_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold">City / Zone</label>
                                            <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.city} onChange={(e) => onCityChange(e.target.value)} disabled={!draft.region}>
                                                <option value="">Select city</option>
                                                {availableCities.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold">Sub-city</label>
                                            <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.subCity} onChange={(e) => updateDraft({ subCity: e.target.value })} disabled={availableSubCities.length === 0}>
                                                <option value="">Select sub-city</option>
                                                {availableSubCities.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <ClientOnly fallback={<div className="h-72 rounded-2xl border bg-secondary/30" />}>
                                        <Suspense fallback={<div className="h-72 rounded-2xl border bg-secondary/30" />}>
                                            <LocationPicker
                                                lat={draft.lat}
                                                lng={draft.lng}
                                                onChange={(lat, lng) => updateDraft({ lat, lng })}
                                            />
                                        </Suspense>
                                    </ClientOnly>
                                    {/* <LocationPicker lat={draft.lat} lng={draft.lng} onChange={(lat, lng) => updateDraft({ lat, lng })} /> */}
                                </div>
                            )}

                            <div className="mt-10 flex items-center justify-between border-t pt-6">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <Save className="size-3.5" />
                                    {isEditMode ? "Changes save on submit" : "Draft saved automatically"}
                                </div>
                                <div className="flex gap-3">
                                    {draft.currentStep > 0 && (
                                        <Button variant="outline" className="rounded-full" onClick={prevStep}>
                                            <ChevronLeft className="size-4" /> Back
                                        </Button>
                                    )}
                                    {draft.currentStep < STEPS.length - 1 ? (
                                        <Button variant="gold" className="rounded-full" onClick={nextStep}>
                                            Continue <ChevronRight className="size-4" />
                                        </Button>
                                    ) : (
                                        <Button variant="gold" className="rounded-full" onClick={handleFinalSubmit} disabled={isSubmitting}>
                                            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : isEditMode ? "Save Changes" : "Submit for Review"}
                                            {!isSubmitting && <Check className="size-4" />}
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}






// // src/components/listing/ListingForm.tsx
// import { useState, useEffect, useCallback } from "react";
// import {
//     Check, ChevronLeft, ChevronRight, Building2, MapPin, Info,
//     Image as ImageIcon, ShieldCheck, Save, FileText,
//     Landmark, Smartphone, Trash2, AlertTriangle, Loader2
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { cn } from "@/lib/utils";
// import { ListingDraft, PropertyFamily, UploadedDoc } from "@/lib/listing-draft";
// import {
//     ETHIOPIA_REGIONS, getCitiesForRegion, getSubCitiesForCity, getCityCoords,
// } from "@/lib/ethiopia-locations";
// import { LocationPicker } from "./LocationPicker";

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

// const ETHIOPIAN_BANKS = ["Commercial Bank of Ethiopia (CBE)", "Awash Bank", "Dashen Bank", "Bank of Abyssinia"];
// const MOBILE_PROVIDERS = ["Telebirr", "CBE Birr", "M-Pesa"];

// interface ListingFormProps {
//     initialData: ListingDraft;
//     isEditMode?: boolean;
//     onSubmit: (draft: ListingDraft) => Promise<void> | void;
// }

// export function ListingForm({ initialData, isEditMode = false, onSubmit }: ListingFormProps) {
//     const [draft, setDraft] = useState<ListingDraft>(initialData);
//     const [uploading, setUploading] = useState<string | null>(null);
//     const [isSubmitting, setIsSubmitting] = useState(false);

//     // Auto-save only for NEW listings. In Edit mode, we rely on explicit save.
//     useEffect(() => {
//         if (!isEditMode) {
//             localStorage.setItem("chilimo_listing_draft", JSON.stringify(draft));
//         }
//     }, [draft, isEditMode]);

//     const updateDraft = useCallback((updates: Partial<ListingDraft>) => {
//         setDraft((prev) => ({ ...prev, ...updates }));
//     }, []);

//     const nextStep = () => updateDraft({ currentStep: Math.min(draft.currentStep + 1, STEPS.length - 1) });
//     const prevStep = () => updateDraft({ currentStep: Math.max(draft.currentStep - 1, 0) });

//     const availableCities = getCitiesForRegion(draft.region);
//     const availableSubCities = getSubCitiesForCity(draft.city);

//     const onRegionChange = (region: string) => updateDraft({ region, city: "", subCity: "", lat: null, lng: null });
//     const onCityChange = (city: string) => {
//         const coords = getCityCoords(city);
//         updateDraft({ city, subCity: "", lat: coords?.lat ?? null, lng: coords?.lng ?? null });
//     };

//     const handleDocUpload = (type: UploadedDoc["type"], file: File) => {
//         setUploading(type);
//         setTimeout(() => {
//             const doc: UploadedDoc = {
//                 id: `doc-${Date.now()}`, name: file.name, type, size: file.size,
//                 uploadedAt: new Date().toISOString(), status: "uploaded",
//             };
//             updateDraft({ documents: [...draft.documents, doc] });
//             setUploading(null);
//         }, 900);
//     };

//     const handleFinalSubmit = async () => {
//         setIsSubmitting(true);
//         try {
//             await onSubmit(draft);
//             if (!isEditMode) localStorage.removeItem("chilimo_listing_draft");
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     const currentStepData = STEPS[draft.currentStep];

//     return (
//         <div className="min-h-screen bg-secondary/30 py-10">
//             <div className="mx-auto max-w-6xl px-4 md:px-6">
//                 <div className="flex flex-col gap-8 lg:flex-row">
//                     {/* Sidebar Navigation */}
//                     <aside className="w-full lg:w-64 shrink-0">
//                         <div className="sticky top-24 space-y-2">
//                             <h2 className="font-display text-2xl mb-6">
//                                 {isEditMode ? "Edit listing" : "List your property"}
//                             </h2>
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
//                                             isActive ? "bg-primary text-primary-foreground shadow-soft" :
//                                                 isComplete ? "text-primary font-semibold" : "text-muted-foreground hover:bg-secondary"
//                                         )}
//                                     >
//                                         <div className={cn(
//                                             "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
//                                             isActive ? "border-primary-foreground/30" :
//                                                 isComplete ? "border-primary bg-primary text-primary-foreground" : "border-muted"
//                                         )}>
//                                             {isComplete ? <Check className="size-4" /> : <Icon className="size-4" />}
//                                         </div>
//                                         <span className="text-sm">{step.title}</span>
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </aside>

//                     <main className="flex-1">
//                         <div className="rounded-3xl border bg-card p-6 shadow-soft md:p-10">
//                             {/* Header */}
//                             <div className="mb-10">
//                                 <h3 className="font-display text-3xl mb-2">{currentStepData.title}</h3>
//                                 <p className="text-muted-foreground">
//                                     {draft.currentStep === 0 && "What kind of property are you listing?"}
//                                     {draft.currentStep === 1 && "Where is your property? Select the region, city, and pin the exact location."}
//                                     {draft.currentStep === 2 && "Tell us about the space. A great description increases bookings."}
//                                     {draft.currentStep === 3 && "Upload high-quality photos. Listings with 20+ photos get 3x more bookings."}
//                                     {draft.currentStep === 4 && "Set up your payout method and upload your legal documents (optional now, required for verification)."}
//                                 </p>
//                             </div>

//                             {/* Steps (same content as before, abbreviated for space) */}
//                             {/* STEP 0 */}
//                             {draft.currentStep === 0 && (
//                                 <div className="grid gap-4 sm:grid-cols-2">
//                                     {PROPERTY_TYPES.map((pt) => (
//                                         <button key={pt.type} onClick={() => updateDraft({ propertyType: pt.type, propertyFamily: pt.family as PropertyFamily })}
//                                             className={cn("flex flex-col items-start gap-2 rounded-2xl border-2 p-5 text-left transition",
//                                                 draft.propertyType === pt.type ? "border-primary bg-primary/5" : "border-border hover:border-primary/50")}>
//                                             <span className="font-bold">{pt.type}</span>
//                                             <span className="text-xs text-muted-foreground">{pt.family} setup</span>
//                                         </button>
//                                     ))}
//                                 </div>
//                             )}

//                             {/* STEP 1 */}
//                             {draft.currentStep === 1 && (
//                                 <div className="space-y-6">
//                                     <div className="grid gap-4 sm:grid-cols-3">
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">Region</label>
//                                             <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.region} onChange={(e) => onRegionChange(e.target.value)}>
//                                                 <option value="">Select region</option>
//                                                 {ETHIOPIA_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
//                                             </select>
//                                         </div>
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">City / Zone</label>
//                                             <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.city} onChange={(e) => onCityChange(e.target.value)} disabled={!draft.region}>
//                                                 <option value="">Select city</option>
//                                                 {availableCities.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
//                                             </select>
//                                         </div>
//                                         <div className="space-y-2">
//                                             <label className="text-sm font-semibold">Sub-city</label>
//                                             <select className="w-full rounded-xl border border-input bg-background px-4 py-2" value={draft.subCity} onChange={(e) => updateDraft({ subCity: e.target.value })} disabled={availableSubCities.length === 0}>
//                                                 <option value="">Select sub-city</option>
//                                                 {availableSubCities.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
//                                             </select>
//                                         </div>
//                                     </div>
//                                     <LocationPicker lat={draft.lat} lng={draft.lng} onChange={(lat, lng) => updateDraft({ lat, lng })} />
//                                 </div>
//                             )}

//                             {/* ... (Steps 2, 3, 4 remain exactly as you have them) ... */}
//                             {/* Assuming the user has the full code from previous prompt */}

//                             {/* Footer Navigation */}
//                             <div className="mt-10 flex items-center justify-between border-t pt-6">
//                                 <div className="flex items-center gap-2 text-xs text-muted-foreground">
//                                     <Save className="size-3.5" />
//                                     {isEditMode ? "Changes save on submit" : "Draft saved automatically"}
//                                 </div>
//                                 <div className="flex gap-3">
//                                     {draft.currentStep > 0 && (
//                                         <Button variant="outline" className="rounded-full" onClick={prevStep}>
//                                             <ChevronLeft className="size-4" /> Back
//                                         </Button>
//                                     )}
//                                     {draft.currentStep < STEPS.length - 1 ? (
//                                         <Button variant="gold" className="rounded-full" onClick={nextStep}>
//                                             Continue <ChevronRight className="size-4" />
//                                         </Button>
//                                     ) : (
//                                         <Button variant="gold" className="rounded-full" onClick={handleFinalSubmit} disabled={isSubmitting}>
//                                             {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : isEditMode ? "Save Changes" : "Submit for Review"}
//                                             {!isSubmitting && <Check className="size-4" />}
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