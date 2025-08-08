import axios from 'axios';
import { getFormattedDate } from '../utils/formatDate';

const BASE_URL = 'https://api.github.com';
const TRENDING_REPOS_URL = `${BASE_URL}/search/repositories`;
const REPO_DAYS_RANGE = 10;

export const fetchTrendingRepos = async (page = 1) => {
  const date = getFormattedDate(REPO_DAYS_RANGE);
  const url = `${TRENDING_REPOS_URL}?q=created:>${date}&sort=stars&order=desc&page=${page}`;
  try {
    const response = await axios.get(url);
    return {
      items: response.data.items,
      totalCountOfRepos: response.data.total_count,
    };
  } catch (error) {
    throw new Error('Failed to fetch trending repositories.');
  }
};
