import { useState } from "react";
import {
  ExpressCheckout,
  type ExpressCheckoutSavedPaymentMethod,
} from "@simplishelf/polyform";

const SAVED_METHODS: ExpressCheckoutSavedPaymentMethod[] = [
  {
    id: "visa-primary",
    nickname: "Personal Rewards",
    cardBrand: "VISA",
    brandLabel: "Visa",
    last4: "4242",
    cardholderName: "Alex Vance",
    expiryMonth: 8,
    expiryYear: 2028,
    isDefault: true,
    billingAddress: {
      name: "Alex Vance",
      company: "Northstar Outfitters",
      line1: "123 Market Street",
      line2: "Suite 400",
      city: "San Francisco",
      region: "California",
      postalCode: "94105",
      country: "United States",
    },
  },
  {
    id: "amex-corporate",
    nickname: "Corporate Travel",
    cardBrand: "AMEX",
    brandLabel: "American Express",
    last4: "1004",
    cardholderName: "Alex Vance",
    expiryMonth: 4,
    expiryYear: 2029,
    billingAddress: {
      name: "Alex Vance",
      company: "Northstar HQ",
      line1: "500 Congress Ave",
      city: "Austin",
      region: "Texas",
      postalCode: "78701",
      country: "United States",
    },
  },
  {
    id: "discover-cashback",
    nickname: "Everyday Cashback",
    cardBrand: "DISCOVER",
    brandLabel: "Discover",
    last4: "9424",
    cardholderName: "Alex Vance",
    expiryMonth: 12,
    expiryYear: 2027,
    billingAddress: {
      name: "Alex Vance",
      line1: "742 Evergreen Terrace",
      city: "Seattle",
      region: "Washington",
      postalCode: "98101",
      country: "United States",
    },
  },
  {
    id: "jcb-tokyo",
    nickname: "APAC Vendor Card",
    cardBrand: "JCB",
    brandLabel: "JCB",
    last4: "0005",
    cardholderName: "Kenji Sato",
    expiryMonth: 6,
    expiryYear: 2028,
    billingAddress: {
      name: "Kenji Sato",
      company: "Northstar Japan K.K.",
      line1: "1-2-3 Marunouchi, Chiyoda-ku",
      city: "Tokyo",
      region: "Tokyo",
      postalCode: "100-0005",
      country: "Japan",
    },
  },
  {
    id: "diners-dining",
    nickname: "Executive Dining",
    cardBrand: "DINERS",
    brandLabel: "Diners Club",
    last4: "3234",
    cardholderName: "Alex Vance",
    expiryMonth: 3,
    expiryYear: 2028,
    billingAddress: {
      name: "Alex Vance",
      line1: "200 Park Avenue",
      city: "New York",
      region: "New York",
      postalCode: "10166",
      country: "United States",
    },
  },
  {
    id: "unionpay-procurement",
    nickname: "Global Procurement",
    cardBrand: "UNIONPAY",
    brandLabel: "UnionPay",
    last4: "6201",
    cardholderName: "Mei Lin",
    expiryMonth: 9,
    expiryYear: 2029,
    billingAddress: {
      name: "Mei Lin",
      company: "Northstar Asia Ltd.",
      line1: "188 Century Avenue, Pudong",
      city: "Shanghai",
      region: "Shanghai",
      postalCode: "200120",
      country: "China",
    },
  },
  {
    id: "maestro-eu",
    nickname: "EU Debit",
    cardBrand: "MAESTRO",
    brandLabel: "Maestro",
    last4: "7319",
    cardholderName: "Clara Moreau",
    expiryMonth: 1,
    expiryYear: 2028,
    billingAddress: {
      name: "Clara Moreau",
      line1: "14 Rue de Rivoli",
      city: "Paris",
      region: "Île-de-France",
      postalCode: "75004",
      country: "France",
    },
  },
  {
    id: "rupay-india",
    nickname: "India Operations",
    cardBrand: "RUPAY",
    brandLabel: "RuPay",
    last4: "4821",
    cardholderName: "Rohan Patel",
    expiryMonth: 10,
    expiryYear: 2029,
    billingAddress: {
      name: "Rohan Patel",
      company: "Northstar India Pvt. Ltd.",
      line1: "42 MG Road, Indiranagar",
      city: "Bengaluru",
      region: "Karnataka",
      postalCode: "560038",
      country: "India",
    },
  },
];

export function ExpressCheckoutDemo(): JSX.Element {
  const [selectedId, setSelectedId] = useState<number | string | null>("visa-primary");

  return (
    <ExpressCheckout
      heading="Choose a payment method"
      description="Saved cards with brand logos, nicknames, expiry dates, and expandable billing addresses."
      savedPaymentMethods={SAVED_METHODS}
      selectedSavedPaymentMethodId={selectedId}
      savedPaymentMethodLabels={{
        groupAriaLabel: "Checkout payment methods",
        savedPaymentMethodsAriaLabel: "Saved cards",
        defaultBadge: "Preferred",
        expiresLabel: "Expires",
        billingAddressLabel: "Billing address",
      }}
      onPaymentMethodChange={(method) =>
        setSelectedId(method ? method.id ?? method.savedPaymentMethodId ?? null : null)
      }
    />
  );
}
