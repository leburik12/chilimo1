// src/components/listing/LocationPicker.client.tsx
// This file is client-only. TanStack Start's import protection
// will deny it from the server bundle if imported directly.
// It is imported lazily inside <ClientOnly> in the parent.

import { LocationPicker as BaseLocationPicker } from "./LocationPicker";

export function LocationPickerClient(props: React.ComponentProps<typeof BaseLocationPicker>) {
    return <BaseLocationPicker {...props} />;
}