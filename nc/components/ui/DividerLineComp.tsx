export default function DividerLineComp({ text }: Readonly<{ text?: string }>) {
  return (
    <div className="flex items-center my-2">
      <hr className="grow border-secondary" />
      {text && <span className="px-2 text-sm">{text}</span>}
      <hr className="grow border-secondary" />
    </div>
  );
}
