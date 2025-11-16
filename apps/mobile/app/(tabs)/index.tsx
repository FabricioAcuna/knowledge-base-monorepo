import { ScrollView, Text } from "react-native"; 
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { getArticles, StrapiArticle } from "../../api/articles";

export default function HomeScreen() {
  const [articles, setArticles] = useState<StrapiArticle[]>([]);

  useEffect(() => {
    getArticles().then(setArticles);
  }, []);

  return (
    <ScrollView style={{ padding: 20 }}>
      {articles.map((article) => (
        <Link
          key={article.id}
          href={{
            pathname: "/articles/[slug]",
             params: { slug: article.attributes.slug ?? "" },
          }}
          style={{
            padding: 15,
            borderWidth: 1,
            borderRadius: 10,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            {article.attributes.title}
          </Text>
        </Link>
      ))}
    </ScrollView>
  );
}
