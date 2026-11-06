import {
  AppBox,
  AppDivider,
  AppGrid,
  AppPaper,
} from "../material-ui-component-wrappers";
import { parsePhoneNumberFromString } from "libphonenumber-js";

import { BodyText, FieldLabel, Subheader } from "../fonts";
import styles from "./AddressDetailsView.module.scss";

export interface AddressDetailsViewProps {
  streetAddress: string;
  streetAddress2?: string;
  streetAddress3?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  addressType: string;
  nameOnAddress?: string;
  emailOnAddress?: string;
  phoneOnAddress?: string;
  testIdPrefix?: string;
  sectionTitle?: string;
  sectionClassName?: string;
  sectionTitleClassName?: string;
  dividerClassName?: string;
  dividerSpacerClassName?: string;
  fieldClassName?: string;
  valueClassName?: string;
}

const getCountryFlag = (countryCode?: string): string => {
  if (!countryCode || countryCode.length !== 2) return "";
  return countryCode
    .toUpperCase()
    .split("")
    .map((character) =>
      String.fromCodePoint(127397 + (character.codePointAt(0) ?? 0)),
    )
    .join("");
};

const formatPhone = (value: string): { href: string; label: string } => {
  const parsed = parsePhoneNumberFromString(value, "US");
  if (parsed?.isValid()) {
    const flag = getCountryFlag(parsed.country);
    return {
      href: `tel:${parsed.number}`,
      label: [flag, parsed.formatInternational()].filter(Boolean).join(" "),
    };
  }

  const telValue = value.replace(/[^\d+]/g, "");
  return { href: `tel:${telValue}`, label: value };
};

const AddressDetailsView = ({
  streetAddress,
  streetAddress2,
  streetAddress3,
  city,
  state,
  postalCode,
  country,
  addressType,
  nameOnAddress,
  emailOnAddress,
  phoneOnAddress,
  testIdPrefix = "user-view-address",
  sectionTitle = "Address Details",
  sectionClassName = styles.card,
  sectionTitleClassName = styles.title,
  dividerClassName = styles.divider,
  dividerSpacerClassName = styles.dividerSpacer,
  fieldClassName = styles.field,
  valueClassName = styles.value,
}: AddressDetailsViewProps): JSX.Element => {
  const phone = phoneOnAddress?.trim() ? formatPhone(phoneOnAddress) : null;
  const values: Array<{
    key: string;
    label: string;
    value: string;
    testId: string;
    size: 6 | 12;
  }> = [
    { key: "type", label: "Address Type", value: addressType, testId: "type", size: 6 },
    { key: "name", label: "Name on Address", value: nameOnAddress ?? "", testId: "name", size: 6 },
    { key: "street", label: "Street Address", value: streetAddress, testId: "street", size: 12 },
    { key: "street2", label: "Street Address 2", value: streetAddress2 ?? "", testId: "street2", size: 12 },
    { key: "street3", label: "Street Address 3", value: streetAddress3 ?? "", testId: "street3", size: 12 },
    { key: "state", label: "State", value: state, testId: "state", size: 6 },
    { key: "city", label: "City", value: city, testId: "city", size: 6 },
    { key: "postalCode", label: "Postal Code", value: postalCode, testId: "postal-code", size: 6 },
    { key: "country", label: "Country", value: country, testId: "country", size: 6 },
  ];

  return (
    <AppPaper className={sectionClassName}>
      <Subheader label={sectionTitle} className={sectionTitleClassName} />
      <AppDivider className={dividerClassName} />
      <AppBox className={dividerSpacerClassName} />

      <AppGrid container spacing={2}>
        {values.map((field) => (
          <AppGrid key={field.key} item xs={12} sm={field.size}>
            <AppBox className={fieldClassName}>
              <FieldLabel>{field.label}</FieldLabel>
              <BodyText
                data-test-id={`${testIdPrefix}-${field.testId}`}
                className={valueClassName}
              >
                {field.value.trim() || "—"}
              </BodyText>
            </AppBox>
          </AppGrid>
        ))}

        <AppGrid item xs={12} sm={6}>
          <AppBox className={fieldClassName}>
            <FieldLabel>Email on Address</FieldLabel>
            <BodyText
              data-test-id={`${testIdPrefix}-email`}
              className={valueClassName}
            >
              {emailOnAddress ? (
                <a
                  href={`mailto:${emailOnAddress}`}
                  className={styles.link}
                >
                  {emailOnAddress}
                </a>
              ) : (
                "—"
              )}
            </BodyText>
          </AppBox>
        </AppGrid>

        <AppGrid item xs={12} sm={6}>
          <AppBox className={fieldClassName}>
            <FieldLabel>Phone on Address</FieldLabel>
            <BodyText
              data-test-id={`${testIdPrefix}-phone`}
              className={valueClassName}
            >
              {phone ? (
                <a href={phone.href} className={styles.link}>
                  {phone.label}
                </a>
              ) : (
                "—"
              )}
            </BodyText>
          </AppBox>
        </AppGrid>
      </AppGrid>
    </AppPaper>
  );
};

export default AddressDetailsView;
