"use client";

import { useEffect, useMemo, useState } from "react";
import type { TextFieldClientComponent } from "payload";
import { SelectInput, useConfig, useField } from "@payloadcms/ui";
import { seoPages } from "@/lib/seo-pages";

type Option = { label: string; value: string };

/**
 * Page picker for Page SEO: lists every page that has no entry yet, so the
 * same page can't be added twice. The page this entry already uses stays listed.
 */
export const PageSeoPathField: TextFieldClientComponent = ({
  path,
  field,
  readOnly,
}) => {
  const { value, setValue, showError } = useField<string>({ path });
  const { setValue: setLabel, value: labelValue } = useField<string>({
    path: "label",
  });
  const { config } = useConfig();
  const [used, setUsed] = useState<Set<string> | null>(null);
  const [initial] = useState(value);

  useEffect(() => {
    let cancelled = false;
    const api = `${config.serverURL}${config.routes.api}`;
    fetch(`${api}/page-seo?limit=1000&depth=0&select[path]=true`, {
      credentials: "include",
    })
      .then((response) => (response.ok ? response.json() : { docs: [] }))
      .then((data: { docs?: { path?: string }[] }) => {
        if (cancelled) return;
        setUsed(
          new Set(
            (data.docs ?? [])
              .map((doc) => doc.path)
              .filter((p): p is string => typeof p === "string"),
          ),
        );
      })
      .catch(() => {
        if (!cancelled) setUsed(new Set());
      });
    return () => {
      cancelled = true;
    };
  }, [config.serverURL, config.routes.api]);

  const options = useMemo<Option[]>(
    () =>
      seoPages
        .filter(
          (page) => page.path === initial || !used || !used.has(page.path),
        )
        .map((page) => ({
          label: `${page.label} (${page.path})`,
          value: page.path,
        })),
    [used, initial],
  );

  const remaining = used
    ? seoPages.filter((page) => !used.has(page.path)).length
    : null;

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
      placeholder={used ? "Choose a page" : "Loading pages…"}
      description={
        remaining === 0 && !initial
          ? "Every page already has an entry. Edit the existing entry instead."
          : "Only pages without a Page SEO entry are listed."
      }
      onChange={(selected) => {
        const option = (Array.isArray(selected) ? selected[0] : selected) as
          | Option
          | null
          | undefined;
        const next = option?.value ?? "";
        setValue(next);
        const page = seoPages.find((p) => p.path === next);
        if (page && !labelValue) setLabel(page.label);
      }}
    />
  );
};
