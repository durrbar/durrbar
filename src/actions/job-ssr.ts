import type { IJobProps } from 'src/types/zone/job';

import { _jobs } from 'src/_mock/zone';

// ----------------------------------------------------------------------

export async function getJobs() {
    return _jobs;
}

// ----------------------------------------------------------------------

export async function getJob(id: string) {
    return _jobs.find((job) => job.id === id) as IJobProps;
}

// ----------------------------------------------------------------------

export async function getSimilarJobs() {
    return _jobs.slice(-3);
}
