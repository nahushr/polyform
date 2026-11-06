import { Add as AddIcon } from "../admin-ui/icons";
import { PolyFormActionButton, PolyFormActionRow } from "./PolyFormCards";

export interface ProductActionsSectionProps {
  disabled?: boolean;
  onAddProduct: () => void;
  label?: string;
  testId?: string;
}

/** Standard add/edit form action row at the top right of the product list. */
export const ProductActionsSection = ({
  disabled = false,
  onAddProduct,
  label = "Add product",
  testId = "purchase-order-add-product",
}: ProductActionsSectionProps): JSX.Element => (
  <PolyFormActionRow>
    <PolyFormActionButton
      appearance="primary"
      startIcon={<AddIcon />}
      onClick={onAddProduct}
      disabled={disabled}
      data-test-id={testId}
    >
      {label}
    </PolyFormActionButton>
  </PolyFormActionRow>
);

export default ProductActionsSection;
