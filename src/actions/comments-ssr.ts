import axios, { endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

export async function getComments(type: string, id: string, queryString: string) {
    const URL = type
        ? `${endpoints.comment.root(type, id)}/comments?${queryString}`
        : '';
    const res = await axios.get(URL);

    return res.data;
}
