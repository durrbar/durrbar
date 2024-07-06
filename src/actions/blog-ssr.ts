'use server'

import axios from 'src/utils/axios-new'
import { endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

export async function getPosts(URL: string) {

  const res = await axios.get(URL);

  return res.data;
}

// ----------------------------------------------------------------------

export async function getPost(URL: string) {

  const res = await axios.get(URL);

  return res.data;
}

// ----------------------------------------------------------------------

export async function getLatestPosts(title?: string) {
  const URL = title ? `${endpoints.post.latest}?title=${title}` : `${endpoints.post.latest}`;

  const res = await axios.get(URL);

  return res.data;
}

// ----------------------------------------------------------------------

export async function getFeaturedPosts() {
  const URL = endpoints.post.featureds;

  const res = await axios.get(URL)

  return res.data
}