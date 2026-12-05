// src/routes/account.listings.$slug.tsx
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/account/listings/$slug")({
    component: ListingSlugLayout,
});

function ListingSlugLayout() {
    // This route is purely a shell. The detail page renders at
    // /account/listings/$slug (via .index.tsx), and the edit page
    // renders at /account/listings/$slug/edit (via .edit.tsx).
    return <Outlet />;
}