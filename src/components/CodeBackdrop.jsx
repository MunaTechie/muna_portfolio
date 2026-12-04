const snippets = [
  { className: "code-line code-line--one", text: "const secure = true;" },
  { className: "code-line code-line--two", text: "while (curious) { learn(); }" },
  { className: "code-line code-line--three", text: "import ideas from 'everywhere';" },
];

export default function CodeBackdrop() {
  return (
    <div className="code-backdrop" aria-hidden="true">
      <div className="backdrop-grid" />
      {snippets.map((snippet) => (
        <span className={snippet.className} key={snippet.className}>
          {snippet.text}
        </span>
      ))}
      <div className="backdrop-glow" />
    </div>
  );
}
