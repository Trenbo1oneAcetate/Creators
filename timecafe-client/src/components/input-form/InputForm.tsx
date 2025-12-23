import { useField } from "formik";
import { useCallback, type ChangeEvent } from "react";
import styles from "./InputForm.module.css";

type TInputFormProps = {
  label: string;
  id: string;
  fieldName: string;
  type: "text" | "password";
  onFormikFieldChange?: (value: string) => void | undefined;
};

export default function InputForm({
  label,
  onFormikFieldChange,
  type,
  id,
  fieldName,
}: TInputFormProps) {
  const [, meta, helpers] = useField<string>(fieldName);

  const onChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const newText = e.target.value;
      onFormikFieldChange?.(newText);
      helpers.setValue(newText);
    },
    [helpers, onFormikFieldChange]
  );

  return (
    <div className={styles.input_wrapper}>
      <label htmlFor={id} className={styles.input_label}>
        {label}
      </label>
      <input
        id={id}
        name={fieldName}
        type={type}
        value={meta.value}
        onChange={onChange}
        className={styles.input}
      />
      {meta.error && <span className={styles.error}>{meta.error}</span>}
    </div>
  );
}
