import { DetailView } from "~/components/detail-view";
import { OverlayReset } from "~/components/overlay";

export default function Page() {
  return (
    <>
      <OverlayReset />
      <DetailView mode="overlay" />
    </>
  );
}
