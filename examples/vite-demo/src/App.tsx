import "@simplishelf/polyform/style.css";
import { PolyFormShowcaseShell } from "./components/PolyFormShowcaseShell";
import { buildPolyFormSections } from "./sections";

const App = (): JSX.Element => {
  return (
    <PolyFormShowcaseShell
      sections={buildPolyFormSections()}
      version="latest"
    />
  );
};

export default App;
