"use client";

import type { TextFieldClientComponent } from "payload";
import { SelectInput, useField } from "@payloadcms/ui";
import { faqPages } from "@/lib/faq-catalog";

type Option = { label: string; value: string };

const options: Option[] = faqPages.map((page) => ({ label: `${page.label} (${page.path})`, value: page.path }));

/**
 * Page picker for an FAQ set. The page address is stored as text (some addresses are longer than
 * a database enum allows), but it can only be one of the site's FAQ pages.
 */
export const FaqPageField: TextFieldClientComponent = ({ path, field, readOnly }) => {
  const { value, setValue, showError } = useField<string>({ path });
  return (
    <SelectInput
      path={path}
      name={path}
      label={field?.label || "Page"}
      required={field?.required}
      readOnly={readOnly}
      showError={showError}
      options={options}
      value={value ?? ""}
      placeholder="Choose a page"
      onChange={(selected) => {
        const option = (Array.isArray(selected) ? selected[0] : selected) as Option | null | undefined;
        setValue(option?.value ?? "");
      }}
    />
  );
};
