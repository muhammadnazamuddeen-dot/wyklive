export default function Tools({ workbook }) {
  return (
    <section className="journal section standalone">
      <div className="wrap">
        <p className="eyebrow"><span className="dash" />Wyklive tools</p>
        <h1>{workbook ? 'CipherLab' : 'Free tools'}</h1>
        {workbook ? (
          <iframe className="cipher-workbook" title="CipherLab interactive workbook"
            allow="clipboard-write" src="/assets/cipherlab.html" />
        ) : (
          <>
            <h2>CipherLab</h2>
            <p>Encrypt a name, decode a message and follow each step across ten classical ciphers.</p>
            <a className="button dark" href="/tools/cipherlab">Open CipherLab →</a>
          </>
        )}
      </div>
    </section>
  );
}
