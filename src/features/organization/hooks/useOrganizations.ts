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
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export function useGetOrganizations(filters: OrganizationsFilters) {
  return useQuery({
    queryKey: queryKeys.organizations.list(filters),
    queryFn: () => GetOrganizations(filters),
    placeholderData: (previousData) => previousData,
  });
}

export function useGetOrganization(id: number) {
  return useQuery({
    queryKey: queryKeys.organizations.detail(id),
    queryFn: () => ShowOrganization(id),
    enabled: Number.isInteger(id) && id > 0,
    retry: false,
  });
}

export function useGovernorateOptions() {
  return useQuery({
    queryKey: queryKeys.organizations.governorateLookups,
    queryFn: GetGovernorateOptions,
    staleTime: 5 * 60 * 1000,
  });
}

function useInvalidate() {
  const queryClient = useQueryClient();
  return (id?: number) => {
    queryClient.invalidateQueries({ queryKey: queryKeys.organizations.all });
    if (id !== undefined) {
      queryClient.invalidateQueries({ queryKey: queryKeys.organizations.detail(id) });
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
      notifySuccess(t("success"));
      invalidate(id);
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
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
      notifySuccess(t("success"));
      invalidate(id);
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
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
      notifySuccess(t("success"));
      invalidate();
      queryClient.removeQueries({ queryKey: queryKeys.organizations.detail(id) });
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
