import { PolyFormComponentCard, PolyFormText } from "@simplishelf/polyform";
import styles from "../styles/PolyFormComponentCardDemo.module.scss";

const previewCode = `export default function IntakeSummary() {
  return (
    <div>
      <strong>Northstar Retail Group</strong>
      <p>New project intake · 18 fields</p>
    </div>
  );
}`;

export function PolyFormComponentCardDemo(): JSX.Element {
  return (
    <PolyFormComponentCard
      title="Project intake preview"
      subtitle="Editable React source with responsive preview controls."
      code={previewCode}
      preview={(
        <div className={styles.preview}>
          <div className={styles.previewCopy}>
            <PolyFormText variant="subheader">Northstar Retail Group</PolyFormText>
            <PolyFormText variant="secondary">New project intake · 18 fields</PolyFormText>
          </div>
          <div className={styles.previewMeta}>
            <PolyFormText variant="fieldLabel">Owner</PolyFormText>
            <PolyFormText variant="body">Avery Morgan</PolyFormText>
          </div>
        </div>
      )}
    />
  );
}
