import type { ReactNode } from "react";
import { EmptyBorder } from "../border";
import { useTheme } from "../../providers/theme";
import type { ClientMessagePart,ClientToolCallPart } from "../../hooks/use-chat";
import { Mode } from "@deltacode/database/enums";
import { TextAttributes } from "@opentui/core";

type Props = {
  parts: ClientMessagePart[];
  model: string;
  mode: Mode;
  duration?: string;
  streaming?: boolean;
  interrupted?: boolean;
};

function formatToolName(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());
};

function formatToolArgs(tc: ClientToolCallPart): string {
  return Object.values(tc.args).map(String).join(" ");
};

type PartGroup = {
  type: ClientMessagePart["type"];
  parts: ClientMessagePart[];
  key: string;
};

type ParsedMarkdown = ReactNode;

// type ParsedMarkdown = ReactNode;


export function parseMarkdown(text: string): ParsedMarkdown {
  if (!text) {
    return <text />;
  }

  const lines = text.split(/\r?\n/);

  return (
    <box flexDirection="column" width="100%">
      {lines.map((line, lineIndex) => {
        if (line.trim() === "") {
          return <box key={`empty-${lineIndex}`} height={1} />;
        }

        if (line.startsWith("# ")) {
          return (
            <box key={`heading-${lineIndex}`} flexDirection="row">
              <text attributes={TextAttributes.BOLD}>
                {line.slice(2)}
              </text>
            </box>
          );
        }

        const parts: ReactNode[] = [];
        let remaining = line;
        let partIndex = 0;

        while (remaining.length > 0) {
          const bold = remaining.match(/\*\*(.+?)\*\*/);
          const italic =
            remaining.match(/\*(.+?)\*/) ??
            remaining.match(/_(.+?)_/);
          const code = remaining.match(/`([^`]+)`/);

          const matches = [
            code && { ...code, type: "code" as const },
            bold && { ...bold, type: "bold" as const },
            italic && { ...italic, type: "italic" as const },
          ].filter(Boolean);

          if (matches.length === 0) {
            parts.push(
              <text key={`plain-${lineIndex}-${partIndex++}`}>
                {remaining}
              </text>
            );
            break;
          }

          matches.sort(
            (a, b) => (a!.index ?? 0) - (b!.index ?? 0)
          );

          const match = matches[0]!;
          const index = match.index ?? 0;

          if (index > 0) {
            parts.push(
              <text key={`plain-${lineIndex}-${partIndex++}`}>
                {remaining.slice(0, index)}
              </text>
            );
          }

          if (match.type === "bold") {
            parts.push(
              <text
                key={`bold-${lineIndex}-${partIndex++}`}
                attributes={TextAttributes.BOLD}
              >
                {(match as RegExpMatchArray)[1]}
              </text>
            );
          } else if (match.type === "italic") {
            parts.push(
              <text
                key={`italic-${lineIndex}-${partIndex++}`}
                attributes={TextAttributes.DIM}
              >
                {(match as RegExpMatchArray)[1]}
              </text>
            );
          } else {
            parts.push(
              <text
                key={`code-${lineIndex}-${partIndex++}`}
                fg="gray"
              >
                {(match as RegExpMatchArray)[1]}
              </text>
            );
          }

          remaining = remaining.slice(index + match[0].length);
        }

        return (
          <box
            key={`line-${lineIndex}`}
            flexDirection="row"
            flexWrap="wrap"
          >
            {parts}
          </box>
        );
      })}
    </box>
  );
}

function groupConsecutiveParts(parts: ClientMessagePart[]): PartGroup[] {
  const groups: PartGroup[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]!;
    const lastGroup = groups[groups.length - 1];

     if (lastGroup && lastGroup.type === part.type) {
      lastGroup.parts.push(part);
     } else {
      const key = 
        part.type === "tool-call" ? `group-tc-${part.id}` : `group-${part.type}-${i}`;
      groups.push({ type: part.type, parts: [part], key });
     }
  }

  return groups;
};


export function BotMessage({ 
  parts,
  model,
  mode,
  duration,
  streaming = false,
  interrupted = false,
}: Props) {
  const { colors } = useTheme();

  return (
    <box width="100%" alignItems="center">
      {groupConsecutiveParts(parts).map((group) => (
        <box key={group.key} paddingY={1} width="100%">
          {group.parts.map((part, j) => {
            if (part.type === "reasoning") {
              return (
                <box
                  key={`reasoning-${j}`}
                  border={["left"]}
                  borderColor={colors.thinkingBorder}
                  customBorderChars={{
                    ...EmptyBorder,
                    vertical: "│",
                  }}
                  width="100%"
                  paddingX={2}
                >
                  <text attributes={TextAttributes.DIM}>
                    <em fg={colors.thinking}>Thinking:</em> {part.text}
                  </text>
                </box>
              );
            }

            if (part.type === "tool-call") {
              return (
                <box
                  key={part.id}
                  border={["left"]}
                  borderColor={colors.thinkingBorder}
                  customBorderChars={{
                    ...EmptyBorder,
                    vertical: "│",
                  }}
                  width="100%"
                  paddingX={2}
                >
                  <text attributes={TextAttributes.DIM}>
                    <em fg={colors.info}>{formatToolName(part.name)}:</em> {formatToolArgs(part)}
                    {part.status === "calling" ? " …" : ""}
                  </text>
                </box>
              );
            }

            if (part.type === "text") {
              if (streaming) {
                return (
                  <box key={`text-${j}`} paddingX={3} width="100%">
                    <text>{part.text}</text>
                  </box>
                );
              }

              return (
                <box key={`text-${j}`} paddingX={3} width="100%">
                  {parseMarkdown(part.text)}
                </box>
              );
            }
            
            return null;
          })}
        </box>
      ))}

      <box paddingX={3} paddingBottom={1} gap={1} width="100%">
        <box flexDirection="row" gap={2}>
          
          <text
            attributes={interrupted ? TextAttributes.DIM : 0}
            fg={interrupted ? undefined : mode === Mode.PLAN ? colors.planMode : colors.primary}
          >
            ◉
          </text>
          
          <box flexDirection="row" gap={1}>
            
            <text attributes={interrupted ? TextAttributes.DIM : 0}>
              {mode === Mode.PLAN ? "Plan" : "Build"}
            </text>

            <text attributes={TextAttributes.DIM} fg={colors.dimSeparator}>
              ›
            </text>
            <text attributes={TextAttributes.DIM}>{model}</text>
            {(duration || interrupted) && (
              <>
                <text attributes={TextAttributes.DIM} fg={colors.dimSeparator}>
                  ›
                </text>
                <text attributes={TextAttributes.DIM}>
                  {interrupted ? "interrupted" : duration}
                </text>
              </>
            )}
          </box>
        </box>
      </box>
    </box>
  );
};