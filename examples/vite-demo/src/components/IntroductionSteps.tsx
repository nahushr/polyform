

export function IntroductionSteps(): JSX.Element {
  return (
    <ol className="pf-intro-steps">
      <li>
        <span className="pf-intro-step-number">1</span>
        <div><strong>Install PolyForm</strong><p>Add the package and its React peer dependencies to your project.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">2</span>
        <div><strong>Import the stylesheet</strong><p>Load <code>@simplishelf/polyform/style.css</code> once in your app entry.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">3</span>
        <div><strong>Describe and connect your form</strong><p>Pass cards and fields to <code>PolyForm</code>, then connect your form state.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">4</span>
        <div><strong>Use standalone controls when useful</strong><p>Import one component directly when you only need a specific control.</p></div>
      </li>
    </ol>
  );
}
