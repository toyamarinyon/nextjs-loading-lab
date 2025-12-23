import { DetailView } from "~/components/detail-view";
import { OverlayReset } from "~/components/overlay";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const textRaw = resolvedSearchParams?.text;
  const text = Array.isArray(textRaw) ? textRaw[0] : textRaw;
  return (
    <>
      <OverlayReset />
      <DetailView mode="overlay" inputText={text} />
    </>
  );
}
