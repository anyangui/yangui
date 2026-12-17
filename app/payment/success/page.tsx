import { Suspense } from "react";
import Confirm from "./Confirm";

export default function SuccessPage() {
  return (
    <main className="page-plain">
      <div className="narrow" style={{ textAlign: "center", paddingTop: 60 }}>
        <Suspense fallback={<p>결제를 확인하고 있어요…</p>}>
          <Confirm />
        </Suspense>
      </div>
    </main>
  );
}
