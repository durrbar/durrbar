import type { ITourProps } from 'src/types/zone/tour';

import { _tours } from 'src/_mock/zone';

// ----------------------------------------------------------------------

export async function getTours() {
    return _tours;
}

// ----------------------------------------------------------------------

export async function getTour(id: string) {
    return _tours.find((tour) => tour.id === id) as ITourProps;
}

// ----------------------------------------------------------------------

export async function getSimilarTours() {
    return _tours.slice(-3);
}
