"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import fs from "fs";
import path from "path";
import { requireAdmin } from "@/lib/require-admin";

const ALLOWED_IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "avif"]);

const galleryFilePath = path.join(process.cwd(), "features", "gallery", "data", "gallery.json");

export async function getImages() {
  try {
    if (fs.existsSync(galleryFilePath)) {
      const fileData = fs.readFileSync(galleryFilePath, "utf-8");
      return JSON.parse(fileData);
    }
  } catch (e) {
    console.error("Error getting gallery images:", e);
  }
  return [];
}

export async function uploadImage(formData: FormData) {
  try {
    await requireAdmin();
    const title = formData.get("title") as string;
    const file = formData.get("file") as File;

    if (!title || !file || file.size === 0) {
      return { error: "Title and image file are required." };
    }

    const rawExt = (file.name.split(".").pop() || "").toLowerCase();
    if (!ALLOWED_IMAGE_EXTENSIONS.has(rawExt)) {
      return { error: "Unsupported image format." };
    }
    const fileName = `${Date.now()}.${rawExt}`;
    const filePath = path.join(process.cwd(), "public", "gallery", fileName);

    // Save the image file
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // Read existing JSON
    let gallery: any[] = [];
    if (fs.existsSync(galleryFilePath)) {
      gallery = JSON.parse(fs.readFileSync(galleryFilePath, "utf-8"));
    }

    // Append new image
    const newImage = {
      id: Math.random().toString(36).slice(2),
      title,
      image_url: `/gallery/${fileName}`,
      created_at: new Date().toISOString(),
    };

    gallery.unshift(newImage);
    fs.writeFileSync(galleryFilePath, JSON.stringify(gallery, null, 2), "utf-8");

    revalidatePath("/gallery", "page");
    revalidatePath("/admin/gallery", "page");
    revalidateTag("gallery", "max");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to upload image to JSON:", error);
    return { error: error.message || "Failed to upload image" };
  }
}

export async function deleteImage(id: string, imageUrl: string) {
  try {
    await requireAdmin();
    // Read existing JSON
    let gallery: any[] = [];
    if (fs.existsSync(galleryFilePath)) {
      gallery = JSON.parse(fs.readFileSync(galleryFilePath, "utf-8"));
    }

    // Filter out deleted image
    const updatedGallery = gallery.filter((img: any) => img.id !== id);
    fs.writeFileSync(galleryFilePath, JSON.stringify(updatedGallery, null, 2), "utf-8");

    // Delete local file
    const fileName = imageUrl.split("/").pop();
    if (fileName) {
      const filePath = path.join(process.cwd(), "public", "gallery", fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    revalidatePath("/gallery", "page");
    revalidatePath("/admin/gallery", "page");
    revalidateTag("gallery", "max");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete image from JSON:", error);
    return { error: error.message || "Failed to delete image" };
  }
}
