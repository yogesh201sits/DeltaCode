export function Header() {
  return (
    <box flexDirection="column" alignItems="center" marginBottom={1}>
      <box
        flexDirection="row"
        justifyContent="center"
        gap={1}
        alignItems="center"
      >
        <ascii-font font="tiny" text="Delta" color="gray" />
        <ascii-font font="tiny" text="Code"  />
      </box>
    </box>
  );
}