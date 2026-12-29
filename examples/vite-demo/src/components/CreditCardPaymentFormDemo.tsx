import { useState } from "react";
import { CreditCardPaymentForm, type CreditCardPaymentFormValue } from "@simplishelf/polyform";

export function CreditCardPaymentFormDemo() {
  const [card, setCard] = useState<CreditCardPaymentFormValue>({
    cardholderName: "Alex Vance",
    cardNumber: "4111 1111 1111 1111",
    expiration: "12/28",
    cvc: "123",
    firstName: "Alex",
    lastName: "Vance",
    billingAddress: {
      streetAddress: "123 Market Street",
      streetAddress2: "Suite 400",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
  });
  return (
    <CreditCardPaymentForm
      value={card}
      onChange={setCard}
    />
  );
}
