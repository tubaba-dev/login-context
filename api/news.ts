

const NEWS_API_KEY = "d8182fe929cf4db5ab9cd170e30d2ada";

export type Article = {
    title: string;
    description: string | null;
    url: string;
    source: { name: string };
    publishedAt: string;
    urlToImage?: string | null;
};

export type NewsApiResponse = {
    status: string;
    totalResults?: number;
    articles?: Article[];
    code?: string;
    message?: string;
};

export type FetchNewsResult = {
    articles: Article[];
    totalResults: number;
};

export const fetchNews = async (query:string, page:number, pageSize:number ): Promise<FetchNewsResult> => {

    const trimmed = query.trim()

    const url =
        "https://newsapi.org/v2/everything?" +
        `q=${encodeURIComponent(trimmed)}` +
        "&language=en" +
        `&page=${page}` +
        `&pageSize=${pageSize}` +
        `&apiKey=${NEWS_API_KEY}`;

    const res = await fetch(url)


    const json = (await res.json()) as NewsApiResponse;

    if (json.status !== "ok") {
        throw new Error(json.message || "Unexpected response from News API.");
    }

    return {
        articles: json.articles ?? [],
        totalResults: json.totalResults ?? 0,
    };
}