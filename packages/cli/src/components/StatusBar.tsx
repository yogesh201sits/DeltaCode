import { TextAttributes } from "@opentui/core";

export function StatusBar() {
  const model = "GPT-5.5";
  return (
    <box flexDirection="row" gap={1}>
      <text fg="cyan">Build</text>
      <text attributes={TextAttributes.DIM} fg="gray">
        ›
      </text>
      <text>{model}</text>
    </box>
  );
}