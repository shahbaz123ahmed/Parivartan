"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUp,
  CheckCircle2,
  CloudUpload,
  Link2,
  Loader2,
  Star,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadedProductImage {
  cloudinaryPublicId: string;
  cloudinaryUrl: string;
  altText: string;
  isPrimary: boolean;
}

interface CloudinaryUploaderProps {
  images: UploadedProductImage[];
  productName?: string;
  onChange: (next: UploadedProductImage[]) => void;
}

export function CloudinaryUploader({
  images,
  productName = "Luxury Saree",
  onChange,
}: CloudinaryUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [manualPublicId, setManualPublicId] = useState("");
  const [manualUrl, setManualUrl] = useState("");

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (files.length === 0) {
      setErrorMsg("Please select valid image files (JPG, PNG, or WEBP).");
      return;
    }

    setUploading(true);
    setErrorMsg(null);
    setUploadStatus(`Requesting signed Cloudinary upload...`);

    try {
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "parivartan/products" }),
      });

      const signData = await signRes.json();
      if (!signRes.ok || !signData.configured) {
        setErrorMsg(
          signData.error ||
            "Cloudinary server credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env.local."
        );
        setUploading(false);
        setUploadStatus(null);
        return;
      }

      const uploadedBatch: UploadedProductImage[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadStatus(`Uploading ${i + 1} of ${files.length}: ${file.name}...`);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", signData.apiKey);
        formData.append("timestamp", String(signData.timestamp));
        formData.append("signature", signData.signature);
        formData.append("folder", signData.folder);

        const cloudRes = await fetch(
          `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const cloudData = await cloudRes.json();
        if (!cloudRes.ok) {
          throw new Error(
            cloudData.error?.message || `Upload failed for ${file.name}`
          );
        }

        uploadedBatch.push({
          cloudinaryPublicId: cloudData.public_id,
          cloudinaryUrl: cloudData.secure_url,
          altText: `${productName} — view ${images.length + uploadedBatch.length + 1}`,
          isPrimary: images.length === 0 && uploadedBatch.length === 0,
        });
      }

      onChange([...images, ...uploadedBatch]);
      setUploadStatus(`Uploaded ${uploadedBatch.length} image(s) to Cloudinary.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unexpected error uploading to Cloudinary."
      );
      setUploadStatus(null);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddManual = () => {
    const pid = manualPublicId.trim();
    const url = manualUrl.trim();
    if (!pid && !url) return;

    const derivedPublicId =
      pid ||
      url
        .replace(/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/(?:v\d+\/)?/, "")
        .replace(/\.[^.]+$/, "");

    onChange([
      ...images,
      {
        cloudinaryPublicId: derivedPublicId || "parivartan/products/custom",
        cloudinaryUrl: url,
        altText: `${productName} — view ${images.length + 1}`,
        isPrimary: images.length === 0,
      },
    ]);
    setManualPublicId("");
    setManualUrl("");
    setErrorMsg(null);
  };

  const setPrimary = (idx: number) => {
    onChange(
      images.map((img, i) => ({
        ...img,
        isPrimary: i === idx,
      }))
    );
  };

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const copy = [...images];
    [copy[idx - 1], copy[idx]] = [copy[idx], copy[idx - 1]];
    onChange(copy);
  };

  const removeImage = (idx: number) => {
    const next = images.filter((_, i) => i !== idx);
    if (next.length > 0 && !next.some((i) => i.isPrimary)) {
      next[0] = { ...next[0], isPrimary: true };
    }
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {/* Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files?.length) {
            uploadFiles(e.dataTransfer.files);
          }
        }}
        className={cn(
          "border-2 border-dashed rounded-sm p-6 text-center transition-colors",
          isDragging
            ? "border-[#500E14] bg-[#FAEAD9]"
            : "border-[#CCA888] bg-[#FBF4E8] hover:border-[#500E14]/70"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) uploadFiles(e.target.files);
          }}
        />

        <div className="w-12 h-12 rounded-full bg-[#FFFBF0] border border-[#CCA888]/60 flex items-center justify-center mx-auto mb-3">
          {uploading ? (
            <Loader2 className="w-6 h-6 text-[#500E14] animate-spin" />
          ) : (
            <CloudUpload className="w-6 h-6 text-[#500E14]" />
          )}
        </div>

        <p className="font-serif text-lg font-semibold text-[#240F07]">
          Upload Saree Photography to Cloudinary
        </p>
        <p className="mt-1 text-xs text-[#240F07]/70 max-w-md mx-auto">
          Drag &amp; drop product images here, or browse from your device. Files are uploaded directly to your Cloudinary{" "}
          <code className="text-[#500E14]">parivartan/products</code> folder via server-signed authorization.
        </p>

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="mt-4 px-5 py-2 bg-[#500E14] hover:bg-[#3B090E] disabled:opacity-60 text-[#FFFBF0] text-xs font-medium tracking-wide rounded-sm transition-colors"
        >
          {uploading ? "Uploading..." : "Select Images to Upload"}
        </button>

        {uploadStatus && !errorMsg && (
          <p className="mt-3 text-xs text-[#3C6A36] flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {uploadStatus}
          </p>
        )}
      </div>

      {errorMsg && (
        <div className="p-3 bg-[#500E14]/10 border border-[#500E14]/35 rounded-sm text-xs text-[#500E14] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Manual Cloudinary Public ID / Secure URL entry */}
      <div className="p-3.5 bg-[#FAEAD9]/60 border border-[#CCA888]/50 rounded-sm">
        <p className="text-[11px] uppercase tracking-wider text-[#A57554] font-semibold flex items-center gap-1.5 mb-2">
          <Link2 className="w-3.5 h-3.5" />
          Or Link Existing Cloudinary Asset
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          <input
            type="text"
            value={manualPublicId}
            onChange={(e) => setManualPublicId(e.target.value)}
            placeholder="Public ID (e.g. parivartan/products/saree-1)"
            className="sm:col-span-2 bg-[#FFFBF0] border border-[#CCA888]/60 px-3 py-1.5 text-xs rounded-sm focus:outline-none focus:border-[#500E14]"
          />
          <input
            type="url"
            value={manualUrl}
            onChange={(e) => setManualUrl(e.target.value)}
            placeholder="https://res.cloudinary.com/..."
            className="sm:col-span-2 bg-[#FFFBF0] border border-[#CCA888]/60 px-3 py-1.5 text-xs rounded-sm focus:outline-none focus:border-[#500E14]"
          />
          <button
            type="button"
            onClick={handleAddManual}
            className="px-3 py-1.5 bg-[#240F07] hover:bg-[#500E14] text-[#FFFBF0] text-xs font-medium rounded-sm transition-colors"
          >
            Attach Asset
          </button>
        </div>
      </div>

      {/* Image Gallery Preview */}
      {images.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {images.map((img, idx) => (
            <div
              key={`${img.cloudinaryPublicId}-${idx}`}
              className="flex gap-3 p-3 bg-[#FFFBF0] border border-[#CCA888]/50 rounded-sm"
            >
              <div className="relative w-16 h-20 shrink-0 rounded-sm overflow-hidden bg-[#F2E0CC] border border-[#CCA888]/40 flex items-center justify-center">
                {img.cloudinaryUrl ? (
                  <Image
                    src={img.cloudinaryUrl}
                    alt={img.altText}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : (
                  <span className="text-[10px] text-[#A57554] px-1 text-center">
                    Cloudinary ID
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#500E14] truncate">
                    {img.cloudinaryPublicId}
                  </span>
                  {img.isPrimary && (
                    <span className="px-1.5 py-0.5 bg-[#500E14] text-[#FFFBF0] text-[9px] uppercase tracking-wider rounded-sm shrink-0">
                      Primary
                    </span>
                  )}
                </div>

                <input
                  type="text"
                  value={img.altText}
                  onChange={(e) => {
                    const val = e.target.value;
                    onChange(
                      images.map((item, i) =>
                        i === idx ? { ...item, altText: val } : item
                      )
                    );
                  }}
                  placeholder="Alt text"
                  className="w-full bg-[#FBF4E8] border border-[#CCA888]/50 px-2 py-1 text-[11px] rounded-sm"
                />

                <div className="flex items-center gap-2 pt-0.5">
                  {!img.isPrimary && (
                    <button
                      type="button"
                      onClick={() => setPrimary(idx)}
                      className="text-[11px] text-[#500E14] hover:underline flex items-center gap-1"
                    >
                      <Star className="w-3 h-3" />
                      Make Primary
                    </button>
                  )}
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => moveUp(idx)}
                      className="text-[11px] text-[#240F07]/70 hover:text-[#500E14] flex items-center gap-0.5"
                    >
                      <ArrowUp className="w-3 h-3" />
                      Move Up
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="ml-auto text-[11px] text-[#500E14]/80 hover:text-[#500E14] flex items-center gap-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
