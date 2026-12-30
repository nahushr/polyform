import { useMemo, useState, type ReactNode } from "react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import {
  PolyFormComponentCard,
  PolyFormNavigation,
  type NavigationSection,
} from "@simplishelf/polyform";
import polyformLogo from "../../../../assets/polyform-logo.png";
import { compileShowcaseComponent } from "./compileShowcaseCode";
import "../styles/PolyFormShowcaseShell.css";

export interface ShowcaseComponentItem {
  id: string;
  name: string;
  description: string;
  tags: readonly string[];
  code?: string;
  render: () => ReactNode;
}

export interface ShowcaseSection {
  id: string;
  group: string;
  label: string;
  description: string;
  icon: ReactNode;
  verified?: boolean;
  showCount?: boolean;
  items: readonly ShowcaseComponentItem[];
}

export interface PolyFormShowcaseShellProps {
  sections: readonly ShowcaseSection[];
  version?: string;
}

function ShowcaseCard({
  item,
  isIntro = false,
}: Readonly<{ item: ShowcaseComponentItem; isIntro?: boolean }>): JSX.Element {
  return (
    <PolyFormComponentCard
      id={item.id}
      title={item.name}
      subtitle={item.description}
      code={item.code ?? ""}
      preview={item.render}
      compiler={compileShowcaseComponent}
      showModeTabs={!isIntro && Boolean(item.code)}
      showDeviceTabs={!isIntro}
    />
  );
}

export function PolyFormShowcaseShell({
  sections,
  version = "v0.1.9",
}: Readonly<PolyFormShowcaseShellProps>): JSX.Element {
  const [activeSectionId, setActiveSectionId] = useState<string>(sections[0]?.id ?? "");

  const totalComponents = useMemo(
    () => sections.reduce(
      (sum, sec) => sum + (sec.id === "introduction" ? 0 : sec.items.length),
      0,
    ),
    [sections],
  );

  const navSections = useMemo<NavigationSection[]>(() => {
    const map = new Map<string, ShowcaseSection[]>();
    for (const sec of sections) {
      const list = map.get(sec.group) ?? [];
      list.push(sec);
      map.set(sec.group, list);
    }
    return Array.from(map.entries()).map(([groupLabel, groupItems]) => ({
      id: groupLabel.toLowerCase().replace(/\s+/g, "-"),
      label: groupLabel,
      entries: groupItems.map((sec) => ({
        id: sec.id,
        label: sec.label,
        count: sec.showCount === false ? undefined : sec.items.length,
        customIcon: sec.verified ? (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
            <CheckRoundedIcon sx={{ fontSize: 14, color: "#16a34a" }} />
            {sec.icon}
          </span>
        ) : (
          sec.icon
        ),
      })),
    }));
  }, [sections]);

  const activeSection = sections.find((sec) => sec.id === activeSectionId) ?? sections[0];
  const visibleItems = activeSection
    ? activeSection.items.map((item) => ({ ...item, sectionLabel: activeSection.label }))
    : [];
  const isIntro = activeSection?.id === "introduction";

  return (
    <PolyFormNavigation
      brand={{ name: "", logoUrl: polyformLogo }}
      sections={navSections}
      activeEntryId={activeSection?.id}
      sidebarMaxHeight="calc(100vh - 60px)"
      labels={{
        navigation: "PolyForm sections",
        collapse: "Collapse section navigation",
        expand: "Expand section navigation",
        brandMarkAlt: "PolyForm",
      }}
      theme={{
        accentColor: "#087d70",
        accentSoftColor: "#eef8f3",
        textColor: "#173e2c",
        mutedColor: "#5c7268",
        borderColor: "#dce9df",
        surfaceColor: "#ffffff",
      }}
      topBar={{
        actions: [
          {
            id: "github",
            label: "View PolyForm on GitHub",
            customIcon: <GitHubIcon sx={{ fontSize: 19 }} />,
          },
        ],
        onBrandClick: () => {
          setActiveSectionId(sections[0]?.id ?? "");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onAction: (id) => {
          if (id === "github") {
            window.open("https://github.com/nahushr/polyform", "_blank", "noreferrer,noopener");
          }
        },
      }}
      onNavigate={(entry) => {
        setActiveSectionId(entry.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <div className="pf-main">
        <div
          className="pf-section-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 className="pf-section-title">{activeSection?.label}</h1>
            <p className="pf-section-desc">{activeSection?.description}</p>
          </div>
          {isIntro && (
            <div className="pf-topbar-stats">
              <span className="pf-brand-version">{version}</span>
              <span className="pf-stat-pill">{totalComponents} Components</span>
              <span className="pf-stat-pill">{sections.length} Sections</span>
            </div>
          )}
        </div>

        {visibleItems.map((item) => (
          <ShowcaseCard key={item.id} item={item} isIntro={isIntro} />
        ))}
      </div>
    </PolyFormNavigation>
  );
}
