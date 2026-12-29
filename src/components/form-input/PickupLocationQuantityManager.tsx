import { useCallback, useMemo, type ReactNode } from "react";
import { AppBox } from "../material-ui-component-wrappers";
import { PolyFormText } from "../fonts";
import { PolyFormGridFrame } from "../form/PolyFormCards";

export interface PackageLocationData {
  quantity: number;
  lastRestockDate?: string;
}

export interface PickupLocationGridProps {
  value: Record<string, PackageLocationData>;
  onChange: (next: Record<string, PackageLocationData>) => void;
  currency?: string;
  disabled?: boolean;
  hidePickupLocationId?: boolean;
  assignedLocationIds?: number[];
  gridKey?: string;
}

export interface PickupLocationQuantityManagerProps {
  className?: string;
  variant?: "product" | "package";
  hidePickupLocationId?: boolean;
  required?: boolean;
  value: Record<number, number> | Record<number, PackageLocationData>;
  onChange: (
    value: Record<number, number> | Record<number, PackageLocationData>,
  ) => void;
  disabled?: boolean;
  currency?: string;
  isView?: boolean;
  gridKey?: string;
  renderGrid?: (props: PickupLocationGridProps) => ReactNode;
  children?: ReactNode;
}

const isPackageLocationData = (
  val: number | PackageLocationData,
): val is PackageLocationData => {
  return typeof val === "object" && val !== null && "quantity" in val;
};

export const PickupLocationQuantityManager = ({
  className,
  variant = "product",
  hidePickupLocationId = false,
  required = false,
  value,
  onChange,
  disabled = false,
  currency,
  isView = false,
  gridKey = "Product.AddEdit.PickupLocationStock.v1",
  renderGrid,
  children,
}: PickupLocationQuantityManagerProps): JSX.Element => {
  const gridValue = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(value ?? {}).flatMap(([locationId, locationValue]) => {
          const numericId = Number(locationId);
          if (!Number.isFinite(numericId) || numericId <= 0) return [];
          const quantity = isPackageLocationData(
            locationValue as number | PackageLocationData,
          )
            ? Number((locationValue as PackageLocationData).quantity)
            : Number(locationValue);
          return [
            [
              String(numericId),
              { quantity: Number.isFinite(quantity) ? quantity : 0 },
            ],
          ];
        }),
      ),
    [value],
  );

  const assignedLocationIds = useMemo(
    () => Object.keys(gridValue).map(Number),
    [gridValue],
  );

  const handleGridChange = useCallback(
    (next: Record<string, PackageLocationData>): void => {
      if (variant === "package") {
        const packageValues: Record<number, PackageLocationData> = {};
        Object.entries(next).forEach(([locationId, locationValue]) => {
          const numericId = Number(locationId);
          if (Number.isFinite(numericId) && numericId > 0) {
            packageValues[numericId] = {
              quantity: Number(locationValue.quantity) || 0,
              ...(locationValue.lastRestockDate
                ? { lastRestockDate: locationValue.lastRestockDate }
                : {}),
            };
          }
        });
        onChange(packageValues);
        return;
      }

      const productValues: Record<number, number> = {};
      Object.entries(next).forEach(([locationId, locationValue]) => {
        const numericId = Number(locationId);
        if (Number.isFinite(numericId) && numericId > 0) {
          productValues[numericId] = Number(locationValue.quantity) || 0;
        }
      });
      onChange(productValues);
    },
    [onChange, variant],
  );

  if (isView) {
    if (assignedLocationIds.length === 0) {
      return (
        <AppBox className={className} sx={{ py: 1 }}>
          <PolyFormText variant="secondary" sx={{ color: "text.secondary", fontStyle: "italic" }}>
            No pickup locations assigned.
          </PolyFormText>
        </AppBox>
      );
    }

    if (renderGrid) {
      return (
        <AppBox className={className}>
          {renderGrid({
            value: gridValue,
            onChange: () => undefined,
            disabled: true,
            hidePickupLocationId,
            assignedLocationIds,
            gridKey,
            currency,
          })}
        </AppBox>
      );
    }

    return <AppBox className={className}>{children}</AppBox>;
  }

  return (
    <AppBox className={className} sx={{ width: "100%" }}>
      {required && <PolyFormText variant="fieldLabel" required>Pickup Locations</PolyFormText>}
      <PolyFormGridFrame flushTop>
        {renderGrid
          ? renderGrid({
              value: gridValue,
              onChange: handleGridChange,
              currency,
              disabled,
              hidePickupLocationId,
              gridKey,
            })
          : children}
      </PolyFormGridFrame>
    </AppBox>
  );
};

export default PickupLocationQuantityManager;

