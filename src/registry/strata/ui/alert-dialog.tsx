import * as React from "react";
import { AlertDialog as RadixAlertDialog } from "radix-ui";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/registry/strata/lib/utils";
import { buttonVariants } from "@/registry/strata/ui/button";

export const AlertDialog = RadixAlertDialog.Root;
export const AlertDialogTrigger = RadixAlertDialog.Trigger;

export const AlertDialogContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Content> & {
    container?: HTMLElement | null;
  }
>(function AlertDialogContent({ className, children, container, ...props }, ref) {
  return (
    <RadixAlertDialog.Portal container={container}>
      <RadixAlertDialog.Overlay className="fixed inset-0 z-50 bg-scrim backdrop-blur-xs animate-fade-in" />
      <RadixAlertDialog.Content
        ref={ref}
        data-slot="alert-dialog-content"
        className={cn(
          "edge border-border-strong material-overlay fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl p-6 text-fg shadow-xl focus:outline-none animate-rise-in",
          className,
        )}
        {...props}
      >
        {children}
      </RadixAlertDialog.Content>
    </RadixAlertDialog.Portal>
  );
});

export function AlertDialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-1.5 pb-4", className)} {...props} />;
}

export function AlertDialogTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Title>) {
  return <RadixAlertDialog.Title data-slot="alert-dialog-title" className={cn("heading text-xl", className)} {...props} />;
}

export function AlertDialogDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Description>) {
  return (
    <RadixAlertDialog.Description
      data-slot="alert-dialog-description"
      className={cn("text-xs leading-relaxed text-fg-muted", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-dialog-footer" className={cn("mt-6 flex flex-wrap justify-end gap-2", className)} {...props} />;
}

export const AlertDialogAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Action> & VariantProps<typeof buttonVariants>
>(function AlertDialogAction({ className, variant = "danger", size = "md", ...props }, ref) {
  return (
    <RadixAlertDialog.Action
      ref={ref}
      data-slot="alert-dialog-action"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
});

export const AlertDialogCancel = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixAlertDialog.Cancel> & VariantProps<typeof buttonVariants>
>(function AlertDialogCancel({ className, variant = "secondary", size = "md", ...props }, ref) {
  return (
    <RadixAlertDialog.Cancel
      ref={ref}
      data-slot="alert-dialog-cancel"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
});
