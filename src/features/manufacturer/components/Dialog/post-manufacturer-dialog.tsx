
"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import usePostManufacturer from "@/features/manufacturer/hook/usePostManufacturer";

interface CreateManufacturerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateManufacturerDialog({
  open,
  onOpenChange,
}: CreateManufacturerDialogProps) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { mutate, isPending } = usePostManufacturer();

  const resetForm = () => {
    setName("");
    setCountry("");
    setFile(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!file) return;

    mutate(
      {
        name: name.trim(),
        country: country.trim(),
        path: file,
      },
      {
        onSuccess: () => {
          resetForm();
          onOpenChange(false);
        },
      }
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        onOpenChange(value);

        if (!value) resetForm();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Manufacturer</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="manufacturer-name">
              Manufacturer Name
            </label>

            <Input
              id="manufacturer-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter manufacturer name"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="manufacturer-country">
              Country
            </label>

            <Input
              id="manufacturer-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="Enter country"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="manufacturer-image">
              Manufacturer Image
            </label>

            <Input
              id="manufacturer-image"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(e.target.files?.[0] ?? null)
              }
              required
            />
          </div>

          <Button
            type="submit"
            disabled={
              isPending ||
              !name.trim() ||
              !country.trim() ||
              !file
            }
          >
            {isPending ? "Creating..." : "Create Manufacturer"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
