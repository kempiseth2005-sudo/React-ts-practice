import { Fragment, useRef } from "react";
import type { FragmentInstance } from "react";

function FormField({ children }: { children: React.ReactNode }) {
  const fragmentRef = useRef<FragmentInstance>(null);
  return (
    <div>
      <div className="buttons">
        <button
          onClick={() => {
            fragmentRef.current?.focus();
          }}
        >
          First Focus
        </button>
        <button
          onClick={() => {
            fragmentRef.current?.focusLast();
          }}
        >
          Last Focus
        </button>

        <button
          onClick={() => {
            fragmentRef.current?.blur();
          }}
        >
          Blur
        </button>
      </div>
      <Fragment ref={fragmentRef}>
        {children}
      </Fragment>
    </div>
  );
}

export default function FormFieldDemo() {
    return(
        <FormField>
            <fieldset>
                <legend>Shipping</legend>
                <label>street: <input name="street" /></label>
                <label>city: <input name="city" /></label>
            </fieldset>
        </FormField> 
    )
}

