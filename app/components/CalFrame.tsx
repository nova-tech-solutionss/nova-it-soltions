/* First make sure that you have installed the package */

/* If you are using yarn */
// yarn add @calcom/embed-react

/* If you are using npm */
// npm install @calcom/embed-react
  
import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export default function CalButton() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace":"30min"});
      cal("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
    })();
  }, [])
  return <button data-cal-namespace="30min"
    data-cal-link="eduardo-mw8tjf/30min"
    className="inline-flex min-h-12 items-center justify-center border border-slate-500 bg-white/70 px-5 text-base font-semibold text-slate-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-800"
    data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
  >Request a Strategy Call</button>;
};

