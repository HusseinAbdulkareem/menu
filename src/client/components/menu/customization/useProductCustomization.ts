"use client";

import { useCallback, useMemo, useState } from "react";
import type {
  ProductCustomizationResult,
  PublicProduct,
  PublicProductExtraGroup,
  PublicProductExtraValue,
  PublicProductOptionGroup,
  PublicProductOptionValue,
} from "@/client/types/menu";

type SelectionMap = Record<string, string[]>;
type ProductSelectionValue = PublicProductOptionValue | PublicProductExtraValue;

export interface GroupValidationState {
  groupId: string;
  isValid: boolean;
  selectedCount: number;
  minSelections: number;
  maxSelections: number | null;
  isRequired: boolean;
}

export function useProductCustomization(product: PublicProduct | null) {
  const groups = useMemo(
    () => normalizeGroups(product?.optionGroups ?? []),
    [product],
  );
  const extraGroups = useMemo(
    () => normalizeExtraGroups(product),
    [product],
  );

  const [selections, setSelections] = useState<SelectionMap>(() =>
    getInitialSelections(groups),
  );
  const [extraSelections, setExtraSelections] = useState<SelectionMap>(() =>
    getInitialSelections(extraGroups, true),
  );

  const reset = useCallback(
    (nextProduct: PublicProduct | null) => {
      setSelections(getInitialSelections(normalizeGroups(nextProduct?.optionGroups ?? [])));
      setExtraSelections(getInitialSelections(normalizeExtraGroups(nextProduct), true));
    },
    [],
  );

  const basePrice = useMemo(() => parseMoney(product?.price), [product?.price]);

  const selectedOptions = useMemo(() => {
    return groups.flatMap((group) => {
      const selectedIds = selections[group.id] ?? [];
      return selectedIds
        .map((valueId) => {
          const value = group.values.find((item) => item.id === valueId);
          if (!value) return null;

          return {
            groupId: group.id,
            groupNameAr: group.nameAr,
            groupNameEn: group.nameEn,
            valueId: value.id,
            valueNameAr: value.nameAr,
            valueNameEn: value.nameEn,
            price: getSelectionPrice(value),
          };
        })
        .filter(Boolean);
    }) as ProductCustomizationResult["selectedOptions"];
  }, [groups, selections]);

  const selectedExtras = useMemo(() => {
    return extraGroups.flatMap((group) => {
      const selectedIds = extraSelections[group.id] ?? [];
      return selectedIds
        .map((valueId) => {
          const value = group.values.find((item) => item.id === valueId);
          if (!value) return null;

          return {
            groupId: group.id,
            groupNameAr: group.nameAr,
            groupNameEn: group.nameEn,
            valueId: value.id,
            valueNameAr: value.nameAr,
            valueNameEn: value.nameEn,
            price: getSelectionPrice(value),
          };
        })
        .filter(Boolean);
    }) as ProductCustomizationResult["selectedExtras"];
  }, [extraGroups, extraSelections]);

  const optionsTotal = useMemo(
    () => selectedOptions.reduce((total, item) => total + item.price, 0),
    [selectedOptions],
  );
  const extrasTotal = useMemo(
    () => selectedExtras.reduce((total, item) => total + item.price, 0),
    [selectedExtras],
  );

  const validation = useMemo(
    () =>
      groups.map((group) => {
        const selectedCount = selections[group.id]?.length ?? 0;
        const minSelections = getMinSelections(group);
        const maxSelections = getMaxSelections(group);
        const isRequired = isRequiredGroup(group);
        const minimumSatisfied = selectedCount >= minSelections;
        const maximumSatisfied = maxSelections === null || selectedCount <= maxSelections;

        return {
          groupId: group.id,
          isValid: minimumSatisfied && maximumSatisfied,
          selectedCount,
          minSelections,
          maxSelections,
          isRequired,
        };
      }),
    [groups, selections],
  );

  const extraValidation = useMemo(
    () =>
      extraGroups.map((group) => {
        const selectedCount = extraSelections[group.id]?.length ?? 0;
        const minSelections = getMinSelections(group);
        const maxSelections = getExtraMaxSelections(group);
        const isRequired = isRequiredGroup(group);
        const minimumSatisfied = selectedCount >= minSelections;
        const maximumSatisfied = maxSelections === null || selectedCount <= maxSelections;

        return {
          groupId: group.id,
          isValid: minimumSatisfied && maximumSatisfied,
          selectedCount,
          minSelections,
          maxSelections,
          isRequired,
        };
      }),
    [extraGroups, extraSelections],
  );

  const isValid =
    validation.every((item) => item.isValid) &&
    extraValidation.every((item) => item.isValid);
  const total = basePrice + optionsTotal + extrasTotal;

  const toggleValue = useCallback(
    (group: PublicProductOptionGroup, value: PublicProductOptionValue) => {
      setSelections((current) => {
        const selected = current[group.id] ?? [];

        if (!isMultipleGroup(group)) {
          return {
            ...current,
            [group.id]: selected.includes(value.id) ? [] : [value.id],
          };
        }

        if (selected.includes(value.id)) {
          return {
            ...current,
            [group.id]: selected.filter((id) => id !== value.id),
          };
        }

        const maxSelections = getMaxSelections(group);
        if (maxSelections !== null && selected.length >= maxSelections) {
          return current;
        }

        return {
          ...current,
          [group.id]: [...selected, value.id],
        };
      });
    },
    [],
  );

  const clearGroup = useCallback((groupId: string) => {
    setSelections((current) => ({
      ...current,
      [groupId]: [],
    }));
  }, []);

  const toggleExtraValue = useCallback(
    (group: PublicProductExtraGroup, value: PublicProductExtraValue) => {
      setExtraSelections((current) => {
        const selected = current[group.id] ?? [];

        if (selected.includes(value.id)) {
          return {
            ...current,
            [group.id]: selected.filter((id) => id !== value.id),
          };
        }

        const maxSelections = getExtraMaxSelections(group);
        if (maxSelections !== null && selected.length >= maxSelections) {
          return current;
        }

        return {
          ...current,
          [group.id]: [...selected, value.id],
        };
      });
    },
    [],
  );

  const clearExtraGroup = useCallback((groupId: string) => {
    setExtraSelections((current) => ({
      ...current,
      [groupId]: [],
    }));
  }, []);

  const getResult = useCallback((): ProductCustomizationResult | null => {
    if (!product || !isValid) return null;

    return {
      product,
      selectedOptions,
      selectedExtras,
      basePrice,
      optionsTotal,
      extrasTotal,
      total,
    };
  }, [
    basePrice,
    extrasTotal,
    isValid,
    optionsTotal,
    product,
    selectedExtras,
    selectedOptions,
    total,
  ]);

  return {
    groups,
    extraGroups,
    selections,
    extraSelections,
    selectedOptions,
    selectedExtras,
    validation,
    extraValidation,
    isValid,
    basePrice,
    optionsTotal,
    extrasTotal,
    total,
    reset,
    toggleValue,
    clearGroup,
    toggleExtraValue,
    clearExtraGroup,
    getResult,
  };
}

export function parseMoney(value: string | number | null | undefined) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;

  const parsed = Number(String(value).replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatMoney(value: number, currency: string) {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value)} ${currency}`;
}

export function getOptionPrice(value: PublicProductOptionValue) {
  return getSelectionPrice(value);
}

export function getExtraPrice(value: PublicProductExtraValue) {
  return getSelectionPrice(value);
}

export function getSelectionPrice(value: ProductSelectionValue) {
  return parseMoney(
    value.priceDelta ?? value.additionalPrice ?? value.extraPrice ?? value.price,
  );
}

export function isMultipleGroup(group: PublicProductOptionGroup) {
  if (group.selectionType === "multiple") return true;
  if (group.selectionType === "single") return false;
  return (group.maxSelections ?? 1) > 1;
}

export function isRequiredGroup(group: PublicProductOptionGroup) {
  return Boolean(group.isRequired ?? group.required ?? (group.minSelections ?? 0) > 0);
}

export function getMinSelections(group: PublicProductOptionGroup) {
  if (typeof group.minSelections === "number") return Math.max(0, group.minSelections);
  return isRequiredGroup(group) ? 1 : 0;
}

export function getMaxSelections(group: PublicProductOptionGroup) {
  if (!isMultipleGroup(group)) return 1;
  if (typeof group.maxSelections !== "number") return null;
  return Math.max(1, group.maxSelections);
}

export function getExtraMaxSelections(group: PublicProductExtraGroup) {
  if (typeof group.maxSelections !== "number") return null;
  return Math.max(1, group.maxSelections);
}

function getInitialSelections(
  groups: Array<PublicProductOptionGroup | PublicProductExtraGroup>,
  forceMultiple = false,
) {
  return groups.reduce<SelectionMap>((acc, group) => {
    const defaults = group.values
      .filter((value) => value.isDefault)
      .map((value) => value.id);
    const maxSelections = forceMultiple
      ? getExtraMaxSelections(group)
      : getMaxSelections(group as PublicProductOptionGroup);
    acc[group.id] =
      maxSelections === null ? defaults : defaults.slice(0, maxSelections);
    return acc;
  }, {});
}

function normalizeGroups(groups: PublicProductOptionGroup[]) {
  return [...groups]
    .filter((group) => Array.isArray(group.values) && group.values.length > 0)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((group) => ({
      ...group,
      values: [...group.values].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
      ),
    }));
}

function normalizeExtraGroups(product: PublicProduct | null) {
  const groups = product?.extraGroups ?? product?.extrasGroups ?? [];
  return [...groups]
    .filter((group) => Array.isArray(group.values) && group.values.length > 0)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((group) => ({
      ...group,
      values: [...group.values].sort(
        (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
      ),
    }));
}
