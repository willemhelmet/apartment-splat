import { SPLATS } from "./config";
import { SplatScene } from "./SplatScene";

export function SplatGroup() {
  return (
    <>
      {SPLATS.map((splatConfig) => (
        <SplatScene key={splatConfig.id} config={splatConfig} />
      ))}
    </>
  );
}
