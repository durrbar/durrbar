import type { ITourItem } from 'src/types/tour';

import { _tours } from 'src/_mock';

// ----------------------------------------------------------------------

export async function getTours() {
    return _tours;
}

// ----------------------------------------------------------------------

export async function getTour(id: string) {
    return _tours.find((tour) => tour.id === id) as ITourItem;
}

// ----------------------------------------------------------------------

export async function getSimilarTours() {
    return _tours.slice(-4);
}
