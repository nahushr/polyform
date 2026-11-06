// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@simplishelf/opscards", () => ({
  AppBox: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  AppButton: ({ children, ...props }: any) => <button type="button" {...props}>{children}</button>,
  AppIconButton: ({ children, ...props }: any) => <button type="button" {...props}>{children}</button>,
  AppTypography: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  SecondaryFont: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  Subheader: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  BodyText: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  PolyFormContentCard: ({ children, ...props }: any) => <div data-test-id="mock-content-card" {...props}>{children}</div>,
  PolyFormCardGrid: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  PolyFormGridFrame: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

vi.mock("../../src/components/form-input/CodeEditorInput", () => ({
  default: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
    <textarea
      data-test-id="mock-code-editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

import WebsiteProjectEditor, {
  type WebsiteProject,
} from "../../src/components/form-input/WebsiteProjectEditor";

// Mock CodeEditorInput so react-codemirror doesn't need full browser layout in jsdom
vi.mock("../../src/components/form-input/CodeEditorInput", () => ({
  default: ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
    <textarea
      data-test-id="mock-code-editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

describe("WebsiteProjectEditor drag and drop", () => {
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    return () => {
      document.body.removeChild(container);
    };
  });

  const sampleProject: WebsiteProject = {
    folders: ["assets", "css"],
    files: [
      {
        path: "about.html",
        content: "<h1>About</h1>",
        contentEncoding: "UTF-8",
        contentType: "text/html",
      },
      {
        path: "index.html",
        content: `<!doctype html><html><head><link rel="stylesheet" href="css/style.css"></head><body><img src="assets/logo.png"></body></html>`,
        contentEncoding: "UTF-8",
        contentType: "text/html",
      },
      {
        path: "assets/logo.png",
        content: "base64-content",
        contentEncoding: "BASE64",
        contentType: "image/png",
      },
      {
        path: "assets/banner.jpg",
        content: "banner-content",
        contentEncoding: "BASE64",
        contentType: "image/jpeg",
      },
      {
        path: "css/style.css",
        content: `body { background: url("../assets/logo.png"); width: 100%; }`,
        contentEncoding: "UTF-8",
        contentType: "text/css",
      },
    ],
  };

  it("renders the file tree with files and folders", () => {
    const root = createRoot(container);
    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={() => {}}
        />,
      );
    });

    const tree = container.querySelector('[data-test-id="website-project-file-tree"]');
    expect(tree).not.toBeNull();
    expect(container.textContent).toContain("index.html");
    expect(container.textContent).toContain("assets");
    expect(container.textContent).toContain("css");
  });

  it("moves a file into another folder when dropped on that folder", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    // Expand css and assets folders
    const cssFolder = container.querySelector(
      '[data-test-id="website-project-tree-folder-css"]',
    ) as HTMLButtonElement;
    const assetsFolder = container.querySelector(
      '[data-test-id="website-project-tree-folder-assets"]',
    ) as HTMLButtonElement;
    act(() => {
      cssFolder?.click();
      assetsFolder?.click();
    });

    const cssFileButton = container.querySelector(
      '[data-test-id="website-project-tree-file-css-style.css"]',
    );
    expect(cssFileButton).not.toBeNull();

    // Start drag on css/style.css
    const dataStore: Record<string, string> = {};
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: (format: string, data: string) => {
        dataStore[format] = data;
      },
      getData: (format: string) => dataStore[format] ?? "",
    };

    act(() => {
      // Simulate native dragstart event with dataTransfer
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      cssFileButton?.dispatchEvent(dragStartEvt);
    });

    // Find the assets folder row
    const assetsFolderNode = container.querySelector(
      '[data-test-id="website-project-tree-folder-assets"]',
    )?.parentElement;
    expect(assetsFolderNode).not.toBeNull();

    // Drag over assets folder
    act(() => {
      const dragOverEvt = new Event("dragover", { bubbles: true, cancelable: true });
      Object.defineProperty(dragOverEvt, "dataTransfer", { value: dataTransfer });
      assetsFolderNode?.dispatchEvent(dragOverEvt);
    });

    // Drop on assets folder
    act(() => {
      const dropEvt = new Event("drop", { bubbles: true, cancelable: true });
      Object.defineProperty(dropEvt, "dataTransfer", { value: dataTransfer });
      assetsFolderNode?.dispatchEvent(dropEvt);
    });

    expect(updatedProject).not.toBeNull();
    const paths = (updatedProject as unknown as WebsiteProject).files.map((f) => f.path);
    expect(paths).toContain("assets/style.css");
    expect(paths).not.toContain("css/style.css");
  });

  it("moves a file into another file's folder when dropped on that file", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    const cssFolder = container.querySelector(
      '[data-test-id="website-project-tree-folder-css"]',
    ) as HTMLButtonElement;
    act(() => {
      cssFolder?.click();
    });

    const cssFileButton = container.querySelector(
      '[data-test-id="website-project-tree-file-css-style.css"]',
    );
    expect(cssFileButton).not.toBeNull();

    const dataStore: Record<string, string> = {};
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: (format: string, data: string) => {
        dataStore[format] = data;
      },
      getData: (format: string) => dataStore[format] ?? "",
    };

    // Drag css/style.css
    act(() => {
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      cssFileButton?.dispatchEvent(dragStartEvt);
    });

    // Drop onto index.html (which is at the root)
    const indexFileNode = container.querySelector(
      '[data-test-id="website-project-tree-file-index.html"]',
    )?.parentElement;
    expect(indexFileNode).not.toBeNull();

    act(() => {
      const dragOverEvt = new Event("dragover", { bubbles: true, cancelable: true });
      Object.defineProperty(dragOverEvt, "dataTransfer", { value: dataTransfer });
      indexFileNode?.dispatchEvent(dragOverEvt);
    });

    act(() => {
      const dropEvt = new Event("drop", { bubbles: true, cancelable: true });
      Object.defineProperty(dropEvt, "dataTransfer", { value: dataTransfer });
      indexFileNode?.dispatchEvent(dropEvt);
    });

    expect(updatedProject).not.toBeNull();
    const paths = (updatedProject as unknown as WebsiteProject).files.map((f) => f.path);
    // css/style.css moved to root (style.css)!
    expect(paths).toContain("style.css");
    expect(paths).not.toContain("css/style.css");
  });

  it("moves a file outside of its folder to the project root when dropped on the root drop zone", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    const assetsFolder = container.querySelector(
      '[data-test-id="website-project-tree-folder-assets"]',
    ) as HTMLButtonElement;
    act(() => {
      assetsFolder?.click();
    });

    const bannerButton = container.querySelector(
      '[data-test-id="website-project-tree-file-assets-banner.jpg"]',
    );
    expect(bannerButton).not.toBeNull();

    const dataStore: Record<string, string> = {};
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: (format: string, data: string) => {
        dataStore[format] = data;
      },
      getData: (format: string) => dataStore[format] ?? "",
    };

    // Start dragging assets/banner.jpg
    act(() => {
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      bannerButton?.dispatchEvent(dragStartEvt);
    });

    // Root drop zone should now be visible in DOM
    const rootDropZone = container.querySelector(
      '[data-test-id="website-project-root-drop-zone"]',
    );
    expect(rootDropZone).not.toBeNull();

    // Drop on the root drop zone
    act(() => {
      const dropEvt = new Event("drop", { bubbles: true, cancelable: true });
      Object.defineProperty(dropEvt, "dataTransfer", { value: dataTransfer });
      rootDropZone?.dispatchEvent(dropEvt);
    });

    expect(updatedProject).not.toBeNull();
    const paths = (updatedProject as unknown as WebsiteProject).files.map((f) => f.path);
    // assets/banner.jpg should now be at the project root: banner.jpg!
    expect(paths).toContain("banner.jpg");
    expect(paths).not.toContain("assets/banner.jpg");
  });

  it("disables pointer events on preview iframe while dragging", () => {
    const root = createRoot(container);
    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={() => {}}
        />,
      );
    });

    // Switch to preview tab
    const previewTab = container.querySelector(
      '[data-test-id="website-project-preview-tab"]',
    ) as HTMLButtonElement | null;
    expect(previewTab).not.toBeNull();
    act(() => {
      previewTab?.click();
    });

    const iframe = container.querySelector(
      '[data-test-id="website-project-preview"]',
    ) as HTMLIFrameElement | null;
    expect(iframe).not.toBeNull();
    expect(iframe?.style.pointerEvents).toBe("");

    // Start dragging about.html
    const aboutFileButton = container.querySelector(
      '[data-test-id="website-project-tree-file-about.html"]',
    );
    expect(aboutFileButton).not.toBeNull();
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: () => {},
      getData: () => "about.html",
    };

    act(() => {
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      aboutFileButton?.dispatchEvent(dragStartEvt);
    });

    // While dragging, pointer-events on iframe should be none
    expect(iframe?.style.pointerEvents).toBe("none");

    // After drag ends
    act(() => {
      const dragEndEvt = new Event("dragend", { bubbles: true, cancelable: true });
      aboutFileButton?.dispatchEvent(dragEndEvt);
    });

    expect(iframe?.style.pointerEvents).toBe("");
  });
  it("moves a file from root into a subfolder when dropped on a file in that subfolder", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    // Expand assets folder
    const assetsFolder = container.querySelector(
      '[data-test-id="website-project-tree-folder-assets"]',
    ) as HTMLButtonElement;
    act(() => {
      assetsFolder?.click();
    });

    const aboutButton = container.querySelector(
      '[data-test-id="website-project-tree-file-about.html"]',
    );
    expect(aboutButton).not.toBeNull();

    const dataStore: Record<string, string> = {};
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: (format: string, data: string) => {
        dataStore[format] = data;
      },
      getData: (format: string) => dataStore[format] ?? "",
    };

    act(() => {
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      aboutButton?.dispatchEvent(dragStartEvt);
    });

    // Drop onto assets/logo.png
    const logoFileNode = container.querySelector(
      '[data-test-id="website-project-tree-file-assets-logo.png"]',
    )?.parentElement;
    expect(logoFileNode).not.toBeNull();

    act(() => {
      const dropEvt = new Event("drop", { bubbles: true, cancelable: true });
      Object.defineProperty(dropEvt, "dataTransfer", { value: dataTransfer });
      logoFileNode?.dispatchEvent(dropEvt);
    });

    expect(updatedProject).not.toBeNull();
    const paths = (updatedProject as unknown as WebsiteProject).files.map((f) => f.path);
    expect(paths).toContain("assets/about.html");
    expect(paths).not.toContain("about.html");
  });

  it("prevents index.html from being moved out of project root", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={sampleProject}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    const indexButton = container.querySelector(
      '[data-test-id="website-project-tree-file-index.html"]',
    );
    expect(indexButton?.getAttribute("draggable")).toBe("false");
    expect(updatedProject).toBeNull();
  });

  it("handles URL encoded paths and CSS % characters safely without freezing or throwing", () => {
    let updatedProject: WebsiteProject | null = null;
    const root = createRoot(container);

    const projectWithSpecialChars: WebsiteProject = {
      folders: ["folder%20name"],
      files: [
        {
          path: "index.html",
          content: "<div style=\"width: 100%\">Test</div>",
          contentEncoding: "UTF-8",
          contentType: "text/html",
        },
        {
          path: "folder%20name/item.html",
          content: "<p>100% width</p>",
          contentEncoding: "UTF-8",
          contentType: "text/html",
        },
      ],
    };

    act(() => {
      root.render(
        <WebsiteProjectEditor
          value={projectWithSpecialChars}
          onChange={(next) => {
            updatedProject = next;
          }}
        />,
      );
    });

    const folderBtn = container.querySelector(
      '[data-test-id="website-project-tree-folder-folder%20name"]',
    ) as HTMLButtonElement;
    act(() => {
      folderBtn?.click();
    });

    const itemBtn = container.querySelector(
      '[data-test-id="website-project-tree-file-folder%20name-item.html"]',
    );
    expect(itemBtn).not.toBeNull();

    const dataStore: Record<string, string> = {};
    const dataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setData: (format: string, data: string) => {
        dataStore[format] = data;
      },
      getData: (format: string) => dataStore[format] ?? "",
    };

    act(() => {
      const dragStartEvt = new Event("dragstart", { bubbles: true, cancelable: true });
      Object.defineProperty(dragStartEvt, "dataTransfer", { value: dataTransfer });
      itemBtn?.dispatchEvent(dragStartEvt);
    });

    const rootDropZone = container.querySelector(
      '[data-test-id="website-project-root-drop-zone"]',
    );
    expect(rootDropZone).not.toBeNull();

    act(() => {
      const dropEvt = new Event("drop", { bubbles: true, cancelable: true });
      Object.defineProperty(dropEvt, "dataTransfer", { value: dataTransfer });
      rootDropZone?.dispatchEvent(dropEvt);
    });

    expect(updatedProject).not.toBeNull();
    const paths = (updatedProject as unknown as WebsiteProject).files.map((f) => f.path);
    expect(paths).toContain("item.html");
  });
});
