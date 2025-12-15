"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { disableDraftMode } from "@/app/actions";
import {useDraftModeEnvironment} from "next-sanity/hooks";

export function DisableDraftMode() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const environment = useDraftModeEnvironment();
  
// Only show the disable draft mode button when outside of Presentation Tool
  if (environment !== "live" && environment !== "unknown") {
    return null;
  }

  const disable = () =>
    startTransition(async () => {
      await disableDraftMode();
      router.refresh();
    });

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {pending ? (
        "Disabling draft mode..."
      ) : (
        <button className="bg-white/90 backdrop-blur-sm p-2 text-black text-sm rounded" type="button" onClick={disable}>
          Disable draft mode
        </button>
      )}
    </div>
  );
}