"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AddManufacturer } from "@/features/manufacturer/api/post-manufacturer/post-manufacturer";
import type { CreateManufacturer } from "@/features/manufacturer/types/post-manufacturer";
import { toast } from "@/components/ui/toast";

export default function usePostManufacturer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateManufacturer) => AddManufacturer(data),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: "Manufacturer created successfully.",
        priority: "high",
      });

      queryClient.invalidateQueries({
        queryKey: ["manufacturers"],
      });
    },

    onError: (error) => {
      console.error("Create Manufacturer Error:", error);

      toast.add({
        type: "error",
        description: "Failed to create manufacturer.",
        priority: "high",
      });
    },
  });
}