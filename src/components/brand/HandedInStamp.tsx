/** Show only after the server confirms the submission. */
export default function HandedInStamp({ text = 'Handed in' }: { text?: string }) {
  return (
    <div role="status">
      <span className="stamp desk-title">{text}</span>
    </div>
  );
}
