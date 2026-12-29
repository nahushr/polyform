

export function IntroductionOverview(): JSX.Element {
  return (
    <div className="pf-intro-overview">
      <p className="pf-intro-lede">
        PolyForm is a reusable React and TypeScript library for forms and the
        controls around them. Describe a form with data, connect it to your
        state, and let the package render consistent controls across your app.
      </p>
      <div className="pf-intro-pillars">
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">What it is</span>
          <h3>A shared form toolkit</h3>
          <p>
            Use <code>PolyForm</code> for config-driven forms, or import controls
            such as text fields, selectors, uploads, date pickers, buttons, and
            editors on their own.
          </p>
        </article>
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">What it aims to solve</span>
          <h3>Repeated form work</h3>
          <p>
            Keep teams from rebuilding the same controls, validation wiring,
            responsive layouts, and view presentations in every project.
          </p>
        </article>
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">How it helps</span>
          <h3>One consistent building block</h3>
          <p>
            Move common form behavior into reusable components while each app
            keeps ownership of its data, API calls, validation rules, and submit
            handling.
          </p>
        </article>
      </div>
    </div>
  );
}
