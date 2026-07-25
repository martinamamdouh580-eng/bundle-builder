import { useCallback, useEffect, useMemo, useState } from 'react';
import catalog from '../data/products.json';

const STORAGE_KEY = 'bundle-builder:saved-system:v1';

function buildIndex() {
  const index = {};
  catalog.steps.forEach((step) => {
    step.products.forEach((product) => {
      index[product.id] = { ...product, stepId: step.id, category: step.category };
    });
  });
  return index;
}

const PRODUCT_INDEX = buildIndex();

function seedSelections() {
  const selections = {};
  const activeVariants = {};
  catalog.steps.forEach((step) => {
    step.products.forEach((product) => {
      const seed = product.seed || {};
      const variantKeys = Object.keys(seed);
      if (variantKeys.length) {
        selections[product.id] = { ...seed };
        activeVariants[product.id] = variantKeys[0];
      } else {
        selections[product.id] = {};
        activeVariants[product.id] = product.variants ? product.variants[0].id : 'default';
      }
    });
  });
  return { selections, activeVariants };
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.selections) {
        return {
          selections: parsed.selections,
          activeVariants: parsed.activeVariants || {},
          openStep: parsed.openStep || catalog.steps[0].id,
        };
      }
    }
  } catch (err) {
    // ignore corrupted storage, fall through to seed
  }
  const { selections, activeVariants } = seedSelections();
  return { selections, activeVariants, openStep: catalog.steps[0].id };
}

export function useBundleState() {
  const [{ selections, activeVariants, openStep }, setState] = useState(loadInitialState);
  const [savedAt, setSavedAt] = useState(() => localStorage.getItem(`${STORAGE_KEY}:timestamp`));

  const setQuantity = useCallback((productId, variantId, qty) => {
    setState((prev) => {
      const key = variantId || 'default';
      const nextForProduct = { ...(prev.selections[productId] || {}) };
      if (qty <= 0) {
        delete nextForProduct[key];
      } else {
        nextForProduct[key] = qty;
      }
      return {
        ...prev,
        selections: { ...prev.selections, [productId]: nextForProduct },
      };
    });
  }, []);

  const setActiveVariant = useCallback((productId, variantId) => {
    setState((prev) => ({
      ...prev,
      activeVariants: { ...prev.activeVariants, [productId]: variantId },
    }));
  }, []);

  const setOpenStep = useCallback((stepId) => {
    setState((prev) => ({ ...prev, openStep: prev.openStep === stepId ? prev.openStep : stepId }));
  }, []);

  const saveForLater = useCallback(() => {
    const payload = { selections, activeVariants, openStep };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    const ts = new Date().toISOString();
    localStorage.setItem(`${STORAGE_KEY}:timestamp`, ts);
    setSavedAt(ts);
  }, [selections, activeVariants, openStep]);

  // Keep a live copy so a refresh mid-session never loses work, independent of explicit "save"
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ selections, activeVariants, openStep }));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lineItems = useMemo(() => {
    const items = [];
    Object.entries(selections).forEach(([productId, variantMap]) => {
      const product = PRODUCT_INDEX[productId];
      if (!product) return;
      Object.entries(variantMap).forEach(([variantId, qty]) => {
        if (!qty) return;
        const variant = product.variants
          ? product.variants.find((v) => v.id === variantId)
          : null;
        items.push({
          productId,
          variantId,
          qty,
          name: product.name,
          namePrefix: product.namePrefix || null,
          nameAccent: product.nameAccent || null,
          variantLabel: variant ? variant.label : null,
          price: product.price,
          unit: product.unit || '',
          compareAtPrice: product.compareAtPrice,
          minQty: product.minQty || 0,
          icon: product.icon,
          image: product.image || null,
          category: product.category,
          stepId: product.stepId,
        });
      });
    });
    return items;
  }, [selections]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let compareSubtotal = 0;
    lineItems.forEach((item) => {
      subtotal += item.price * item.qty;
      compareSubtotal += (item.compareAtPrice ?? item.price) * item.qty;
    });
    const savings = Math.max(0, compareSubtotal - subtotal);
    return { subtotal, compareSubtotal, savings };
  }, [lineItems]);

  const selectedCountByStep = useMemo(() => {
    const counts = {};
    catalog.steps.forEach((step) => {
      counts[step.id] = step.products.filter((product) => {
        const variantMap = selections[product.id] || {};
        return Object.values(variantMap).some((qty) => qty > 0);
      }).length;
    });
    return counts;
  }, [selections]);

  return {
    catalog,
    selections,
    activeVariants,
    openStep,
    setOpenStep,
    setQuantity,
    setActiveVariant,
    lineItems,
    totals,
    selectedCountByStep,
    saveForLater,
    savedAt,
  };
}
