import { ScrollView, Text } from "react-native";
import { useEffect, useState } from "react";
import { getArticleBySlug, StrapiArticle } from "../../api/articles";

type Props = { params: { slug: string } };

export default function ArticleScreen({ params }: Props) {
  const { slug } = params;
  const [article, setArticle] = useState<StrapiArticle | null>(null);

  useEffect(() => {
    if (slug) getArticleBySlug(slug).then(setArticle);
  }, [slug]);

  if (!article) return <Text style={{ padding: 20 }}>Laddar...</Text>;

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>
        {article.attributes.title}
      </Text>
      <Text style={{ marginTop: 15, fontSize: 16 }}>
        {article.attributes.description}
      </Text>
    </ScrollView>
  );
}
