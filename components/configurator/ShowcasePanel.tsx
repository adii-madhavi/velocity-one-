const showcaseDetails = [
  ['Powertrain', 'Dual-motor AWD'],
  ['Peak power', '503 HP'],
  ['0–100 km/h', '3.6 seconds'],
  ['Estimated range', '520 km'],
] as const;

export function ShowcasePanel() {
  return (
    <aside className="showcase-panel">
      <p className="showcase-kicker">Launch specification / 01</p>
      <h3>One form.<br /><em>Fully resolved.</em></h3>
      <p className="showcase-description">
        Presented as a single design study. Rotate the vehicle to explore its stance, surfaces, and proportions.
      </p>
      <dl>
        {showcaseDetails.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <div className="showcase-gesture"><span>↔</span><p><strong>Drag to rotate</strong>Touch or pointer</p></div>
      <a className="save-button" href="#top">Register interest <span>↗</span></a>
    </aside>
  );
}
