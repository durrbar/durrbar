import axios, { endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

export async function getComments(title: string, queryString: string) {
    const URL = title
        ? `${endpoints.post.details}/${title}/comments?${queryString}`
        : '';
    const res = await axios.get(URL);

    return res.data;
}
