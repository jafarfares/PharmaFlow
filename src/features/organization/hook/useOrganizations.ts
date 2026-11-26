"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import {
  DeleteOrganization,
  GetGovernorateOptions,
  GetOrganizations,
  ReviewOrganization,
  ShowOrganization,
  UpdateOrganization,
} from "@/features/organization/api/organization-api";
import type {
  OrganizationsFilters,
  ReviewOrganizationPayload,
  UpdateOrganizationPayload,
} from "@/features/organization/types/organization";
import { getApiErrorMessage } from "@/features/organization/utils/organization-utils";
import { toast } from "@/components/ui/toast";

export function useGetOrganizations(filters: OrganizationsFilters) {
  return useQuery({
    queryKey: ["organizations", filters],
    queryFn: () => GetOrganizations(filters),
    placeholderData: (previousData) => previousData,
  });
}

export function useGetOrganization(id: number) {
  return useQuery({
    queryKey: ["organization", id],
    queryFn: () => ShowOrganization(id),
    enabled: Number.isInteger(id) && id > 0,
    retry: false,
  });
}

export function useGovernorateOptions() {
  return useQuery({
    queryKey: ["organization-lookups", "governorates"],
    queryFn: GetGovernorateOptions,
    staleTime: 5 * 60 * 1000,
  });
}

function useInvalidate() {
  const queryClient = useQueryClient();
  return (id?: number) => {
    queryClient.invalidateQueries({ queryKey: ["organizations"] });
    if (id !== undefined) {
      queryClient.invalidateQueries({ queryKey: ["organization", id] });
    }
  };
}

export function useUpdateOrganization(id: number) {
  const t = useTranslations("Establishments.update");
  const invalidate = useInvalidate();

  return useMutation({
    mutationFn: (data: UpdateOrganizationPayload) =>
      UpdateOrganization(id, data),
    onSuccess: () => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      invalidate(id);
    },
    onError: (error) => {
      console.error("Update Organization Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}

export function useReviewOrganization(id: number) {
  const t = useTranslations("Establishments.review");
  const invalidate = useInvalidate();

  return useMutation({
    mutationFn: (data: ReviewOrganizationPayload) =>
      ReviewOrganization(id, data),
    onSuccess: () => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      invalidate(id);
    },
    onError: (error) => {
      console.error("Review Organization Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}

export function useDeleteOrganization() {
  const t = useTranslations("Establishments.delete");
  const queryClient = useQueryClient();
  const invalidate = useInvalidate();

  return useMutation({
    mutationFn: (id: number) => DeleteOrganization(id),
    onSuccess: (_data, id) => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      invalidate();
      queryClient.removeQueries({ queryKey: ["organization", id] });
    },
    onError: (error) => {
      console.error("Delete Organization Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}
