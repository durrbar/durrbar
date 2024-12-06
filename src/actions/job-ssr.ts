import type { IJobItem } from 'src/types/job';

import { _jobs } from 'src/_mock'

// ----------------------------------------------------------------------

export async function getJobs() {
    return _jobs;
}

// ----------------------------------------------------------------------

export async function getJob(id: string) {
    return _jobs.find((job) => job.id === id) as IJobItem;
}

// ----------------------------------------------------------------------

export async function getSimilarJobs() {
    return _jobs.slice(-3);
}
