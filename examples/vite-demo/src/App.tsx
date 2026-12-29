import "@simplishelf/polyform/style.css";
import { PolyFormShowcaseShell } from "./components/PolyFormShowcaseShell";
import { buildPolyFormSections } from "./sections";

const App = (): JSX.Element => {
  return <PolyFormShowcaseShell sections={buildPolyFormSections()} version="v0.1.9" />;
};

export default App;
