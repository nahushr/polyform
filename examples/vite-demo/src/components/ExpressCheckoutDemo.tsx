import { useState } from "react";
import { CreditCardPaymentForm, type CreditCardPaymentFormValue, ExpressCheckout, type ExpressCheckoutSavedPaymentMethod } from "@simplishelf/polyform";

export function ExpressCheckoutDemo(): JSX.Element {
  const [selectedId, setSelectedId] = useState<number | string | null>("visa-primary");
  const [card, setCard] = useState<CreditCardPaymentFormValue>({
    cardholderName: "Alex Vance",
    cardNumber: "",
    expiration: "",
    cvc: "",
    firstName: "Alex",
    lastName: "Vance",
    billingAddress: {
      streetAddress: "123 Market Street",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
  });
  const methods: ExpressCheckoutSavedPaymentMethod[] = [
    {
      id: "visa-primary",
      cardBrand: "VISA",
      brandLabel: "Visa",
      last4: "4242",
      cardholderName: "Alex Vance",
      expiryMonth: 8,
      expiryYear: 2028,
      isDefault: true,
      billingAddress: {
        name: "Alex Vance",
        line1: "123 Market Street",
        city: "San Francisco",
        region: "California",
        postalCode: "94105",
        country: "United States",
      },
    },
    {
      id: "mastercard-work",
      cardBrand: "MASTERCARD",
      brandLabel: "Mastercard",
      last4: "8106",
      cardholderName: "Alex Vance",
      expiryMonth: 11,
      expiryYear: 2027,
    },
  ];

  return (
    <ExpressCheckout
      heading="Choose a payment method"
      description="These labels and saved payment details are supplied by the application."
      savedPaymentMethodsLabel="Available methods"
      savedPaymentMethods={methods}
      selectedSavedPaymentMethodId={selectedId}
      savedPaymentMethodLabels={{
        groupAriaLabel: "Checkout payment methods",
        savedPaymentMethodsAriaLabel: "Saved cards",
        defaultBadge: "Preferred",
        expiresLabel: "Expires",
        billingAddressLabel: "Billing address",
      }}
      onPaymentMethodChange={(method) => setSelectedId(method ? method.id ?? method.savedPaymentMethodId ?? null : null)}
      newPaymentMethodLabel="Enter a different card"
      newPaymentMethodContent={(
        <CreditCardPaymentForm
          value={card}
          onChange={setCard}
          showBillingName
          showBillingAddress
        />
      )}
    />
  );
}
