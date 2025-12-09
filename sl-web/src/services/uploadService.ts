/// sl-web/src/services/uploadService.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface UploadResponse {
  url: string;
}

export interface MultipleUploadResponse {
  images: UploadResponse[];
}

// Upload single image
export const uploadImage = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append("image", file);

  const token = sessionStorage.getItem("adminToken");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await axios.post<UploadResponse>(
    `${API_URL}/api/upload/image`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

// Upload multiple images
export const uploadMultipleImages = async (
  files: File[],
): Promise<UploadResponse[]> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("images", file);
  });

  const token = sessionStorage.getItem("adminToken");
  if (!token) {
    throw new Error("Authentication required");
  }

  const response = await axios.post<MultipleUploadResponse>(
    `${API_URL}/api/upload/images`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.images;
};

export const deleteImageFromCloudinary = async (imageUrl: string): Promise<void> => {
  const token = sessionStorage.getItem("adminToken");
  if (!token) {
    throw new Error("Authentication required");
  }

  await axios.delete(`${API_URL}/api/upload/image`, {
    headers: {Authorization: `Bearer ${token}`},
    data: {imageUrl},
  });
};

