import { DetailView } from "~/components/detail-view";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const textRaw = resolvedSearchParams?.text;
  const text = Array.isArray(textRaw) ? textRaw[0] : textRaw;
  const langRaw = resolvedSearchParams?.lang;
  const lang = Array.isArray(langRaw) ? langRaw[0] : langRaw;
  return <DetailView mode="streaming" inputText={text} wikiLang={lang} />;
}
