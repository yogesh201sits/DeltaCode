import { StatusBar } from "./StatusBar";
import { EmptyBorder } from "./border";
import type { KeyBinding } from "@opentui/core";

interface Props {
  onSubmit: (value: string) => void;
  disabled?: boolean;
}


export const TEXTAREA_KEY_BINDINGS: KeyBinding[] = [
  { name: "return", action: "submit" },
  { name: "enter", action: "submit" },
  { name: "return", shift: true, action: "newline" },
  { name: "enter", shift: true, action: "newline" },
];


export function InputBar({
  onSubmit,
  disabled = false,
}: Props) {
  return (
    <box width="100%" alignItems="center">
      <box
        border={["left"]}
        customBorderChars={{
          ...EmptyBorder,
          vertical: "┃",
          bottomLeft: "╹",
        }}
        borderColor={"cyan"}
        width="100%"
      >
        <box
          position="relative"
          justifyContent="center"
          paddingX={2}
          paddingY={1}
          backgroundColor="#1A1A24"
          width="100%"
          gap={1}
        >
          <textarea
            focused={!disabled}
            keyBindings={TEXTAREA_KEY_BINDINGS}
            placeholder="Ask anything... Fix a bug in the database"
          />

          <StatusBar />
        </box>
      </box>
    </box>
  );
}