type Listing = {
    name: string;
    href: string;
} & ({ icon: string; badge?: never } | { badge: string; icon?: never });

export const directoryListings: Listing[] = [];
