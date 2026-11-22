import {
  tableFeatures,
  rowSelectionFeature,
} from "@tanstack/react-table";

export const dataTableFeatures = tableFeatures({
  rowSelectionFeature,
});