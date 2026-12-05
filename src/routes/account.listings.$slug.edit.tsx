// src/routes/account.listings.$slug.edit.tsx
import { createFileRoute, useNavigate, notFound } from "@tanstack/react-router";
import { ListingForm } from "@/components/listing/ListingForm";
import { listingStore, listingToDraft } from "@/lib/listing-store";
import { ListingDraft } from "@/lib/listing-draft";

export const Route = createFileRoute("/account/listings/$slug/edit")({
    loader: ({ params }) => {
        const listing = listingStore.getBySlug(params.slug);
        if (!listing) throw notFound();
        return listing;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [
                { title: `Edit ${loaderData.hotel.name} | Chilimo` },
                { name: "robots", content: "noindex" },
            ]
            : [{ title: "Listing not found" }],
    }),
    component: EditListing,
});

function EditListing() {
    const listing = Route.useLoaderData();
    const navigate = useNavigate();
    const initialData = listingToDraft(listing);

    const handleSubmit = (draft: ListingDraft) => {
        listingStore.update(listing.slug, {
            hotel: {
                ...listing.hotel,
                name: draft.name,
                tagline: draft.summary,
                starRating: draft.starRating ?? 3,
                checkIn: draft.checkIn,
                checkOut: draft.checkOut,
                amenities: draft.amenities,
            },
            // If the listing is Live and protected fields changed, move to In review (DOC-009 §11.8)
            status: listing.status === "Live" ? "In review" : listing.status,
        });
        navigate({ to: "/account/listings/$slug", params: { slug: listing.slug } });
    };

    return <ListingForm initialData={initialData} isEditMode={true} onSubmit={handleSubmit} />;
}