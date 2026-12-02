// src/routes/account.saved.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DestinationCard, TourCard } from "@/components/site/Cards";
import { AccountPage, EmptyState } from "@/components/account/AccountShell";
import { FilterTabs, type FilterOption } from "@/components/account/primitives";
import { savedDestinations, savedTours } from "@/lib/account-data";
import { destinations } from "@/lib/data";

export const Route = createFileRoute("/account/saved")({
    component: Saved,
});

function Saved() {
    const [tab, setTab] = useState("tours");

    const tabs: FilterOption[] = [
        { value: "tours", label: "Tours", count: savedTours.length },
        { value: "destinations", label: "Destinations", count: savedDestinations.length },
    ];

    const savedDests = destinations.filter((d) => savedDestinations.includes(d.slug));

    return (
        <AccountPage
            eyebrow="Saved"
            title="Your saved places"
            intro="Tours and destinations you've bookmarked. Compare them or plan a trip around them."
            action={
                <Button asChild variant="outline" className="rounded-full">
                    <Link to="/plan-a-trip">Plan a trip from these</Link>
                </Button>
            }
        >
            <FilterTabs options={tabs} value={tab} onChange={setTab} />

            {tab === "tours" && (
                savedTours.length === 0 ? (
                    <EmptyState
                        icon={Heart}
                        title="No saved tours yet"
                        body="Tap the heart on any tour to save it here."
                        cta={<Button asChild variant="gold" className="rounded-full"><Link to="/tours">Browse tours</Link></Button>}
                    />
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {savedTours.map((t) => <TourCard key={t.slug} t={t} />)}
                    </div>
                )
            )}

            {tab === "destinations" && (
                savedDests.length === 0 ? (
                    <EmptyState
                        icon={MapPin}
                        title="No saved destinations yet"
                        body="Tap the heart on any destination page to save it here."
                        cta={<Button asChild variant="gold" className="rounded-full"><Link to="/destinations">Browse destinations</Link></Button>}
                    />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {savedDests.map((d) => <DestinationCard key={d.slug} d={d} />)}
                    </div>
                )
            )}
        </AccountPage>
    );
}