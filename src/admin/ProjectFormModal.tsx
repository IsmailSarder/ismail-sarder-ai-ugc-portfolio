import React, { useState, useRef, useEffect } from 'react';
import { PortfolioProject, STORAGE_BUCKETS } from '../lib/supabase.ts';
import { portfolioService } from '../lib/portfolioService.ts';
import {
  ASPECT_RATIO_OPTIONS,
  StandardAspectRatio,
  calculateDetectedRatio,
  extractVideoDimensions,
  normalizeAspectRatio,
} from '../lib/videoAspectRatios.ts';
import { validateMediaFile, sanitizeHttpUrl } from '../lib/security.ts';
import { X, Upload, Video, Image as ImageIcon, AlertCircle, Check } from 'lucide-react';

interface ProjectFormModalProps {
  project?: PortfolioProject | null;
  onClose: () => void;
  onSaved: () => void;
}

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  project,
  onClose,
  onSaved,
}) => {
  const isEditing = Boolean(project);

  const categories = [
    'AI UGC Ads',
    'AI Video Ads',
    'CGI Product Ads',
    'Product Commercials',
    '3D Product Animation',
    'Beauty & Skincare',
    'Fashion & Lifestyle',
    'Gadgets & Technology',
    'Product Demonstration',
  ];

  // Form State
  const [title, setTitle] = useState(project?.title || '');
  const [description, setDescription] = useState(project?.description || '');
  const [category, setCategory] = useState(project?.category || 'AI UGC Ads');
  const [brandName, setBrandName] = useState(project?.brand_name || '');
  const [duration, setDuration] = useState(project?.duration || '0:30');
  const [displayOrder, setDisplayOrder] = useState<number>(project?.display_order || 0);
  const [isFeatured, setIsFeatured] = useState<boolean>(project?.is_featured || false);
  const [isPublished, setIsPublished] = useState<boolean>(
    project ? project.is_published : true
  );
  const [aspectRatio, setAspectRatio] = useState<StandardAspectRatio>(() =>
    normalizeAspectRatio(project?.aspect_ratio, project?.video_width, project?.video_height)
  );
  const [hasManuallySelectedRatio, setHasManuallySelectedRatio] = useState<boolean>(
    Boolean(project?.aspect_ratio)
  );
  const [videoWidth, setVideoWidth] = useState<number | undefined>(project?.video_width);
  const [videoHeight, setVideoHeight] = useState<number | undefined>(project?.video_height);
  const [videoMimeType, setVideoMimeType] = useState<string>(
    project?.video_mime_type || 'video/mp4'
  );

  // Automatically load previously saved ratio & fields when editing a project
  useEffect(() => {
    setAspectRatio(
      normalizeAspectRatio(project?.aspect_ratio, project?.video_width, project?.video_height)
    );
    setHasManuallySelectedRatio(Boolean(project?.aspect_ratio));
    setVideoWidth(project?.video_width);
    setVideoHeight(project?.video_height);
  }, [project]);

  // File Upload State
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const [existingVideoUrl] = useState(project?.video_url || '');
  const [existingThumbnailUrl] = useState(project?.thumbnail_url || '');

  // Preview State
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [thumbnailPreviewUrl, setThumbnailPreviewUrl] = useState<string | null>(null);

  // Upload Progress & Errors
  const [isSaving, setIsSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);

  const handleVideoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = await validateMediaFile(file, 'video', 150 * 1024 * 1024);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please select a valid MP4, WebM, or MOV video file.');
      if (videoInputRef.current) videoInputRef.current.value = '';
      return;
    }

    setErrorMessage(null);
    setVideoFile(file);
    const objectUrl = URL.createObjectURL(file);
    setVideoPreviewUrl(objectUrl);

    try {
      const meta = await extractVideoDimensions(file);
      setVideoWidth(meta.width);
      setVideoHeight(meta.height);
      setVideoMimeType(meta.mimeType || 'video/mp4');
      if (meta.duration && isFinite(meta.duration)) {
        const mins = Math.floor(meta.duration / 60);
        const secs = Math.round(meta.duration % 60);
        setDuration(`${mins}:${secs < 10 ? '0' : ''}${secs}`);
      }
      if (!hasManuallySelectedRatio) {
        const detected = calculateDetectedRatio(meta.width, meta.height);
        setAspectRatio(detected.closestOption);
      }
    } catch {
      // Retain graceful default 9:16 if metadata cannot be read
    }
  };

  const handleThumbnailSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = await validateMediaFile(file, 'image', 15 * 1024 * 1024);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please select a valid JPG, PNG, or WebP image file.');
      if (thumbnailInputRef.current) thumbnailInputRef.current.value = '';
      return;
    }

    setErrorMessage(null);
    setThumbnailFile(file);
    const objectUrl = URL.createObjectURL(file);
    setThumbnailPreviewUrl(objectUrl);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!title.trim()) {
      setErrorMessage('Project title is required.');
      return;
    }

    if (!isEditing && !videoFile && !existingVideoUrl) {
      setErrorMessage('Please upload a video file for this project.');
      return;
    }

    if (!isEditing && !thumbnailFile && !existingThumbnailUrl) {
      setErrorMessage('Please upload a thumbnail image.');
      return;
    }

    setIsSaving(true);

    try {
      let finalVideoUrl = existingVideoUrl;
      let finalVideoPath = project?.video_path || '';
      let finalThumbnailUrl = existingThumbnailUrl;
      let finalThumbnailPath = project?.thumbnail_path || '';

      // 1. Upload Video if selected
      if (videoFile) {
        setUploadStatus('Uploading video to Supabase Storage...');
        const { path, publicUrl, error } = await portfolioService.uploadFile(
          STORAGE_BUCKETS.VIDEOS,
          videoFile,
          'videos'
        );

        if (error) {
          throw new Error(`Video upload failed: ${error.message}. Please verify the 'portfolio-videos' bucket exists in Supabase Storage.`);
        }

        // If replacing an old video, delete old file to prevent orphaned storage
        if (project?.video_path && project.video_path !== path) {
          await portfolioService.deleteFile(STORAGE_BUCKETS.VIDEOS, project.video_path);
        }

        finalVideoUrl = publicUrl;
        finalVideoPath = path;
      }

      // 2. Upload Thumbnail if selected
      if (thumbnailFile) {
        setUploadStatus('Uploading thumbnail to Supabase Storage...');
        const { path, publicUrl, error } = await portfolioService.uploadFile(
          STORAGE_BUCKETS.THUMBNAILS,
          thumbnailFile,
          'thumbnails'
        );

        if (error) {
          throw new Error(`Thumbnail upload failed: ${error.message}. Please verify the 'portfolio-thumbnails' bucket exists in Supabase Storage.`);
        }

        // If replacing an old thumbnail, delete old file
        if (project?.thumbnail_path && project.thumbnail_path !== path) {
          await portfolioService.deleteFile(STORAGE_BUCKETS.THUMBNAILS, project.thumbnail_path);
        }

        finalThumbnailUrl = publicUrl;
        finalThumbnailPath = path;
      }

      // 3. Save to Database
      setUploadStatus('Saving project record to database...');

      const selectedRatioMeta = ASPECT_RATIO_OPTIONS.find((opt) => opt.value === aspectRatio);
      const effectiveAspectRatio: StandardAspectRatio = normalizeAspectRatio(aspectRatio);

      const payload = {
        title: title.trim(),
        description: description.trim(),
        category,
        brand_name: brandName.trim(),
        duration: duration.trim() || '0:30',
        format: selectedRatioMeta?.shortLabel || '9:16 Vertical',
        aspect_ratio: effectiveAspectRatio,
        video_width: videoWidth,
        video_height: videoHeight,
        video_mime_type: videoMimeType,
        video_url: finalVideoUrl,
        video_path: finalVideoPath,
        thumbnail_url: finalThumbnailUrl,
        thumbnail_path: finalThumbnailPath,
        is_featured: isFeatured,
        is_published: isPublished,
        display_order: Number(displayOrder) || 0,
      };

      if (isEditing && project) {
        const { error } = await portfolioService.updateProject(project.id, payload);
        if (error) throw error;
      } else {
        const { error } = await portfolioService.createProject(payload);
        if (error) throw error;
      }

      setIsSaving(false);
      onSaved();
    } catch (err: any) {
      setIsSaving(false);
      setErrorMessage(err.message || 'Failed to save project. Please verify Supabase tables and RLS permissions.');
    }
  };

  const detectedMatch =
    videoWidth && videoHeight ? calculateDetectedRatio(videoWidth, videoHeight) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-3xl bg-[#111514] border border-[#2A332B] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A332B] bg-[#090A0B]/80 shrink-0">
          <div>
            <h2 className="text-lg font-bold font-heading text-[#F5F5F0]">
              {isEditing ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
            </h2>
            <p className="text-xs text-[#A0A89F] mt-0.5">
              Upload video and thumbnail directly to Supabase Storage & publish to live portfolio.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="p-2 text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {errorMessage && (
            <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold block">Action Error:</span>
                <p className="leading-relaxed">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Title & Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
                Project Title <span className="text-[#C7F36B]">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Aurelia Botanica — Dewy Skin Viral Hook"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
                Brand / Client Name (Optional)
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Aurelia Skincare"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
              />
            </div>
          </div>

          {/* Category & Duration & Display Order */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
                Category <span className="text-[#C7F36B]">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
                Video Duration
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="0:28"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
              />
            </div>
          </div>

          {/* Professional Visual Video Aspect Ratio Selector */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-medium text-[#F5F5F0]">
                Video Aspect Ratio <span className="text-[#C7F36B]">*</span>
              </label>

              <div className="flex items-center gap-2 text-[11px] font-mono text-[#A0A89F]">
                {detectedMatch ? (
                  <>
                    <span>
                      Detected: <strong className="text-[#F5F5F0]">{detectedMatch.label}</strong>
                    </span>
                    {detectedMatch.closestOption !== aspectRatio && (
                      <button
                        type="button"
                        onClick={() => {
                          setAspectRatio(detectedMatch.closestOption);
                          setHasManuallySelectedRatio(true);
                        }}
                        className="px-2 py-0.5 rounded bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30 hover:bg-[#C7F36B]/25 transition-colors cursor-pointer"
                      >
                        Use {detectedMatch.closestOption}
                      </button>
                    )}
                  </>
                ) : (
                  <span>
                    Active Frame: <strong className="text-[#C7F36B]">{aspectRatio}</strong> (Default 9:16)
                  </span>
                )}
              </div>
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
              role="radiogroup"
              aria-label="Video Aspect Ratio"
            >
              {ASPECT_RATIO_OPTIONS.map((opt) => {
                const isSelected = aspectRatio === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setAspectRatio(opt.value);
                      setHasManuallySelectedRatio(true);
                    }}
                    className={`relative p-3 rounded-xl border text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-between gap-2 min-h-[104px] ${
                      isSelected
                        ? 'bg-[#C7F36B]/10 border-[#C7F36B] shadow-md shadow-[#C7F36B]/10'
                        : 'bg-[#171C19] border-[#2A332B] hover:border-[#A0A89F]/50 hover:bg-[#1c221e]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#C7F36B] text-[#090A0B] flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}

                    {/* Proportional Visual Frame Preview */}
                    <div className="h-11 w-full flex items-center justify-center">
                      <div
                        style={{
                          width: `${opt.previewWidthPx}px`,
                          height: `${opt.previewHeightPx}px`,
                        }}
                        className={`rounded-[3px] border-2 transition-colors flex items-center justify-center ${
                          isSelected
                            ? 'border-[#C7F36B] bg-[#C7F36B]/20'
                            : 'border-[#A0A89F]/60 bg-[#090A0B]'
                        }`}
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-[#C7F36B]' : 'bg-[#A0A89F]/40'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <span
                        className={`block text-xs font-mono font-bold ${
                          isSelected ? 'text-[#C7F36B]' : 'text-[#F5F5F0]'
                        }`}
                      >
                        {opt.value}
                      </span>
                      <span className="block text-[10px] text-[#A0A89F] leading-tight">
                        {opt.orientation}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-[#F5F5F0] mb-1.5">
              Project Description & Hook Notes
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the creative angle, target audience, and psychological hook strategy..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B] resize-none"
            />
          </div>

          {/* Media Uploads Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            
            {/* Video File Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#F5F5F0]">
                Upload Video File (MP4, WebM, MOV) {!isEditing && <span className="text-[#C7F36B]">*</span>}
              </label>

              <div
                onClick={() => videoInputRef.current?.click()}
                className="border-2 border-dashed border-[#2A332B] hover:border-[#C7F36B] bg-[#171C19] rounded-xl p-4 text-center cursor-pointer transition-colors space-y-2"
              >
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,.mov"
                  className="hidden"
                  onChange={handleVideoSelect}
                />

                {videoPreviewUrl || existingVideoUrl ? (
                  <div className="space-y-2">
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{ aspectRatio: aspectRatio.replace(':', '/') }}
                      className="relative max-h-[210px] max-w-full mx-auto rounded-lg overflow-hidden bg-black border border-[#2A332B] flex items-center justify-center"
                    >
                      <video
                        src={
                          sanitizeHttpUrl(videoPreviewUrl || existingVideoUrl, {
                            allowRelative: true,
                            allowBlob: true,
                          }) || undefined
                        }
                        controls
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-[11px] text-[#C7F36B] block">
                      {videoFile
                        ? `Selected: ${videoFile.name} (${aspectRatio})`
                        : `Current video loaded (${aspectRatio} · Click box to replace)`}
                    </span>
                  </div>
                ) : (
                  <div className="py-6 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#111514] text-[#A0A89F] flex items-center justify-center mx-auto border border-[#2A332B]">
                      <Video className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[#F5F5F0] font-medium">Click to select video</p>
                    <p className="text-[10px] text-[#A0A89F]">Max 150MB · Displays uncropped with object-contain</p>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Image Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#F5F5F0]">
                Upload Thumbnail Image {!isEditing && <span className="text-[#C7F36B]">*</span>}
              </label>

              <div
                onClick={() => thumbnailInputRef.current?.click()}
                className="border-2 border-dashed border-[#2A332B] hover:border-[#C7F36B] bg-[#171C19] rounded-xl p-4 text-center cursor-pointer transition-colors space-y-2"
              >
                <input
                  ref={thumbnailInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleThumbnailSelect}
                />

                {thumbnailPreviewUrl || existingThumbnailUrl ? (
                  <div className="space-y-2">
                    <div className="relative aspect-[4/3] max-w-[200px] mx-auto rounded-lg overflow-hidden bg-black border border-[#2A332B]">
                      <img
                        src={
                          sanitizeHttpUrl(thumbnailPreviewUrl || existingThumbnailUrl, {
                            allowRelative: true,
                            allowBlob: true,
                          }) || undefined
                        }
                        alt="Thumbnail preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[11px] text-[#C7F36B] block">
                      {thumbnailFile ? `Selected: ${thumbnailFile.name}` : 'Current thumbnail loaded (Click to replace)'}
                    </span>
                  </div>
                ) : (
                  <div className="py-6 space-y-2">
                    <div className="w-10 h-10 rounded-full bg-[#111514] text-[#A0A89F] flex items-center justify-center mx-auto border border-[#2A332B]">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <p className="text-xs text-[#F5F5F0] font-medium">Click to select image</p>
                    <p className="text-[10px] text-[#A0A89F]">JPG, PNG, WebP · Max 15MB</p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Toggle Switches */}
          <div className="pt-4 border-t border-[#2A332B] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 rounded text-[#C7F36B] accent-[#C7F36B]"
                />
                <span className="text-xs text-[#F5F5F0] font-medium">
                  Publish to Live Portfolio
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-4 h-4 rounded text-[#C7F36B] accent-[#C7F36B]"
                />
                <span className="text-xs text-[#F5F5F0] font-medium">
                  Mark as Featured Concept
                </span>
              </label>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-[#2A332B] flex items-center justify-between">
            <span className="text-[11px] text-[#A0A89F]">
              {isSaving && uploadStatus ? uploadStatus : 'All media uploaded securely to Supabase Storage'}
            </span>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={isSaving}
                className="px-4 py-2 text-xs font-semibold text-[#A0A89F] hover:text-[#F5F5F0] rounded-md transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2.5 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 min-h-[38px]"
              >
                {isSaving ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#090A0B] border-t-transparent rounded-full animate-spin" />
                    <span>Saving Project...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isEditing ? 'Save Changes' : 'Publish Project'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
