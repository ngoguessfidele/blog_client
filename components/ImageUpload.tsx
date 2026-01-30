'use client';

import { useState, useRef } from 'react';
import { uploadToCloudinary } from '@/lib/cloudinary';

interface ImageUploadProps {
  onUpload: (url: string) => void;
  currentImage?: string;
}

export default function ImageUpload({ onUpload, currentImage }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    setError(null);
    setUploading(true);

    // Show local preview immediately
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    try {
      const result = await uploadToCloudinary(file);
      setPreview(result.secure_url);
      onUpload(result.secure_url);
    } catch (err: any) {
      setError(err.message || 'Failed to upload image');
      setPreview(null);
    } finally {
      setUploading(false);
      // Clean up local preview URL
      URL.revokeObjectURL(localPreview);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onUpload('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="image-upload">
      {preview ? (
        <div className="image-preview">
          <img src={preview} alt="Preview" />
          <div className="image-preview-overlay">
            {uploading ? (
              <span className="uploading-text">Uploading...</span>
            ) : (
              <button type="button" onClick={handleRemove} className="remove-image-btn">
                Remove
              </button>
            )}
          </div>
        </div>
      ) : (
        <label className="image-upload-label">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            disabled={uploading}
            className="image-upload-input"
          />
          <div className="image-upload-placeholder">
            <span className="upload-icon">📷</span>
            <span>Click to upload an image</span>
            <span className="upload-hint">Max 5MB • JPG, PNG, GIF</span>
          </div>
        </label>
      )}
      {error && <p className="image-upload-error">{error}</p>}
    </div>
  );
}
