export default function Tools({ workbook }) {
  if (workbook) {
    return (
      <section className="tool-page">
        <div className="tool-heading">
          <h1>CipherLab</h1>
          <a href="/assets/cipherlab.html" target="_blank" rel="noopener">Open full screen ↗</a>
        </div>
        <iframe className="cipher-workbook" title="CipherLab interactive workbook"
          allow="clipboard-write" src="/assets/cipherlab.html" />
      </section>
    );
  }
  return (
    <section className="journal section standalone">
      <div className="wrap">
        <p className="eyebrow"><span className="dash" />Wyklive tools</p>
        <h1>Free tools</h1>
        <h2>CipherLab</h2>
        <p>Encrypt a name, decode a message and follow each step across ten classical ciphers.</p>
        <a className="button dark" href="/tool">Open CipherLab →</a>
      </div>
    </section>
  );
}
