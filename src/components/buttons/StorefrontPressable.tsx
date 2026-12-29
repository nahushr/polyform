import PolyFormPressable, {
  type PolyFormPressableProps,
} from "./PolyFormPressable";

export interface StorefrontPressableProps extends PolyFormPressableProps {
  cardSurface?: boolean;
  iconButton?: boolean;
}

/** Pressable adapter for storefront code that uses the OpsCards surface API. */
const StorefrontPressable = ({
  cardSurface: _cardSurface,
  iconButton: _iconButton,
  ...props
}: Readonly<StorefrontPressableProps>): JSX.Element => (
  <PolyFormPressable {...props} />
);

export default StorefrontPressable;
