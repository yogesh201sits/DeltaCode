import { TextAttributes } from "@opentui/core";

export function ExecutionPipeline({
  frame = 0,
}: {
  frame?: number;
}) {
  return (
    <>
      <box
        border
        width="100%"
        flexDirection="row"
        justifyContent="space-between"
        paddingX={2}
        paddingY={1}
      >
        {/* Left */}
        <box flexDirection="column" gap={1}>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#61AFEF" attributes={TextAttributes.BOLD}>
              ◆ TOOLS
            </text>
            <text fg="#ABB2BF">ReadFile › ListDir › Grep › Glob</text>
          </box>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#C678DD" attributes={TextAttributes.BOLD}>
              ◆ WEB
            </text>
            <text fg="#ABB2BF">Search › Docs › Scrape › Browser</text>
          </box>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#E5C07B" attributes={TextAttributes.BOLD}>
              ◆ EXECUTE
            </text>
            <text fg="#5C6370" attributes={TextAttributes.DIM}>
              Write › Edit › Bash
            </text>
          </box>
        </box>

        {/* Middle */}
        <box flexDirection="column" gap={1} paddingLeft={2}>
          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#E06C75" attributes={TextAttributes.BOLD}>
              ◆ GIT
            </text>
            <text fg="#ABB2BF">Diff › Commit › Branch › PR</text>
          </box>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#98C379" attributes={TextAttributes.BOLD}>
              ◆ CONTEXT
            </text>
            <box flexDirection="row" gap={0}>
              <text fg="#98C379">{"█".repeat(6)}</text>
              <text fg="#3B4048">{"░".repeat(14)}</text>
            </box>
            <text fg="#5C6370" attributes={TextAttributes.DIM}>
              21%
            </text>
          </box>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#56B6C2" attributes={TextAttributes.BOLD}>
              ◆ STATUS
            </text>
            <text fg="#98C379">●</text>
            <text fg="#ABB2BF">running</text>
          </box>
          <box border flexDirection="row" gap={1} alignItems="center">
            <text>tab</text>
            <text attributes={TextAttributes.DIM}>agents</text>
            <text fg="#3B4048">{"░".repeat(14)}</text>

          </box>
          {/* <ascii-font font="tiny" text="Code" color="gray" /> */}
        </box>

        {/* Right */}
        <box flexDirection="column" gap={1} alignItems="flex-end" paddingLeft={2}>
          <text fg="#E5C07B" attributes={TextAttributes.BOLD}>
            ◆ MODELS
          </text>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#ABB2BF">llama-3.3-70b-versatile</text>
            <text fg="#98C379">●</text>
          </box>

          <box flexDirection="row" gap={1} alignItems="center">
            <text fg="#ABB2BF">llama-3.1-8b-instant</text>
            <text fg="#98C379">●</text>
          </box>

          <box flexDirection="row" gap={2} alignItems="center">
            <box flexDirection="row" gap={1} alignItems="center">
              <text fg="#ABB2BF">openai/gpt-oss-120b</text>
              <text fg="#98C379">●</text>
            </box>
            <box flexDirection="row" gap={1} alignItems="center">
              <text fg="#5C6370" attributes={TextAttributes.DIM}>
                gpt-oss-20b
              </text>
              <text fg="#5C6370">○</text>
            </box>
          </box>
        </box>
      </box>
    </>
  );
}
