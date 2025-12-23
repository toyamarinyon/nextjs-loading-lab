import { DetailView } from "~/components/detail-view";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const textRaw = resolvedSearchParams?.text;
  const text = Array.isArray(textRaw) ? textRaw[0] : textRaw;
  return <DetailView mode="streaming" inputText={text} />;
}
