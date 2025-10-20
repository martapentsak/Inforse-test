import {
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
} from "react";

type FormField = { label: string } & InputHTMLAttributes<HTMLInputElement>;

type Props<T> = {
  title: string;
  productInfo: T;
  confirmBtn: string;
  formFields: FormField[];
  onCancelBtnClick: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  children?: ReactElement;
  isBtnDisabled?: boolean;
};

export const ProductForm = <T extends Record<string, any>>({
  title,
  confirmBtn,
  formFields,
  productInfo,
  children,
  isBtnDisabled,
  onInputChange,
  onSubmit,
  onCancelBtnClick,
}: Props<T>) => {
  console.log(productInfo);

  return (
    <form className="product-form" onSubmit={onSubmit}>
      <h2>{title}</h2>
      <div className="form-fields">
        {formFields.map(({ name, label, ...rest }) => (
          <label key={name}>
            {label}:
            <input
              name={name}
              value={productInfo[name as keyof T]}
              onChange={onInputChange}
              onKeyDown={onKeyDown}
              {...rest}
            />
          </label>
        ))}
      </div>
      {children}

      <div className="form-buttons">
        <button
          type="button"
          className="btn btn-cancel"
          onClick={onCancelBtnClick}
        >
          Cancel
        </button>

        <button
          className="btn btn-confirm"
          type="submit"
          disabled={isBtnDisabled}
        >
          {confirmBtn}
        </button>
      </div>
    </form>
  );
};

function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
  if (e.key === "," || e.key === ".") e.preventDefault();
}
