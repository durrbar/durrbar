import axios, { endpoints } from 'src/utils/axios-old';

export async function getLandingIndex() {
    const URL = endpoints.landing.root;
  
    const res = await axios.get(URL)
  
    return res.data
  }
  