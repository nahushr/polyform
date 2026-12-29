import { useForm } from "react-hook-form";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import {
  ApplePayButton,
  BlueButton,
  FieldType,
  GooglePayButton,
  GridActionBar,
  GridActionButton,
  IconButton,
  KlarnaButton,
  LinkButton,
  PayPalButton,
  PaymentWalletGroup,
  PolyForm,
  PolyFormButton,
  PolyFormPressable,
  PolyFormTestFillButton,
  RedButton,
  RazorpayButton,
  type FormCardConfig,
} from "@simplishelf/polyform";
import { fillDemoFormData } from "../utils/fillDemoFormData";
import styles from "../styles/ButtonsShowcase.module.scss";

interface ButtonShowcaseValues {
  sample: string;
}

const testFillCards: FormCardConfig<ButtonShowcaseValues>[] = [
  {
    id: "button-test-fill-target",
    sections: [
      {
        fields: [
          {
            name: "sample",
            label: "Sample value",
            type: FieldType.Text,
            gridSize: { xs: 12, sm: 12 },
          },
        ],
      },
    ],
  },
];

/** One showcase for button variants, wallets, toolbar actions, and test fill. */
export function ButtonsShowcase(): JSX.Element {
  const { control, formState: { errors }, getValues, setValue, trigger } = useForm<ButtonShowcaseValues>({
    defaultValues: { sample: "" },
  });
  return (
    <form className={styles.root} onSubmit={(event) => event.preventDefault()}>
      <PolyForm
        cards={testFillCards}
        control={control}
        errors={errors}
        classNames={{ root: styles.hiddenForm }}
      />

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Filled</h3>
        <div className={styles.row}>
          <PolyFormButton startIcon={<SaveOutlinedIcon fontSize="small" />}>
            Save
          </PolyFormButton>
          <BlueButton size="medium">Primary</BlueButton>
          <RedButton size="medium" startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}>
            Delete
          </RedButton>
          <PolyFormButton variant="secondary">Secondary</PolyFormButton>
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Grid toolbar actions</h3>
        <GridActionBar>
          <GridActionButton
            appearance="secondary"
            startIcon={<FileDownloadOutlinedIcon fontSize="small" />}
          >
            Export CSV
          </GridActionButton>
          <GridActionButton
            appearance="utility"
            startIcon={<RefreshOutlinedIcon fontSize="small" />}
          >
            Refresh
          </GridActionButton>
          <GridActionButton
            appearance="primary"
            startIcon={<AddOutlinedIcon fontSize="small" />}
          >
            Add item
          </GridActionButton>
        </GridActionBar>
        <GridActionBar surface="dark">
          <GridActionButton
            appearance="onDark"
            startIcon={<EditOutlinedIcon fontSize="small" />}
          >
            Edit view
          </GridActionButton>
          <GridActionButton appearance="onDark">Manage columns</GridActionButton>
        </GridActionBar>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Outlined</h3>
        <div className={styles.row}>
          <BlueButton size="medium" variant="outlined" color="inherit">
            Neutral border
          </BlueButton>
          <BlueButton size="medium" variant="outlined" color="success">
            Green border
          </BlueButton>
          <RedButton size="medium" variant="outlined">
            Danger border
          </RedButton>
          <PolyFormButton variant="outlined">PolyForm outline</PolyFormButton>
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Text and icon buttons</h3>
        <div className={styles.row}>
          <LinkButton size="medium" variant="text" endIcon={<OpenInNewOutlinedIcon fontSize="small" />}>
            Open details
          </LinkButton>
          <PolyFormButton variant="ghost" startIcon={<ShareOutlinedIcon fontSize="small" />}>
            Share
          </PolyFormButton>
          <IconButton aria-label="Edit" className={styles.iconButton}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton aria-label="Share with border" className={styles.outlinedIconButton}>
            <ShareOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton aria-label="Add with green border" className={styles.successIconButton}>
            <AddOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton aria-label="Delete" color="error">
            <DeleteOutlineOutlinedIcon fontSize="small" />
          </IconButton>
          <PolyFormPressable onPress={() => undefined} className={styles.pressable}>
            Pressable
          </PolyFormPressable>
        </div>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Payment wallets</h3>
        <PaymentWalletGroup>
          <ApplePayButton onClick={() => undefined} />
          <GooglePayButton onClick={() => undefined} />
          <PayPalButton onClick={() => undefined} />
          <KlarnaButton onClick={() => undefined} />
          <RazorpayButton onClick={() => undefined} />
        </PaymentWalletGroup>
      </section>

      <section className={styles.group}>
        <h3 className={styles.groupTitle}>Test data</h3>
        <div className={styles.row}>
          <PolyFormTestFillButton
            onFill={async () => {
              const result = await fillDemoFormData({
                cards: testFillCards,
                values: getValues(),
                setValue,
                trigger,
              });
              return `Filled ${result.filled} fields.`;
            }}
          />
        </div>
      </section>
    </form>
  );
}
