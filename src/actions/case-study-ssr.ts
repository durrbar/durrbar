import type { ICaseStudyProps } from 'src/types/zone/case-study';

import { _caseStudies } from 'src/_mock/zone';

// ----------------------------------------------------------------------

export async function getCaseStudyies() {
    return _caseStudies;
}

// ----------------------------------------------------------------------

export async function getCaseStudy(id: string) {
    return _caseStudies.find((caseStudy) => caseStudy.id === id) as ICaseStudyProps;
}

// ----------------------------------------------------------------------

export async function getSimilarCaseStudyies() {
    return _caseStudies.slice(0, 3);
}
