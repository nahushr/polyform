import { useState } from "react";
import { SearchInput } from "@simplishelf/polyform";

export function SearchDemo() {
  const [skuQuery, setSkuQuery] = useState("");
  const [productQuery, setProductQuery] = useState("Alpine Jacket");
  const [orderQuery, setOrderQuery] = useState("");
  const [lastSubmitted, setLastSubmitted] = useState("");
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Catalog / SKU search (clearable)
        </div>
        <SearchInput
          value={skuQuery}
          onChange={setSkuQuery}
          placeholder="Search products, SKUs, or brands..."
          onClear={() => setSkuQuery("")}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          With submit button (onSearch)
        </div>
        <SearchInput
          value={productQuery}
          onChange={setProductQuery}
          placeholder="Search customers or leads..."
          searchButtonLabel="Search"
          minCharacters={2}
          onSearch={() => setLastSubmitted(`Searched: "${productQuery}"`)}
          onClear={() => {
            setProductQuery("");
            setLastSubmitted("");
          }}
        />
        {lastSubmitted && (
          <div style={{ fontSize: 11.5, color: "#087d70", marginTop: 4, fontWeight: 600 }}>
            {lastSubmitted}
          </div>
        )}
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Enter to search (medium size)
        </div>
        <SearchInput
          size="medium"
          value={orderQuery}
          onChange={setOrderQuery}
          placeholder="Order ID or tracking number (press Enter)"
          onEnter={() => setLastSubmitted(`Enter lookup: "${orderQuery}"`)}
          onClear={() => setOrderQuery("")}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Loading state
        </div>
        <SearchInput
          value="Northstar"
          onChange={() => undefined}
          isLoading
          placeholder="Searching fulfillment centers..."
          onSearch={() => undefined}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Disabled state
        </div>
        <SearchInput
          value=""
          onChange={() => undefined}
          disabled
          placeholder="Search disabled while syncing..."
        />
      </div>
    </div>
  );
}
