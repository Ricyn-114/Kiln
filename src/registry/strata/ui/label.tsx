import * as React from "react";
import { Label as RadixLabel } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export interface FieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const FieldContext = React.createContext<FieldContextValue | null>(null);

export function useFieldContext(): FieldContextValue | null {
  return React.useContext(FieldContext);
}

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.ComponentPropsWithoutRef<typeof RadixLabel.Root>
>(function Label({ className, ...props }, ref) {
  return (
    <RadixLabel.Root
      ref={ref}
      data-slot="label"
      className={cn("text-xs font-medium leading-none text-fg peer-disabled:opacity-50", className)}
      {...props}
    />
  );
});

export interface FieldProps {
  label?: React.ReactNode;
  htmlFor?: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  children,
  className,
}: FieldProps) {
  const generatedId = React.useId();
  const childId =
    React.isValidElement<{ id?: unknown }>(children) && typeof children.props.id === "string"
      ? children.props.id
      : undefined;
  const controlId = htmlFor ?? childId ?? generatedId;

  const errorId = error ? `${controlId}-error` : undefined;
  const hintId = !error && hint ? `${controlId}-hint` : undefined;
  const describedBy = errorId ?? hintId;
  const invalid = Boolean(error);

  const contextValue = React.useMemo<FieldContextValue>(
    () => ({ id: controlId, describedBy, invalid, required }),
    [controlId, describedBy, invalid, required],
  );

  let content = children;
  if (React.isValidElement<Record<string, unknown>>(children)) {
    const existingProps = children.props;
    const injectedProps: Record<string, unknown> = {};

    if (existingProps.id === undefined) {
      injectedProps.id = controlId;
    }
    if (describedBy && existingProps["aria-describedby"] === undefined) {
      injectedProps["aria-describedby"] = describedBy;
    }
    if (invalid && existingProps["aria-invalid"] === undefined) {
      injectedProps["aria-invalid"] = true;
    }
    if (required && existingProps["aria-required"] === undefined) {
      injectedProps["aria-required"] = true;
    }

    if (Object.keys(injectedProps).length > 0) {
      content = React.cloneElement(children, injectedProps);
    }
  }

  return (
    <FieldContext.Provider value={contextValue}>
      <div data-slot="field" className={cn("flex flex-col gap-1.5", className)}>
        {label && (
          <Label htmlFor={controlId}>
            {label}
            {required && (
              <span className="ml-0.5 text-danger" aria-hidden="true">
                *
              </span>
            )}
          </Label>
        )}
        {content}
        {error ? (
          <p id={errorId} className="text-xs text-danger" role="alert">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs text-fg-subtle">
            {hint}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
