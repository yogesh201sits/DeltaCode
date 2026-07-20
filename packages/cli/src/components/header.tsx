export function Header() {
  return (
    <box flexDirection="column" alignItems="center" marginBottom={1}>
      <box
        flexDirection="row"
        justifyContent="center"
        gap={1}
        alignItems="center"
      >
        <ascii-font font="block" text="Delta" color="gray" />
        <ascii-font font="block" text="Code"  />
      </box>
    </box>
  );
}