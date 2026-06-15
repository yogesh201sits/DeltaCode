import { StatusBar } from "./StatusBar";

interface Props {
  onSubmit: (value: string) => void;
  disabled?: boolean;
}

export function InputBar({
  onSubmit,
  disabled = false,
}: Props) {
  return (
    <box width="100%" alignItems="center">
      {/* Left border */}
      <box width={1} backgroundColor="#3A3A4A" />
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
        placeholder={ "Ask anything... Fix a bug in the database" }
        />
        <StatusBar/>
      </box>
    </box>
  );
}