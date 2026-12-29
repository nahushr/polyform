// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import ExpressCheckout from "../../src/components/payments/ExpressCheckout";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
});

const mount = (element: JSX.Element): HTMLDivElement => {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  cleanup = () => {
    act(() => root.unmount());
    container.remove();
  };
  act(() => root.render(element));
  return container;
};

describe("ExpressCheckout", () => {
  it("renders only the labels and content supplied by the caller", () => {
    const container = mount(
      <ExpressCheckout
        savedPaymentMethods={[{ id: "visa-42", brandLabel: "Visa", last4: "4242" }]}
        renderSavedPaymentMethod={(method) => <span>{method.brandLabel} {method.last4}</span>}
      />,
    );

    expect(container.textContent).toContain("Visa 4242");
    expect(container.textContent).not.toContain("Express Checkout");
    expect(container.textContent).not.toContain("Saved cards");
    expect(container.textContent).not.toContain("Use a new card");
  });

  it("selects saved and caller-provided new payment methods", () => {
    const onPaymentMethodChange = vi.fn();
    const container = mount(
      <ExpressCheckout
        heading="Payment choice"
        savedPaymentMethods={[{ id: "visa-42", brandLabel: "Visa", last4: "4242" }]}
        newPaymentMethodLabel="Different card"
        newPaymentMethodContent={<div>Card details supplied by the host</div>}
        savedPaymentMethodLabels={{ groupAriaLabel: "Checkout methods" }}
        onPaymentMethodChange={onPaymentMethodChange}
      />,
    );

    expect(container.textContent).not.toContain("Card details supplied by the host");
    const savedMethod = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
      .find((button) => button.textContent?.includes("Visa"));
    act(() => savedMethod?.click());
    expect(onPaymentMethodChange).toHaveBeenLastCalledWith(expect.objectContaining({ id: "visa-42" }));

    const newMethod = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
      .find((button) => button.textContent?.includes("Different card"));
    act(() => newMethod?.click());
    expect(onPaymentMethodChange).toHaveBeenLastCalledWith(null);
    expect(container.textContent).toContain("Card details supplied by the host");
  });
});
