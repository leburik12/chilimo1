// src/routes/account.listings.tsx
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/account/listings")({
    component: ListingsLayout,
});

function ListingsLayout() {
    // This route is just a shell. The list (index) and the detail ($slug) 
    // will render inside this Outlet.
    return <Outlet />;
}