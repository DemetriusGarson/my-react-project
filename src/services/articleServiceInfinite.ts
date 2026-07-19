import axios from "axios";
import type { Article } from "../types/article";

interface ArticlesHttpResponse {
    hits: Article[];
    nbPages: number;
    page: number;

}

export const fetchArticlesInfinite = async (topic: string, page: number): Promise<ArticlesHttpResponse> => {
    const response = await axios.get<ArticlesHttpResponse>(
        'https://hn.algolia.com/api/v1/search',
        {
            params: {
                query: topic,
                page,
                hitsPerPage: 10,
            },
        })
    console.log(response.data);
    return response.data;
};