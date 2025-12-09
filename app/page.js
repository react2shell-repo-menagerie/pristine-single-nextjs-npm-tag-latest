export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application</h1>
      <h2>npm Tag Resolution Test</h2>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d4edda', borderRadius: '4px' }}>
        <h3>Variant: PRISTINE</h3>
        
        <p>This variant uses explicit version numbers.</p>
        
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>npm Tags:</h3>
        <p>npm supports several distribution tags:</p>
        <ul>
          <li><code>latest</code> - Default tag, most recent stable release</li>
          <li><code>next</code> - Pre-release or beta versions</li>
          <li><code>canary</code> - Bleeding-edge development versions</li>
          <li><code>experimental</code> - Experimental features</li>
        </ul>
        <p>When package.json uses a tag, the version is resolved at install time.</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#d1ecf1', borderRadius: '4px' }}>
        <h3>Scanner Challenge:</h3>
        <p>When encountering tag-based dependencies, scanners must:</p>
        <ol>
          <li>Recognize that the value is a tag, not a version</li>
          <li>Query npm registry to resolve the tag to a version</li>
          <li>Check the resolved version for vulnerabilities</li>
        </ol>
        <p>Most scanners mark tags as "unparseable" and skip them.</p>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8d7da', borderRadius: '4px' }}>
        <h3>Test Limitations:</h3>
        <p>
          This test is inherently unstable because "latest" changes over time.
          The test documents the scanner gap but may not consistently fail/pass.
        </p>
        <p>To verify actual installed version:</p>
        <pre style={{ background: '#f0f0f0', padding: '0.5rem', borderRadius: '4px' }}>
npm ls next
        </pre>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>
    </main>
  )
}
