export interface StrapiArticle {
  id: number;
  attributes: {
    title: string;
     description?: string;
    slug?: string;
  };
}

const API_URL = "http://192.168.50.192:1337/api"; 

export async function getArticles(): Promise<StrapiArticle[]> {
  const res = await fetch(`${API_URL}/articles?populate=*`);

  if (!res.ok) {
    throw new Error(`Failed to fetch articles: ${res.status}`);
  }

  const json = await res.json();
  return json.data as StrapiArticle[];
}

export async function getArticleBySlug(slug: string): Promise<StrapiArticle | null> {
  const res = await fetch(
    `${API_URL}/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch article: ${res.status}`);
  }

  const json = await res.json();

  if (!json.data || json.data.length === 0) return null;

  return json.data[0] as StrapiArticle;
}
