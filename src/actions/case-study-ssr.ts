import type { ICaseStudy } from 'src/types/case-study';

import { _caseStudies } from 'src/_mock';

// ----------------------------------------------------------------------

export async function getCaseStudyies() {
    return _caseStudies;
}

// ----------------------------------------------------------------------

export async function getCaseStudy(id: string) {
    return _caseStudies.find((caseStudy) => caseStudy.id === id) as ICaseStudy;
}

// ----------------------------------------------------------------------

export async function getSimilarCaseStudyies() {
    return _caseStudies.slice(0, 3);
}
