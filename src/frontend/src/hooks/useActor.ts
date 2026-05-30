import { HttpAgent } from "@dfinity/agent";
import { useEffect, useState } from "react";
import type { Backend } from "../backend";
import type { ExternalBlob } from "../backend";

type CreateActorFn = (
  canisterId: string,
  uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  downloadFile: (file: Uint8Array) => Promise<ExternalBlob>,
) => Backend;

interface UseActorResult {
  actor: Backend | null;
}

const CANISTER_ID =
  (import.meta as unknown as { env: Record<string, string> }).env
    ?.CANISTER_ID_BACKEND ?? "";

async function noopUpload(_file: ExternalBlob): Promise<Uint8Array> {
  return new Uint8Array();
}

async function noopDownload(_file: Uint8Array): Promise<ExternalBlob> {
  const { ExternalBlob: EB } = await import("../backend");
  return EB.fromBytes(new Uint8Array());
}

export function useActor(createActorFn: CreateActorFn): UseActorResult {
  const [actor, setActor] = useState<Backend | null>(null);

  useEffect(() => {
    if (!CANISTER_ID) return;

    const agent = HttpAgent.createSync({
      host:
        process.env.DFX_NETWORK === "local"
          ? "http://127.0.0.1:4943"
          : "https://icp-api.io",
    });

    if (process.env.DFX_NETWORK === "local") {
      agent.fetchRootKey().catch(console.error);
    }

    const instance = createActorFn(CANISTER_ID, noopUpload, noopDownload);
    setActor(instance);
  }, [createActorFn]);

  return { actor };
}
