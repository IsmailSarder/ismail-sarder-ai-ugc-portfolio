import { _ as getSupabaseSetupSql, a as calculateDetectedRatio, c as getPresentationAspectRatio, d as useProfile, f as useAuth, g as isSupabaseConfigured, h as activeSupabaseUrl, i as ASPECT_RATIO_OPTIONS, introVideoService, m as STORAGE_BUCKETS, n as DEFAULT_INTRO_VIDEO_SETTINGS, o as extractVideoDimensions, p as BUCKET_PROFILE_IMAGES, portfolioService, s as getModalContainerMaxWidthClass, t as IntroVideoPlayer, u as normalizeAspectRatio, v as Logo } from "../entry-server.mjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { AlertCircle, ArrowDown, ArrowUp, Camera, Check, Copy, Database, Edit, ExternalLink, Eye, EyeOff, Film, FolderKanban, Image as Image$1, LayoutDashboard, Link, LogOut, MessageSquare, Move, Play, PlusCircle, RefreshCw, RotateCcw, RotateCw, Save, Search, Settings, Sparkles, Star, Trash2, Upload, Video, X, ZoomIn, ZoomOut } from "lucide-react";
// src/admin/ProjectFormModal.tsx
var ProjectFormModal = ({ project, onClose, onSaved }) => {
	const isEditing = Boolean(project);
	const categories = [
		"AI UGC Ads",
		"AI Video Ads",
		"CGI Product Ads",
		"Product Commercials",
		"3D Product Animation",
		"Beauty & Skincare",
		"Fashion & Lifestyle",
		"Gadgets & Technology",
		"Product Demonstration"
	];
	const [title, setTitle] = useState(project?.title || "");
	const [description, setDescription] = useState(project?.description || "");
	const [category, setCategory] = useState(project?.category || "AI UGC Ads");
	const [brandName, setBrandName] = useState(project?.brand_name || "");
	const [duration, setDuration] = useState(project?.duration || "0:30");
	const [displayOrder, setDisplayOrder] = useState(project?.display_order || 0);
	const [isFeatured, setIsFeatured] = useState(project?.is_featured || false);
	const [isPublished, setIsPublished] = useState(project ? project.is_published : true);
	const [aspectRatio, setAspectRatio] = useState(() => normalizeAspectRatio(project?.aspect_ratio, project?.video_width, project?.video_height));
	const [hasManuallySelectedRatio, setHasManuallySelectedRatio] = useState(Boolean(project?.aspect_ratio));
	const [videoWidth, setVideoWidth] = useState(project?.video_width);
	const [videoHeight, setVideoHeight] = useState(project?.video_height);
	const [videoMimeType, setVideoMimeType] = useState(project?.video_mime_type || "video/mp4");
	useEffect(() => {
		setAspectRatio(normalizeAspectRatio(project?.aspect_ratio, project?.video_width, project?.video_height));
		setHasManuallySelectedRatio(Boolean(project?.aspect_ratio));
		setVideoWidth(project?.video_width);
		setVideoHeight(project?.video_height);
	}, [project]);
	const [videoFile, setVideoFile] = useState(null);
	const [thumbnailFile, setThumbnailFile] = useState(null);
	const [existingVideoUrl] = useState(project?.video_url || "");
	const [existingThumbnailUrl] = useState(project?.thumbnail_url || "");
	const [videoPreviewUrl, setVideoPreviewUrl] = useState(null);
	const [thumbnailPreviewUrl, setThumbnailPreviewUrl] = useState(null);
	const [isSaving, setIsSaving] = useState(false);
	const [uploadStatus, setUploadStatus] = useState("");
	const [errorMessage, setErrorMessage] = useState(null);
	const videoInputRef = useRef(null);
	const thumbnailInputRef = useRef(null);
	const handleVideoSelect = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"video/mp4",
			"video/webm",
			"video/quicktime",
			"video/mov"
		].includes(file.type) && !file.name.match(/\.(mp4|webm|mov)$/i)) {
			setErrorMessage("Please select a valid MP4, WebM, or MOV video file.");
			return;
		}
		if (file.size > 157286400) {
			setErrorMessage("Video size exceeds 150MB limit.");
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
			setVideoMimeType(meta.mimeType || "video/mp4");
			if (meta.duration && isFinite(meta.duration)) {
				const mins = Math.floor(meta.duration / 60);
				const secs = Math.round(meta.duration % 60);
				setDuration(`${mins}:${secs < 10 ? "0" : ""}${secs}`);
			}
			if (!hasManuallySelectedRatio) {
				const detected = calculateDetectedRatio(meta.width, meta.height);
				setAspectRatio(detected.closestOption);
			}
		} catch {}
	};
	const handleThumbnailSelect = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp",
			"image/jpg"
		].includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp)$/i)) {
			setErrorMessage("Please select a JPG, PNG, or WebP image file.");
			return;
		}
		if (file.size > 15728640) {
			setErrorMessage("Thumbnail size exceeds 15MB limit.");
			return;
		}
		setErrorMessage(null);
		setThumbnailFile(file);
		const objectUrl = URL.createObjectURL(file);
		setThumbnailPreviewUrl(objectUrl);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMessage(null);
		if (!title.trim()) {
			setErrorMessage("Project title is required.");
			return;
		}
		if (!isEditing && !videoFile && !existingVideoUrl) {
			setErrorMessage("Please upload a video file for this project.");
			return;
		}
		if (!isEditing && !thumbnailFile && !existingThumbnailUrl) {
			setErrorMessage("Please upload a thumbnail image.");
			return;
		}
		setIsSaving(true);
		try {
			let finalVideoUrl = existingVideoUrl;
			let finalVideoPath = project?.video_path || "";
			let finalThumbnailUrl = existingThumbnailUrl;
			let finalThumbnailPath = project?.thumbnail_path || "";
			if (videoFile) {
				setUploadStatus("Uploading video to Supabase Storage...");
				const { path, publicUrl, error } = await portfolioService.uploadFile(STORAGE_BUCKETS.VIDEOS, videoFile, "videos");
				if (error) throw new Error(`Video upload failed: ${error.message}. Please verify the 'portfolio-videos' bucket exists in Supabase Storage.`);
				if (project?.video_path && project.video_path !== path) await portfolioService.deleteFile(STORAGE_BUCKETS.VIDEOS, project.video_path);
				finalVideoUrl = publicUrl;
				finalVideoPath = path;
			}
			if (thumbnailFile) {
				setUploadStatus("Uploading thumbnail to Supabase Storage...");
				const { path, publicUrl, error } = await portfolioService.uploadFile(STORAGE_BUCKETS.THUMBNAILS, thumbnailFile, "thumbnails");
				if (error) throw new Error(`Thumbnail upload failed: ${error.message}. Please verify the 'portfolio-thumbnails' bucket exists in Supabase Storage.`);
				if (project?.thumbnail_path && project.thumbnail_path !== path) await portfolioService.deleteFile(STORAGE_BUCKETS.THUMBNAILS, project.thumbnail_path);
				finalThumbnailUrl = publicUrl;
				finalThumbnailPath = path;
			}
			setUploadStatus("Saving project record to database...");
			const selectedRatioMeta = ASPECT_RATIO_OPTIONS.find((opt) => opt.value === aspectRatio);
			const effectiveAspectRatio = normalizeAspectRatio(aspectRatio);
			const payload = {
				title: title.trim(),
				description: description.trim(),
				category,
				brand_name: brandName.trim(),
				duration: duration.trim() || "0:30",
				format: selectedRatioMeta?.shortLabel || "9:16 Vertical",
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
				display_order: Number(displayOrder) || 0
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
		} catch (err) {
			setIsSaving(false);
			setErrorMessage(err.message || "Failed to save project. Please verify Supabase tables and RLS permissions.");
		}
	};
	const detectedMatch = videoWidth && videoHeight ? calculateDetectedRatio(videoWidth, videoHeight) : null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in",
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative w-full max-w-3xl bg-[#111514] border border-[#2A332B] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between px-6 py-4 border-b border-[#2A332B] bg-[#090A0B]/80 shrink-0",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-lg font-bold font-heading text-[#F5F5F0]",
					children: isEditing ? "Edit Portfolio Project" : "Add New Portfolio Project"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-[#A0A89F] mt-0.5",
					children: "Upload video and thumbnail directly to Supabase Storage & publish to live portfolio."
				})] }), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onClose,
					disabled: isSaving,
					className: "p-2 text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19] rounded-md transition-colors cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "p-6 overflow-y-auto space-y-6 flex-1 text-xs",
				children: [
					errorMessage && /* @__PURE__ */ jsxs("div", {
						className: "p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start gap-2.5",
						children: [/* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-semibold block",
								children: "Action Error:"
							}), /* @__PURE__ */ jsx("p", {
								className: "leading-relaxed",
								children: errorMessage
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
							className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
							children: ["Project Title ", /* @__PURE__ */ jsx("span", {
								className: "text-[#C7F36B]",
								children: "*"
							})]
						}), /* @__PURE__ */ jsx("input", {
							type: "text",
							required: true,
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: "Aurelia Botanica — Dewy Skin Viral Hook",
							className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
						})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
							children: "Brand / Client Name (Optional)"
						}), /* @__PURE__ */ jsx("input", {
							type: "text",
							value: brandName,
							onChange: (e) => setBrandName(e.target.value),
							placeholder: "Aurelia Skincare",
							className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
						})] })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
								className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
								children: ["Category ", /* @__PURE__ */ jsx("span", {
									className: "text-[#C7F36B]",
									children: "*"
								})]
							}), /* @__PURE__ */ jsx("select", {
								value: category,
								onChange: (e) => setCategory(e.target.value),
								className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]",
								children: categories.map((cat) => /* @__PURE__ */ jsx("option", {
									value: cat,
									children: cat
								}, cat))
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
								children: "Video Duration"
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								value: duration,
								onChange: (e) => setDuration(e.target.value),
								placeholder: "0:28",
								className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
								children: "Display Order"
							}), /* @__PURE__ */ jsx("input", {
								type: "number",
								value: displayOrder,
								onChange: (e) => setDisplayOrder(parseInt(e.target.value) || 0),
								className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
							})] })
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "block text-xs font-medium text-[#F5F5F0]",
								children: ["Video Aspect Ratio ", /* @__PURE__ */ jsx("span", {
									className: "text-[#C7F36B]",
									children: "*"
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "flex items-center gap-2 text-[11px] font-mono text-[#A0A89F]",
								children: detectedMatch ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("span", { children: ["Detected: ", /* @__PURE__ */ jsx("strong", {
									className: "text-[#F5F5F0]",
									children: detectedMatch.label
								})] }), detectedMatch.closestOption !== aspectRatio && /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => {
										setAspectRatio(detectedMatch.closestOption);
										setHasManuallySelectedRatio(true);
									},
									className: "px-2 py-0.5 rounded bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30 hover:bg-[#C7F36B]/25 transition-colors cursor-pointer",
									children: ["Use ", detectedMatch.closestOption]
								})] }) : /* @__PURE__ */ jsxs("span", { children: [
									"Active Frame: ",
									/* @__PURE__ */ jsx("strong", {
										className: "text-[#C7F36B]",
										children: aspectRatio
									}),
									" (Default 9:16)"
								] })
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5",
							role: "radiogroup",
							"aria-label": "Video Aspect Ratio",
							children: ASPECT_RATIO_OPTIONS.map((opt) => {
								const isSelected = aspectRatio === opt.value;
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									role: "radio",
									"aria-checked": isSelected,
									onClick: () => {
										setAspectRatio(opt.value);
										setHasManuallySelectedRatio(true);
									},
									className: `relative p-3 rounded-xl border text-center transition-all duration-150 cursor-pointer flex flex-col items-center justify-between gap-2 min-h-[104px] ${isSelected ? "bg-[#C7F36B]/10 border-[#C7F36B] shadow-md shadow-[#C7F36B]/10" : "bg-[#171C19] border-[#2A332B] hover:border-[#A0A89F]/50 hover:bg-[#1c221e]"}`,
									children: [
										isSelected && /* @__PURE__ */ jsx("span", {
											className: "absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#C7F36B] text-[#090A0B] flex items-center justify-center",
											children: /* @__PURE__ */ jsx(Check, { className: "w-2.5 h-2.5 stroke-[3]" })
										}),
										/* @__PURE__ */ jsx("div", {
											className: "h-11 w-full flex items-center justify-center",
											children: /* @__PURE__ */ jsx("div", {
												style: {
													width: `${opt.previewWidthPx}px`,
													height: `${opt.previewHeightPx}px`
												},
												className: `rounded-[3px] border-2 transition-colors flex items-center justify-center ${isSelected ? "border-[#C7F36B] bg-[#C7F36B]/20" : "border-[#A0A89F]/60 bg-[#090A0B]"}`,
												children: /* @__PURE__ */ jsx("div", { className: `w-1.5 h-1.5 rounded-full ${isSelected ? "bg-[#C7F36B]" : "bg-[#A0A89F]/40"}` })
											})
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-0.5",
											children: [/* @__PURE__ */ jsx("span", {
												className: `block text-xs font-mono font-bold ${isSelected ? "text-[#C7F36B]" : "text-[#F5F5F0]"}`,
												children: opt.value
											}), /* @__PURE__ */ jsx("span", {
												className: "block text-[10px] text-[#A0A89F] leading-tight",
												children: opt.orientation
											})]
										})
									]
								}, opt.value);
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
						children: "Project Description & Hook Notes"
					}), /* @__PURE__ */ jsx("textarea", {
						rows: 3,
						value: description,
						onChange: (e) => setDescription(e.target.value),
						placeholder: "Describe the creative angle, target audience, and psychological hook strategy...",
						className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B] resize-none"
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "block text-xs font-medium text-[#F5F5F0]",
								children: ["Upload Video File (MP4, WebM, MOV) ", !isEditing && /* @__PURE__ */ jsx("span", {
									className: "text-[#C7F36B]",
									children: "*"
								})]
							}), /* @__PURE__ */ jsxs("div", {
								onClick: () => videoInputRef.current?.click(),
								className: "border-2 border-dashed border-[#2A332B] hover:border-[#C7F36B] bg-[#171C19] rounded-xl p-4 text-center cursor-pointer transition-colors space-y-2",
								children: [/* @__PURE__ */ jsx("input", {
									ref: videoInputRef,
									type: "file",
									accept: "video/mp4,video/webm,video/quicktime,.mov",
									className: "hidden",
									onChange: handleVideoSelect
								}), videoPreviewUrl || existingVideoUrl ? /* @__PURE__ */ jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ jsx("div", {
										onClick: (e) => e.stopPropagation(),
										style: { aspectRatio: aspectRatio.replace(":", "/") },
										className: "relative max-h-[210px] max-w-full mx-auto rounded-lg overflow-hidden bg-black border border-[#2A332B] flex items-center justify-center",
										children: /* @__PURE__ */ jsx("video", {
											src: videoPreviewUrl || existingVideoUrl,
											controls: true,
											className: "w-full h-full object-contain"
										})
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-[#C7F36B] block",
										children: videoFile ? `Selected: ${videoFile.name} (${aspectRatio})` : `Current video loaded (${aspectRatio} · Click box to replace)`
									})]
								}) : /* @__PURE__ */ jsxs("div", {
									className: "py-6 space-y-2",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "w-10 h-10 rounded-full bg-[#111514] text-[#A0A89F] flex items-center justify-center mx-auto border border-[#2A332B]",
											children: /* @__PURE__ */ jsx(Video, { className: "w-5 h-5" })
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs text-[#F5F5F0] font-medium",
											children: "Click to select video"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[10px] text-[#A0A89F]",
											children: "Max 150MB · Displays uncropped with object-contain"
										})
									]
								})]
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "block text-xs font-medium text-[#F5F5F0]",
								children: ["Upload Thumbnail Image ", !isEditing && /* @__PURE__ */ jsx("span", {
									className: "text-[#C7F36B]",
									children: "*"
								})]
							}), /* @__PURE__ */ jsxs("div", {
								onClick: () => thumbnailInputRef.current?.click(),
								className: "border-2 border-dashed border-[#2A332B] hover:border-[#C7F36B] bg-[#171C19] rounded-xl p-4 text-center cursor-pointer transition-colors space-y-2",
								children: [/* @__PURE__ */ jsx("input", {
									ref: thumbnailInputRef,
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									className: "hidden",
									onChange: handleThumbnailSelect
								}), thumbnailPreviewUrl || existingThumbnailUrl ? /* @__PURE__ */ jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ jsx("div", {
										className: "relative aspect-[4/3] max-w-[200px] mx-auto rounded-lg overflow-hidden bg-black border border-[#2A332B]",
										children: /* @__PURE__ */ jsx("img", {
											src: thumbnailPreviewUrl || existingThumbnailUrl,
											alt: "Thumbnail preview",
											className: "w-full h-full object-cover"
										})
									}), /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-[#C7F36B] block",
										children: thumbnailFile ? `Selected: ${thumbnailFile.name}` : "Current thumbnail loaded (Click to replace)"
									})]
								}) : /* @__PURE__ */ jsxs("div", {
									className: "py-6 space-y-2",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "w-10 h-10 rounded-full bg-[#111514] text-[#A0A89F] flex items-center justify-center mx-auto border border-[#2A332B]",
											children: /* @__PURE__ */ jsx(Image$1, { className: "w-5 h-5" })
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs text-[#F5F5F0] font-medium",
											children: "Click to select image"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[10px] text-[#A0A89F]",
											children: "JPG, PNG, WebP · Max 15MB"
										})
									]
								})]
							})]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "pt-4 border-t border-[#2A332B] flex flex-wrap items-center justify-between gap-4",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-6",
							children: [/* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: isPublished,
									onChange: (e) => setIsPublished(e.target.checked),
									className: "w-4 h-4 rounded text-[#C7F36B] accent-[#C7F36B]"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs text-[#F5F5F0] font-medium",
									children: "Publish to Live Portfolio"
								})]
							}), /* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-2 cursor-pointer",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: isFeatured,
									onChange: (e) => setIsFeatured(e.target.checked),
									className: "w-4 h-4 rounded text-[#C7F36B] accent-[#C7F36B]"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-xs text-[#F5F5F0] font-medium",
									children: "Mark as Featured Concept"
								})]
							})]
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pt-4 border-t border-[#2A332B] flex items-center justify-between",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-[11px] text-[#A0A89F]",
							children: isSaving && uploadStatus ? uploadStatus : "All media uploaded securely to Supabase Storage"
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: onClose,
								disabled: isSaving,
								className: "px-4 py-2 text-xs font-semibold text-[#A0A89F] hover:text-[#F5F5F0] rounded-md transition-colors cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ jsx("button", {
								type: "submit",
								disabled: isSaving,
								className: "px-5 py-2.5 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 min-h-[38px]",
								children: isSaving ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-[#090A0B] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Saving Project..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: isEditing ? "Save Changes" : "Publish Project" })] })
							})]
						})]
					})
				]
			})]
		})
	});
};
// src/admin/ProfilePictureManager.tsx
var ProfilePictureManager = () => {
	const { effectiveProfileImage, profileImageUrl, profileImagePath, isCustomImage, uploadProfilePicture, deleteProfilePicture, isLoading: isProfileLoading } = useProfile();
	const [selectedFile, setSelectedFile] = useState(null);
	const [rawImageSrc, setRawImageSrc] = useState(null);
	const [zoom, setZoom] = useState(1);
	const [rotation, setRotation] = useState(0);
	const [pan, setPan] = useState({
		x: 0,
		y: 0
	});
	const [isDragging, setIsDragging] = useState(false);
	const [dragStart, setDragStart] = useState({
		x: 0,
		y: 0
	});
	const [isUploading, setIsUploading] = useState(false);
	const [uploadProgress, setUploadProgress] = useState(0);
	const [statusMessage, setStatusMessage] = useState("");
	const [successMessage, setSuccessMessage] = useState(null);
	const [errorMessage, setErrorMessage] = useState(null);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const fileInputRef = useRef(null);
	const imageRef = useRef(null);
	useRef(null);
	useEffect(() => {
		if (successMessage) {
			const timer = setTimeout(() => setSuccessMessage(null), 6e3);
			return () => clearTimeout(timer);
		}
	}, [successMessage]);
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp",
			"image/jpg"
		].includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp)$/i)) {
			setErrorMessage("Please select a valid image file (JPG, PNG, or WebP).");
			return;
		}
		if (file.size > 10485760) {
			setErrorMessage("Image size exceeds 10MB. Please choose a smaller image.");
			return;
		}
		setErrorMessage(null);
		setSuccessMessage(null);
		setSelectedFile(file);
		const reader = new FileReader();
		reader.onload = (event) => {
			setRawImageSrc(event.target?.result);
			setZoom(1);
			setRotation(0);
			setPan({
				x: 0,
				y: 0
			});
		};
		reader.readAsDataURL(file);
	};
	const handleMouseDown = (e) => {
		e.preventDefault();
		setIsDragging(true);
		setDragStart({
			x: e.clientX - pan.x,
			y: e.clientY - pan.y
		});
	};
	const handleMouseMove = (e) => {
		if (!isDragging) return;
		setPan({
			x: e.clientX - dragStart.x,
			y: e.clientY - dragStart.y
		});
	};
	const handleMouseUp = () => {
		setIsDragging(false);
	};
	const handleTouchStart = (e) => {
		if (e.touches.length === 1) {
			setIsDragging(true);
			setDragStart({
				x: e.touches[0].clientX - pan.x,
				y: e.touches[0].clientY - pan.y
			});
		}
	};
	const handleTouchMove = (e) => {
		if (!isDragging || e.touches.length !== 1) return;
		setPan({
			x: e.touches[0].clientX - dragStart.x,
			y: e.touches[0].clientY - dragStart.y
		});
	};
	const handleTouchEnd = () => {
		setIsDragging(false);
	};
	const handleRotate = () => {
		setRotation((prev) => (prev + 90) % 360);
	};
	const handleResetCrop = () => {
		setZoom(1);
		setRotation(0);
		setPan({
			x: 0,
			y: 0
		});
	};
	const handleCancel = () => {
		setSelectedFile(null);
		setRawImageSrc(null);
		if (fileInputRef.current) fileInputRef.current.value = "";
	};
	const generateCroppedBlob = useCallback(async () => {
		if (!rawImageSrc || !imageRef.current) return null;
		return new Promise((resolve) => {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.onload = () => {
				const canvas = document.createElement("canvas");
				const outputSize = 800;
				canvas.width = outputSize;
				canvas.height = outputSize;
				const ctx = canvas.getContext("2d");
				if (!ctx) {
					resolve(null);
					return;
				}
				ctx.imageSmoothingEnabled = true;
				ctx.imageSmoothingQuality = "high";
				ctx.translate(outputSize / 2, outputSize / 2);
				ctx.rotate(rotation * Math.PI / 180);
				const containerSize = 280;
				const scaleFactor = outputSize / containerSize;
				const drawWidth = (img.width / img.height >= 1 ? containerSize * (img.width / img.height) : containerSize) * zoom * scaleFactor;
				const drawHeight = (img.height / img.width >= 1 ? containerSize * (img.height / img.width) : containerSize) * zoom * scaleFactor;
				const drawX = pan.x * scaleFactor - drawWidth / 2;
				const drawY = pan.y * scaleFactor - drawHeight / 2;
				ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
				canvas.toBlob((blob) => {
					resolve(blob);
				}, "image/jpeg", .92);
			};
			img.src = rawImageSrc;
		});
	}, [
		rawImageSrc,
		zoom,
		rotation,
		pan
	]);
	const handleUploadAndSave = async () => {
		if (!selectedFile || !rawImageSrc) return;
		setIsUploading(true);
		setUploadProgress(10);
		setStatusMessage("Preparing & cropping high-resolution image...");
		setErrorMessage(null);
		try {
			const croppedBlob = await generateCroppedBlob();
			if (!croppedBlob) throw new Error("Could not render cropped image canvas.");
			setStatusMessage("Uploading to Supabase Storage bucket: profile-images...");
			setUploadProgress(40);
			const result = await uploadProfilePicture(croppedBlob, (p) => {
				setUploadProgress(p);
			});
			if (!result.success) throw new Error(result.error || "Failed to upload profile picture.");
			setUploadProgress(100);
			setStatusMessage("Profile picture successfully updated!");
			setSuccessMessage("Your profile picture has been updated and is now live across the entire website!");
			setSelectedFile(null);
			setRawImageSrc(null);
			if (fileInputRef.current) fileInputRef.current.value = "";
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Upload failed";
			setErrorMessage(msg);
		} finally {
			setIsUploading(false);
		}
	};
	const handleDeletePicture = async () => {
		setIsDeleting(true);
		setErrorMessage(null);
		try {
			const result = await deleteProfilePicture();
			if (!result.success) throw new Error(result.error || "Failed to delete profile picture.");
			setShowDeleteConfirm(false);
			setSuccessMessage("Custom profile picture deleted. The website has reverted to the default studio portrait.");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Delete failed";
			setErrorMessage(msg);
		} finally {
			setIsDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-8 animate-fade-in text-xs max-w-5xl",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "bg-[#171C19] border border-[#2A332B] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-lg font-bold font-heading text-[#F5F5F0]",
							children: "Profile Picture Management"
						}), /* @__PURE__ */ jsx("span", {
							className: "text-[10px] font-mono text-[#C7F36B] bg-[#090A0B] border border-[#2A332B] px-2 py-0.5 rounded",
							children: "LIVE SYNC"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "text-[#A0A89F] leading-relaxed max-w-2xl",
						children: "Upload, crop, and manage your official studio headshot. Changes are automatically synchronized across the Homepage Hero, About Me portrait, and all client-facing sections."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "flex items-center gap-2 shrink-0",
					children: /* @__PURE__ */ jsxs("span", {
						className: "text-[11px] font-mono text-[#A0A89F] flex items-center gap-1.5 bg-[#111514] border border-[#2A332B] px-3 py-1.5 rounded-lg",
						children: [/* @__PURE__ */ jsx("span", { className: `w-2 h-2 rounded-full ${isSupabaseConfigured() ? "bg-emerald-500" : "bg-amber-500"}` }), isSupabaseConfigured() ? `Storage: ${BUCKET_PROFILE_IMAGES}` : "Local Cache Mode"]
					})
				})]
			}),
			successMessage && /* @__PURE__ */ jsxs("div", {
				className: "p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start justify-between gap-3 animate-fade-in",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ jsx("span", {
						className: "font-medium",
						children: successMessage
					})]
				}), /* @__PURE__ */ jsx("button", {
					onClick: () => setSuccessMessage(null),
					className: "p-1 text-emerald-400 hover:text-emerald-200 cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
				})]
			}),
			errorMessage && /* @__PURE__ */ jsxs("div", {
				className: "p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start justify-between gap-3 animate-fade-in",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "font-semibold block",
						children: "Action Error:"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-0.5 leading-relaxed",
						children: errorMessage
					})] })]
				}), /* @__PURE__ */ jsx("button", {
					onClick: () => setErrorMessage(null),
					className: "p-1 text-rose-400 hover:text-rose-200 cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-4 space-y-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 flex flex-col items-center text-center space-y-4",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "text-[10px] font-mono uppercase tracking-wider text-[#A0A89F]",
								children: "Current Active Portrait"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative group",
								children: [/* @__PURE__ */ jsx("div", {
									className: "w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-[#2A332B] group-hover:border-[#C7F36B] transition-colors shadow-2xl bg-[#090A0B]",
									children: /* @__PURE__ */ jsx("img", {
										src: effectiveProfileImage,
										alt: "Ismail Sarder Active Profile",
										className: "w-full h-full object-cover object-top"
									})
								}), /* @__PURE__ */ jsx("div", {
									className: "absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[9px] font-mono border shadow-md font-bold uppercase tracking-wider bg-[#090A0B] text-[#C7F36B] border-[#2A332B]",
									children: isCustomImage ? "Custom Headshot" : "Default Studio Headshot"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "pt-2",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "text-sm font-bold font-heading text-[#F5F5F0]",
									children: "Ismail Sarder"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-[#A0A89F] mt-0.5",
									children: "AI UGC Ad Creator & Creative Strategist"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "w-full pt-3 border-t border-[#2A332B] text-left space-y-2 text-[11px] font-mono text-[#A0A89F]",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ jsx("span", { children: "Display Status:" }), /* @__PURE__ */ jsx("span", {
											className: "text-[#F5F5F0]",
											children: isCustomImage ? "Uploaded & Active" : "Default Asset"
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ jsx("span", { children: "Storage Bucket:" }), /* @__PURE__ */ jsx("span", {
											className: "text-[#C7F36B]",
											children: "profile-images"
										})]
									}),
									profileImagePath && /* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between truncate",
										children: [/* @__PURE__ */ jsx("span", { children: "File Path:" }), /* @__PURE__ */ jsx("span", {
											className: "text-[#F5F5F0] truncate max-w-[150px]",
											title: profileImagePath,
											children: profileImagePath
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "w-full pt-2 flex flex-col gap-2",
								children: [/* @__PURE__ */ jsxs("button", {
									onClick: () => fileInputRef.current?.click(),
									className: "w-full py-2.5 px-4 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm",
									children: [/* @__PURE__ */ jsx(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Upload New Picture" })]
								}), isCustomImage && /* @__PURE__ */ jsxs("button", {
									onClick: () => setShowDeleteConfirm(true),
									className: "w-full py-2 px-3 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/25 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer",
									children: [/* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Delete Custom Picture" })]
								})]
							}),
							/* @__PURE__ */ jsx("input", {
								type: "file",
								ref: fileInputRef,
								accept: "image/jpeg,image/png,image/webp,image/jpg",
								onChange: handleFileChange,
								className: "hidden"
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "bg-[#111514] border border-[#2A332B] rounded-xl p-4 space-y-2 text-[11px] text-[#A0A89F]",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "text-[#F5F5F0] font-semibold block flex items-center gap-1.5",
							children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-[#C7F36B]" }), "Headshot Guidelines:"]
						}), /* @__PURE__ */ jsxs("ul", {
							className: "list-disc pl-4 space-y-1",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Use high-resolution photos with good lighting." }),
								/* @__PURE__ */ jsx("li", { children: "Square or vertical composition works best." }),
								/* @__PURE__ */ jsx("li", { children: "Our built-in cropper allows zooming and repositioning before saving." }),
								/* @__PURE__ */ jsx("li", { children: "Max file size: 10MB (JPG, PNG, or WebP)." })
							]
						})]
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "lg:col-span-8",
					children: rawImageSrc ? /* @__PURE__ */ jsxs("div", {
						className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 space-y-6",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between pb-4 border-b border-[#2A332B]",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "text-sm font-bold font-heading text-[#F5F5F0]",
									children: "Crop & Reposition Image"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-[#A0A89F] mt-0.5",
									children: "Drag the image to reposition. Use the zoom slider and rotation tools to frame your portrait."
								})] }), /* @__PURE__ */ jsx("button", {
									onClick: handleCancel,
									disabled: isUploading,
									className: "p-1.5 text-[#A0A89F] hover:text-[#F5F5F0] cursor-pointer",
									title: "Cancel crop",
									children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col md:flex-row items-center justify-center gap-8 py-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: "relative",
									children: /* @__PURE__ */ jsxs("div", {
										onMouseDown: handleMouseDown,
										onMouseMove: handleMouseMove,
										onMouseUp: handleMouseUp,
										onMouseLeave: handleMouseUp,
										onTouchStart: handleTouchStart,
										onTouchMove: handleTouchMove,
										onTouchEnd: handleTouchEnd,
										className: "relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-2xl overflow-hidden bg-[#090A0B] border-2 border-dashed border-[#C7F36B]/60 cursor-grab active:cursor-grabbing select-none shadow-2xl flex items-center justify-center",
										children: [
											/* @__PURE__ */ jsx("img", {
												ref: imageRef,
												src: rawImageSrc,
												alt: "Crop Preview",
												style: {
													transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom}) rotate(${rotation}deg)`,
													transformOrigin: "center center",
													transition: isDragging ? "none" : "transform 0.1s ease-out"
												},
												className: "max-w-none pointer-events-none select-none max-h-none"
											}),
											/* @__PURE__ */ jsx("div", { className: "absolute inset-0 pointer-events-none rounded-full border-2 border-[#C7F36B] shadow-[0_0_0_9999px_rgba(9,10,11,0.65)]" }),
											/* @__PURE__ */ jsxs("div", {
												className: "absolute inset-0 pointer-events-none flex items-center justify-center opacity-30",
												children: [/* @__PURE__ */ jsx("div", { className: "w-full h-[1px] bg-white/40" }), /* @__PURE__ */ jsx("div", { className: "h-full w-[1px] bg-white/40 absolute" })]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "absolute top-2 left-2 text-[9px] font-mono bg-black/75 text-[#A0A89F] px-2 py-0.5 rounded border border-white/10 pointer-events-none flex items-center gap-1",
												children: [/* @__PURE__ */ jsx(Move, { className: "w-3 h-3 text-[#C7F36B]" }), /* @__PURE__ */ jsx("span", { children: "Drag to Reposition" })]
											})
										]
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex flex-col items-center gap-4",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-[10px] font-mono uppercase tracking-wider text-[#A0A89F]",
											children: "Live Previews"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "text-center space-y-1",
											children: [/* @__PURE__ */ jsx("div", {
												className: "w-20 h-20 rounded-full overflow-hidden border-2 border-[#C7F36B] shadow-lg bg-[#090A0B] mx-auto relative",
												children: /* @__PURE__ */ jsx("img", {
													src: rawImageSrc,
													alt: "Circle preview",
													style: {
														transform: `translate(${pan.x * .25}px, ${pan.y * .25}px) scale(${zoom}) rotate(${rotation}deg)`,
														transformOrigin: "center center"
													},
													className: "max-w-none w-[80px] h-[80px] object-cover pointer-events-none"
												})
											}), /* @__PURE__ */ jsx("span", {
												className: "text-[9px] font-mono text-[#A0A89F] block",
												children: "Hero Avatar"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "text-center space-y-1",
											children: [/* @__PURE__ */ jsx("div", {
												className: "w-20 h-20 rounded-xl overflow-hidden border border-[#2A332B] shadow-lg bg-[#090A0B] mx-auto relative",
												children: /* @__PURE__ */ jsx("img", {
													src: rawImageSrc,
													alt: "Square preview",
													style: {
														transform: `translate(${pan.x * .25}px, ${pan.y * .25}px) scale(${zoom}) rotate(${rotation}deg)`,
														transformOrigin: "center center"
													},
													className: "max-w-none w-[80px] h-[80px] object-cover pointer-events-none"
												})
											}), /* @__PURE__ */ jsx("span", {
												className: "text-[9px] font-mono text-[#A0A89F] block",
												children: "About Section"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "p-4 rounded-xl bg-[#171C19] border border-[#2A332B] space-y-4",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-col sm:flex-row items-center justify-between gap-4",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3 w-full sm:w-auto flex-1",
											children: [
												/* @__PURE__ */ jsx(ZoomOut, { className: "w-4 h-4 text-[#A0A89F] shrink-0" }),
												/* @__PURE__ */ jsx("input", {
													type: "range",
													min: "1",
													max: "3.5",
													step: "0.05",
													value: zoom,
													onChange: (e) => setZoom(parseFloat(e.target.value)),
													className: "w-full accent-[#C7F36B] cursor-pointer"
												}),
												/* @__PURE__ */ jsx(ZoomIn, { className: "w-4 h-4 text-[#A0A89F] shrink-0" }),
												/* @__PURE__ */ jsxs("span", {
													className: "text-[11px] font-mono text-[#C7F36B] w-12 text-right",
													children: [zoom.toFixed(2), "x"]
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: handleRotate,
												className: "px-3 py-1.5 rounded-lg bg-[#111514] border border-[#2A332B] text-[#F5F5F0] hover:border-[#C7F36B] transition-colors flex items-center gap-1.5 cursor-pointer",
												title: "Rotate 90 degrees",
												children: [/* @__PURE__ */ jsx(RotateCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Rotate 90°" })]
											}), /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: handleResetCrop,
												className: "px-3 py-1.5 rounded-lg bg-[#111514] border border-[#2A332B] text-[#A0A89F] hover:text-[#F5F5F0] transition-colors cursor-pointer",
												title: "Reset Position",
												children: /* @__PURE__ */ jsx("span", { children: "Reset" })
											})]
										})]
									}),
									isUploading && /* @__PURE__ */ jsxs("div", {
										className: "space-y-2 pt-2 border-t border-[#2A332B] animate-fade-in",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between text-[11px] font-mono",
											children: [/* @__PURE__ */ jsxs("span", {
												className: "text-[#A0A89F] flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-[#C7F36B] animate-ping" }), statusMessage]
											}), /* @__PURE__ */ jsxs("span", {
												className: "text-[#C7F36B] font-bold",
												children: [uploadProgress, "%"]
											})]
										}), /* @__PURE__ */ jsx("div", {
											className: "w-full h-2 rounded-full bg-[#090A0B] overflow-hidden border border-[#2A332B]",
											children: /* @__PURE__ */ jsx("div", {
												className: "h-full bg-gradient-to-r from-[#C7F36B] to-[#b6f043] transition-all duration-300",
												style: { width: `${uploadProgress}%` }
											})
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-end gap-3 pt-2",
										children: [/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: handleCancel,
											disabled: isUploading,
											className: "px-4 py-2 text-xs font-semibold text-[#A0A89F] hover:text-[#F5F5F0] rounded-lg transition-colors cursor-pointer",
											children: "Cancel"
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: handleUploadAndSave,
											disabled: isUploading,
											className: "px-5 py-2.5 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] disabled:opacity-50 rounded-lg transition-all flex items-center gap-2 cursor-pointer shadow-md",
											children: isUploading ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-[#090A0B] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Saving..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Confirm Crop & Upload" })] })
										})]
									})
								]
							})
						]
					}) : /* @__PURE__ */ jsxs("div", {
						onClick: () => fileInputRef.current?.click(),
						className: "bg-[#111514] border-2 border-dashed border-[#2A332B] hover:border-[#C7F36B] rounded-2xl p-10 sm:p-14 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer transition-all duration-300 group min-h-[380px]",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "w-16 h-16 rounded-2xl bg-[#171C19] border border-[#2A332B] group-hover:border-[#C7F36B]/60 text-[#A0A89F] group-hover:text-[#C7F36B] flex items-center justify-center transition-colors",
								children: /* @__PURE__ */ jsx(Upload, { className: "w-7 h-7" })
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ jsx("h4", {
									className: "text-base font-bold font-heading text-[#F5F5F0] group-hover:text-[#C7F36B] transition-colors",
									children: "Choose or Drop Your Profile Picture"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-[#A0A89F] max-w-sm",
									children: "Click to browse from your device or mobile camera, or drag and drop an image file here."
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "inline-flex items-center gap-2 text-[10px] font-mono text-[#A0A89F] bg-[#171C19] px-3 py-1 rounded-full border border-[#2A332B]",
								children: [
									/* @__PURE__ */ jsx("span", { children: "Supported: JPG, PNG, WebP" }),
									/* @__PURE__ */ jsx("span", { children: "·" }),
									/* @__PURE__ */ jsx("span", { children: "Max: 10MB" })
								]
							})
						]
					})
				})]
			}),
			showDeleteConfirm && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in",
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-[#111514] border border-[#2A332B] rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3 text-rose-400",
							children: [/* @__PURE__ */ jsx("div", {
								className: "p-2 rounded-xl bg-rose-500/10 border border-rose-500/30",
								children: /* @__PURE__ */ jsx(Trash2, { className: "w-5 h-5" })
							}), /* @__PURE__ */ jsx("h3", {
								className: "text-base font-bold font-heading text-[#F5F5F0]",
								children: "Delete Custom Profile Picture?"
							})]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-xs text-[#A0A89F] leading-relaxed",
							children: [
								"Are you sure you want to delete your custom uploaded profile picture? This will delete the file from the ",
								/* @__PURE__ */ jsx("code", {
									className: "text-[#C7F36B]",
									children: "profile-images"
								}),
								" Supabase Storage bucket and revert all website sections to the default studio portrait."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-3 pt-3 border-t border-[#2A332B]",
							children: [/* @__PURE__ */ jsx("button", {
								onClick: () => setShowDeleteConfirm(false),
								disabled: isDeleting,
								className: "px-4 py-2 text-xs text-[#A0A89F] hover:text-[#F5F5F0] rounded-lg transition-colors cursor-pointer",
								children: "Cancel"
							}), /* @__PURE__ */ jsx("button", {
								onClick: handleDeletePicture,
								disabled: isDeleting,
								className: "px-4 py-2 text-xs font-bold font-heading uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-sm",
								children: isDeleting ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Deleting..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Yes, Delete Picture" })] })
							})]
						})
					]
				})
			})
		]
	});
};
// src/admin/IntroVideoManager.tsx
var IntroVideoManager = () => {
	const [settings, setSettings] = useState(DEFAULT_INTRO_VIDEO_SETTINGS);
	const [loading, setLoading] = useState(true);
	const [isSaving, setIsSaving] = useState(false);
	const [isUploadingVideo, setIsUploadingVideo] = useState(false);
	const [isUploadingThumb, setIsUploadingThumb] = useState(false);
	const [successMessage, setSuccessMessage] = useState(null);
	const [errorMessage, setErrorMessage] = useState(null);
	const videoInputRef = useRef(null);
	const thumbInputRef = useRef(null);
	useEffect(() => {
		let active = true;
		introVideoService.getIntroVideoSettings().then((data) => {
			if (active) {
				setSettings(data);
				setLoading(false);
			}
		});
		return () => {
			active = false;
		};
	}, []);
	useEffect(() => {
		if (successMessage) {
			const timer = setTimeout(() => setSuccessMessage(null), 6e3);
			return () => clearTimeout(timer);
		}
	}, [successMessage]);
	const handleVideoFileSelect = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"video/mp4",
			"video/webm",
			"video/quicktime",
			"video/mov"
		].includes(file.type) && !file.name.match(/\.(mp4|webm|mov)$/i)) {
			setErrorMessage("Please select a valid MP4, WebM, or MOV video file.");
			return;
		}
		if (file.size > 209715200) {
			setErrorMessage("Video size exceeds 200MB limit.");
			return;
		}
		setErrorMessage(null);
		setSuccessMessage(null);
		setIsUploadingVideo(true);
		try {
			const previousPath = settings.video_path;
			const { path, publicUrl, error } = await introVideoService.uploadIntroVideo(file);
			if (error || !publicUrl) throw new Error(error?.message || "Video upload failed. Please make sure you are signed in and the 'portfolio-videos' bucket is configured.");
			const nextSettings = {
				...settings,
				video_url: publicUrl,
				video_path: path
			};
			setSettings(nextSettings);
			const saveResult = await introVideoService.saveIntroVideoSettings(nextSettings);
			if (!saveResult.success) setErrorMessage(saveResult.error || "Video uploaded to Storage, but database record could not be saved yet. Click \"Save & Apply Changes\" to retry.");
			else {
				if (saveResult.settings) setSettings(saveResult.settings);
				if (previousPath && previousPath !== path) await introVideoService.deleteStorageFile(STORAGE_BUCKETS.VIDEOS, previousPath);
				setSuccessMessage(saveResult.syncedWithSupabase ? "Introduction video uploaded & saved to database! Toggle publish status or edit details below." : "Introduction video uploaded & saved locally.");
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to upload introduction video.";
			setErrorMessage(msg);
		} finally {
			setIsUploadingVideo(false);
			if (videoInputRef.current) videoInputRef.current.value = "";
		}
	};
	const handleThumbFileSelect = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		if (![
			"image/jpeg",
			"image/png",
			"image/webp",
			"image/jpg"
		].includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp)$/i)) {
			setErrorMessage("Please select a valid JPG, PNG, or WebP thumbnail image.");
			return;
		}
		if (file.size > 15728640) {
			setErrorMessage("Thumbnail size exceeds 15MB limit.");
			return;
		}
		setErrorMessage(null);
		setSuccessMessage(null);
		setIsUploadingThumb(true);
		try {
			const previousPath = settings.thumbnail_path;
			const { path, publicUrl, error } = await introVideoService.uploadIntroThumbnail(file);
			if (error || !publicUrl) throw new Error(error?.message || "Thumbnail upload failed. Please make sure you are signed in and the 'portfolio-thumbnails' bucket is configured.");
			const nextSettings = {
				...settings,
				thumbnail_url: publicUrl,
				thumbnail_path: path
			};
			setSettings(nextSettings);
			const saveResult = await introVideoService.saveIntroVideoSettings(nextSettings);
			if (!saveResult.success) setErrorMessage(saveResult.error || "Thumbnail uploaded to Storage, but database record could not be saved yet. Click \"Save & Apply Changes\" to retry.");
			else {
				if (saveResult.settings) setSettings(saveResult.settings);
				if (previousPath && previousPath !== path) await introVideoService.deleteStorageFile(STORAGE_BUCKETS.THUMBNAILS, previousPath);
				setSuccessMessage(saveResult.syncedWithSupabase ? "Thumbnail uploaded & saved to database!" : "Thumbnail uploaded & saved locally.");
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to upload thumbnail.";
			setErrorMessage(msg);
		} finally {
			setIsUploadingThumb(false);
			if (thumbInputRef.current) thumbInputRef.current.value = "";
		}
	};
	const handleRemoveVideo = async () => {
		setErrorMessage(null);
		setSuccessMessage(null);
		const oldPath = settings.video_path;
		const nextSettings = {
			...settings,
			video_url: "",
			video_path: ""
		};
		setSettings(nextSettings);
		if (oldPath) await introVideoService.deleteStorageFile(STORAGE_BUCKETS.VIDEOS, oldPath);
		const saveResult = await introVideoService.saveIntroVideoSettings(nextSettings);
		if (!saveResult.success && saveResult.error) setErrorMessage(saveResult.error);
		else setSuccessMessage("Introduction video removed.");
	};
	const handleRemoveThumbnail = async () => {
		setErrorMessage(null);
		setSuccessMessage(null);
		const oldPath = settings.thumbnail_path;
		const nextSettings = {
			...settings,
			thumbnail_url: "",
			thumbnail_path: ""
		};
		setSettings(nextSettings);
		if (oldPath) await introVideoService.deleteStorageFile(STORAGE_BUCKETS.THUMBNAILS, oldPath);
		const saveResult = await introVideoService.saveIntroVideoSettings(nextSettings);
		if (!saveResult.success && saveResult.error) setErrorMessage(saveResult.error);
		else setSuccessMessage("Introduction thumbnail removed.");
	};
	const handleResetCopy = () => {
		setSettings((prev) => ({
			...prev,
			heading: DEFAULT_INTRO_VIDEO_SETTINGS.heading,
			subheading: DEFAULT_INTRO_VIDEO_SETTINGS.subheading,
			description: DEFAULT_INTRO_VIDEO_SETTINGS.description
		}));
	};
	const handleTogglePublish = async () => {
		if (isSaving || isUploadingVideo || isUploadingThumb) return;
		const nextPublished = !settings.is_published;
		const previousSettings = settings;
		const nextSettings = {
			...settings,
			is_published: nextPublished
		};
		setErrorMessage(null);
		setSuccessMessage(null);
		setSettings(nextSettings);
		setIsSaving(true);
		try {
			const result = await introVideoService.saveIntroVideoSettings(nextSettings);
			if (!result.success) {
				setSettings(previousSettings);
				setErrorMessage(result.error || "Failed to update publish status.");
			} else {
				if (result.settings) setSettings(result.settings);
				setSuccessMessage(result.syncedWithSupabase ? nextPublished ? "Intro Video published to homepage! Existing video & thumbnail preserved." : "Intro Video unpublished (hidden from homepage). Existing files preserved." : nextPublished ? "Intro Video published locally." : "Intro Video unpublished locally.");
			}
		} catch (err) {
			setSettings(previousSettings);
			const msg = err instanceof Error ? err.message : "Failed to update publish status.";
			setErrorMessage(msg);
		} finally {
			setIsSaving(false);
		}
	};
	const handleSave = async (e) => {
		if (e) e.preventDefault();
		setIsSaving(true);
		setErrorMessage(null);
		setSuccessMessage(null);
		try {
			const result = await introVideoService.saveIntroVideoSettings(settings);
			if (!result.success && result.error) setErrorMessage(result.error);
			else {
				if (result.settings) setSettings(result.settings);
				setSuccessMessage(result.syncedWithSupabase ? `Intro Video settings saved to Supabase! Section is currently ${settings.is_published ? "Published (Live)" : "Unpublished (Hidden)"}.` : "Intro Video settings saved locally.");
			}
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to save settings.";
			setErrorMessage(msg);
		} finally {
			setIsSaving(false);
		}
	};
	if (loading) return /* @__PURE__ */ jsx("div", {
		className: "p-12 text-center text-xs text-[#A0A89F]",
		children: "Loading Intro Video settings..."
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-8 animate-fade-in text-xs max-w-6xl",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "bg-[#171C19] border border-[#2A332B] rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-lg font-bold font-heading text-[#F5F5F0]",
							children: "Homepage Intro Video Section"
						}), /* @__PURE__ */ jsx("span", {
							className: `text-[10px] font-mono px-2 py-0.5 rounded border ${settings.is_published ? "text-[#C7F36B] bg-[#090A0B] border-[#C7F36B]/40" : "text-amber-400 bg-[#090A0B] border-amber-500/30"}`,
							children: settings.is_published ? "PUBLISHED ON HOMEPAGE" : "UNPUBLISHED (HIDDEN)"
						})]
					}), /* @__PURE__ */ jsx("p", {
						className: "text-[#A0A89F] leading-relaxed max-w-2xl",
						children: "Manage the “Meet The Creator” 16:9 introduction video displayed directly below your homepage Hero section. Upload an MP4 file or paste a video URL, customize your thumbnail and copy, preview playback, and control visibility."
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "flex items-center gap-3 shrink-0",
					children: /* @__PURE__ */ jsx("button", {
						type: "button",
						disabled: isSaving || isUploadingVideo || isUploadingThumb,
						onClick: handleTogglePublish,
						className: `px-4 py-2.5 rounded-lg border text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50 ${settings.is_published ? "bg-[#C7F36B]/15 border-[#C7F36B] text-[#C7F36B]" : "bg-[#111514] border-[#2A332B] text-[#A0A89F] hover:text-[#F5F5F0]"}`,
						children: settings.is_published ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Eye, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: isSaving ? "Updating..." : "Section Published" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(EyeOff, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: isSaving ? "Updating..." : "Section Hidden" })] })
					})
				})]
			}),
			successMessage && /* @__PURE__ */ jsxs("div", {
				className: "p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ jsx("span", {
						className: "font-medium",
						children: successMessage
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setSuccessMessage(null),
					className: "p-1 text-emerald-400 hover:text-emerald-200 cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
				})]
			}),
			errorMessage && /* @__PURE__ */ jsxs("div", {
				className: "p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "font-semibold block",
						children: "Action Error:"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-0.5 leading-relaxed",
						children: errorMessage
					})] })]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setErrorMessage(null),
					className: "p-1 text-rose-400 hover:text-rose-200 cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
				})]
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSave,
				className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-6 space-y-6",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx(Video, { className: "w-4 h-4 text-[#C7F36B]" }), /* @__PURE__ */ jsx("h3", {
											className: "text-sm font-bold font-heading text-[#F5F5F0]",
											children: "1. Introduction Video (MP4 or URL)"
										})]
									}), settings.video_url && /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: handleRemoveVideo,
										className: "text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Remove Video" })]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ jsx("input", {
											ref: videoInputRef,
											type: "file",
											accept: "video/mp4,video/webm,video/quicktime,.mov",
											className: "hidden",
											onChange: handleVideoFileSelect
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => videoInputRef.current?.click(),
											disabled: isUploadingVideo,
											className: "px-4 py-2.5 rounded-lg bg-[#C7F36B] hover:bg-[#d6ff7d] text-[#090A0B] font-bold font-heading uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50 transition-colors",
											children: isUploadingVideo ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-[#090A0B] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Uploading Video..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: settings.video_url ? "Replace Video File" : "Upload MP4 Video" })] })
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-mono text-[#A0A89F]",
											children: isSupabaseConfigured() ? `Bucket: ${STORAGE_BUCKETS.VIDEOS}` : "Local Storage Mode"
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsx("label", {
										className: "block text-[11px] font-medium text-[#A0A89F]",
										children: "Or Paste Direct Video URL (.mp4)"
									}), /* @__PURE__ */ jsxs("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsx(Link, { className: "w-3.5 h-3.5 text-[#A0A89F] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ jsx("input", {
											type: "url",
											value: settings.video_url,
											onChange: (e) => {
												const nextUrl = e.target.value;
												setSettings((prev) => ({
													...prev,
													video_url: nextUrl,
													video_path: prev.video_path && nextUrl.includes(prev.video_path) ? prev.video_path : ""
												}));
											},
											placeholder: "https://.../creator-intro.mp4",
											className: "w-full pl-8 pr-3 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx(Image$1, { className: "w-4 h-4 text-[#C7F36B]" }), /* @__PURE__ */ jsx("h3", {
											className: "text-sm font-bold font-heading text-[#F5F5F0]",
											children: "2. Custom Video Thumbnail (16:9)"
										})]
									}), settings.thumbnail_url && /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: handleRemoveThumbnail,
										className: "text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Remove Thumbnail" })]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ jsx("input", {
											ref: thumbInputRef,
											type: "file",
											accept: "image/jpeg,image/png,image/webp",
											className: "hidden",
											onChange: handleThumbFileSelect
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => thumbInputRef.current?.click(),
											disabled: isUploadingThumb,
											className: "px-4 py-2.5 rounded-lg bg-[#171C19] hover:bg-[#1e2521] border border-[#2A332B] hover:border-[#C7F36B]/50 text-[#F5F5F0] font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50 transition-colors",
											children: isUploadingThumb ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-[#C7F36B] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Uploading Thumbnail..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Image$1, { className: "w-3.5 h-3.5 text-[#C7F36B]" }), /* @__PURE__ */ jsx("span", { children: settings.thumbnail_url ? "Replace Thumbnail" : "Upload Thumbnail Image" })] })
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-[11px] font-mono text-[#A0A89F]",
											children: "JPG, PNG, WebP · 16:9 recommended"
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ jsx("label", {
										className: "block text-[11px] font-medium text-[#A0A89F]",
										children: "Or Paste Thumbnail Image URL"
									}), /* @__PURE__ */ jsxs("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsx(Link, { className: "w-3.5 h-3.5 text-[#A0A89F] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ jsx("input", {
											type: "url",
											value: settings.thumbnail_url,
											onChange: (e) => {
												const nextUrl = e.target.value;
												setSettings((prev) => ({
													...prev,
													thumbnail_url: nextUrl,
													thumbnail_path: prev.thumbnail_path && nextUrl.includes(prev.thumbnail_path) ? prev.thumbnail_path : ""
												}));
											},
											placeholder: "https://.../intro-thumbnail.jpg",
											className: "w-full pl-8 pr-3 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#C7F36B]" }), /* @__PURE__ */ jsx("h3", {
											className: "text-sm font-bold font-heading text-[#F5F5F0]",
											children: "3. Section Heading & Description"
										})]
									}), /* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: handleResetCopy,
										className: "text-[11px] text-[#A0A89F] hover:text-[#C7F36B] flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ jsx(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ jsx("span", { children: "Reset Default Text" })]
									})]
								}),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
									children: "Section Heading"
								}), /* @__PURE__ */ jsx("input", {
									type: "text",
									value: settings.heading,
									onChange: (e) => setSettings((prev) => ({
										...prev,
										heading: e.target.value
									})),
									placeholder: "MEET THE CREATOR",
									className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
									children: "Subheading"
								}), /* @__PURE__ */ jsx("input", {
									type: "text",
									value: settings.subheading,
									onChange: (e) => setSettings((prev) => ({
										...prev,
										subheading: e.target.value
									})),
									placeholder: "Creative Ideas. Powerful Visuals. Ads That Stand Out.",
									className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-medium text-[#F5F5F0] mb-1.5",
									children: "Description"
								}), /* @__PURE__ */ jsx("textarea", {
									rows: 4,
									value: settings.description,
									onChange: (e) => setSettings((prev) => ({
										...prev,
										description: e.target.value
									})),
									className: "w-full px-3.5 py-2.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B] resize-none leading-relaxed"
								})] }),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 flex items-center justify-between gap-4 border-t border-[#2A332B]",
									children: [/* @__PURE__ */ jsxs("label", {
										className: "flex items-center gap-2 cursor-pointer",
										children: [/* @__PURE__ */ jsx("input", {
											type: "checkbox",
											checked: settings.is_published,
											onChange: (e) => setSettings((prev) => ({
												...prev,
												is_published: e.target.checked
											})),
											className: "w-4 h-4 rounded accent-[#C7F36B]"
										}), /* @__PURE__ */ jsx("span", {
											className: "text-xs font-medium text-[#F5F5F0]",
											children: "Publish section on homepage"
										})]
									}), /* @__PURE__ */ jsx("button", {
										type: "submit",
										disabled: isSaving || isUploadingVideo || isUploadingThumb,
										className: "px-5 py-2.5 rounded-lg bg-[#C7F36B] hover:bg-[#d6ff7d] text-[#090A0B] font-bold font-heading uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md",
										children: isSaving ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { className: "w-3.5 h-3.5 border-2 border-[#090A0B] border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ jsx("span", { children: "Saving..." })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Save & Apply Changes" })] })
									})]
								})
							]
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "lg:col-span-6 space-y-4",
					children: /* @__PURE__ */ jsxs("div", {
						className: "bg-[#111514] border border-[#2A332B] rounded-2xl p-6 space-y-5 sticky top-6",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between pb-3 border-b border-[#2A332B]",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "text-[10px] font-mono uppercase tracking-wider text-[#C7F36B] block",
									children: "LIVE PREVIEW BEFORE PUBLISHING"
								}), /* @__PURE__ */ jsx("h3", {
									className: "text-sm font-bold font-heading text-[#F5F5F0] mt-0.5",
									children: "Homepage Section & 16:9 Player Preview"
								})] }), /* @__PURE__ */ jsx("span", {
									className: "text-[10px] font-mono px-2 py-0.5 rounded bg-[#171C19] border border-[#2A332B] text-[#A0A89F]",
									children: "16:9 ASPECT RATIO"
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "text-center space-y-1.5 px-2",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "text-[10px] font-mono uppercase tracking-widest text-[#C7F36B]",
										children: ["● ", settings.heading || DEFAULT_INTRO_VIDEO_SETTINGS.heading]
									}),
									/* @__PURE__ */ jsx("h4", {
										className: "text-base sm:text-lg font-extrabold font-heading text-[#F5F5F0]",
										children: settings.subheading || DEFAULT_INTRO_VIDEO_SETTINGS.subheading
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-[#A0A89F] leading-relaxed line-clamp-3",
										children: settings.description || DEFAULT_INTRO_VIDEO_SETTINGS.description
									})
								]
							}),
							/* @__PURE__ */ jsx(IntroVideoPlayer, {
								videoUrl: settings.video_url,
								thumbnailUrl: settings.thumbnail_url,
								title: settings.subheading
							}),
							!settings.is_published && /* @__PURE__ */ jsxs("div", {
								className: "p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] text-center",
								children: [
									"This section is currently set to ",
									/* @__PURE__ */ jsx("strong", { children: "Unpublished" }),
									" and will not appear on the public homepage until you enable “Publish section on homepage” and save."
								]
							})
						]
					})
				})]
			})
		]
	});
};
// src/admin/AdminDashboard.tsx
var AdminDashboard = ({ onBackToHome }) => {
	const { user, isAdmin, loading: authLoading, adminUuidConfigured, configuredAdminUuid, signOut } = useAuth();
	const { effectiveProfileImage } = useProfile();
	const [activeTab, setActiveTab] = useState("overview");
	const [projects, setProjects] = useState([]);
	const [inquiries, setInquiries] = useState([]);
	const [loading, setLoading] = useState(true);
	const [errorNotice, setErrorNotice] = useState(null);
	const [searchQuery, setSearchQuery] = useState("");
	const [categoryFilter, setCategoryFilter] = useState("All");
	const [statusFilter, setStatusFilter] = useState("All");
	const [isFormModalOpen, setIsFormModalOpen] = useState(false);
	const [editingProject, setEditingProject] = useState(null);
	const [deletingProjectId, setDeletingProjectId] = useState(null);
	const [confirmDeleteId, setConfirmDeleteId] = useState(null);
	const [previewingVideoProject, setPreviewingVideoProject] = useState(null);
	const [copiedSql, setCopiedSql] = useState(false);
	const [copiedUuid, setCopiedUuid] = useState(false);
	const [inquirySearch, setInquirySearch] = useState("");
	const dynamicSetupSql = getSupabaseSetupSql(configuredAdminUuid || user?.id);
	const loadData = async () => {
		if (!isAdmin) return;
		setLoading(true);
		setErrorNotice(null);
		try {
			const [projectsRes, inquiriesRes] = await Promise.all([portfolioService.getAllProjectsAdmin(), portfolioService.getInquiries()]);
			if (projectsRes.error) setErrorNotice(`Notice: Supabase table 'portfolio_projects' may not be created yet. Please run the SQL setup script under 'Database Setup'. Error: ${projectsRes.error.message}`);
			else setProjects(projectsRes.data);
			if (!inquiriesRes.error) setInquiries(inquiriesRes.data);
		} catch (err) {
			setErrorNotice(err.message || "Error connecting to Supabase database.");
		} finally {
			setLoading(false);
		}
	};
	useEffect(() => {
		if (isAdmin) loadData();
	}, [isAdmin]);
	if (authLoading) return /* @__PURE__ */ jsx("div", {
		className: "min-h-screen bg-[#090A0B] flex items-center justify-center",
		children: /* @__PURE__ */ jsx("div", { className: "w-7 h-7 border-2 border-[#C7F36B] border-t-transparent rounded-full animate-spin" })
	});
	if (!isAdmin || !user) return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[#090A0B] text-[#F5F5F0] flex flex-col items-center justify-center p-6 text-center space-y-4",
		children: [
			/* @__PURE__ */ jsx(AlertCircle, { className: "w-10 h-10 text-rose-400" }),
			/* @__PURE__ */ jsx("h1", {
				className: "text-xl font-bold font-heading",
				children: "Unauthorized Access"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs text-[#A0A89F] max-w-sm",
				children: "Access to the Studio Admin Dashboard is restricted exclusively to the authorized Supabase Admin UUID."
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: onBackToHome,
				className: "px-4 py-2 text-xs font-bold text-[#090A0B] bg-[#C7F36B] rounded-lg cursor-pointer",
				children: "Return to Public Portfolio"
			})
		]
	});
	const handleTogglePublish = async (project) => {
		const updatedStatus = !project.is_published;
		await portfolioService.togglePublish(project.id, updatedStatus);
		setProjects((prev) => prev.map((p) => p.id === project.id ? {
			...p,
			is_published: updatedStatus
		} : p));
	};
	const handleToggleFeatured = async (project) => {
		const updatedFeatured = !project.is_featured;
		await portfolioService.toggleFeatured(project.id, updatedFeatured);
		setProjects((prev) => prev.map((p) => p.id === project.id ? {
			...p,
			is_featured: updatedFeatured
		} : p));
	};
	const handleMoveOrder = async (project, direction) => {
		const currentOrder = project.display_order ?? 0;
		const newOrder = direction === "up" ? currentOrder - 1 : currentOrder + 1;
		await portfolioService.updateDisplayOrder(project.id, newOrder);
		loadData();
	};
	const handleDeleteProject = async (project) => {
		if (confirmDeleteId !== project.id) {
			setConfirmDeleteId(project.id);
			return;
		}
		setConfirmDeleteId(null);
		setDeletingProjectId(project.id);
		const { error } = await portfolioService.deleteProject(project.id, project.video_path, project.thumbnail_path);
		setDeletingProjectId(null);
		if (error) setErrorNotice(`Failed to delete "${project.title}": ${error.message}`);
		else setProjects((prev) => prev.filter((p) => p.id !== project.id));
	};
	const handleToggleInquiryRead = async (inquiry) => {
		const newStatus = !inquiry.is_read;
		const { error } = await portfolioService.toggleInquiryRead(inquiry.id, newStatus);
		if (error) {
			setErrorNotice(`Could not update inquiry status: ${error.message}`);
			return;
		}
		setInquiries((prev) => prev.map((i) => i.id === inquiry.id ? {
			...i,
			is_read: newStatus
		} : i));
	};
	const handleDeleteInquiry = async (id) => {
		if (confirmDeleteId !== id) {
			setConfirmDeleteId(id);
			return;
		}
		setConfirmDeleteId(null);
		const { error } = await portfolioService.deleteInquiry(id);
		if (error) {
			setErrorNotice(`Failed to delete inquiry: ${error.message}`);
			return;
		}
		setInquiries((prev) => prev.filter((i) => i.id !== id));
	};
	const handleCopySql = () => {
		navigator.clipboard.writeText(dynamicSetupSql);
		setCopiedSql(true);
		setTimeout(() => setCopiedSql(false), 2500);
	};
	const handleCopyUuid = () => {
		if (!user?.id) return;
		navigator.clipboard.writeText(user.id);
		setCopiedUuid(true);
		setTimeout(() => setCopiedUuid(false), 2500);
	};
	const totalProjects = projects.length;
	const publishedProjects = projects.filter((p) => p.is_published).length;
	const draftProjects = projects.filter((p) => !p.is_published).length;
	projects.filter((p) => p.is_featured).length;
	const unreadInquiries = inquiries.filter((i) => !i.is_read).length;
	const filteredProjects = projects.filter((p) => {
		const matchesSearch = searchQuery === "" || p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand_name && p.brand_name.toLowerCase().includes(searchQuery.toLowerCase());
		const matchesCategory = categoryFilter === "All" || p.category === categoryFilter || categoryFilter === "Product Demonstration" && p.category === "Product Demonstrations" || categoryFilter === "Product Demonstrations" && p.category === "Product Demonstration" || categoryFilter === "AI UGC Ads" && p.category === "AI UGC Creator Videos" || categoryFilter === "AI UGC Creator Videos" && p.category === "AI UGC Ads";
		const matchesStatus = statusFilter === "All" || statusFilter === "Published" && p.is_published || statusFilter === "Draft" && !p.is_published;
		return matchesSearch && matchesCategory && matchesStatus;
	});
	const categories = [
		"AI UGC Ads",
		"AI Video Ads",
		"CGI Product Ads",
		"Product Commercials",
		"3D Product Animation",
		"Beauty & Skincare",
		"Fashion & Lifestyle",
		"Gadgets & Technology",
		"Product Demonstration"
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[#090A0B] text-[#F5F5F0] flex flex-col lg:flex-row selection:bg-[#C7F36B] selection:text-[#090A0B]",
		children: [
			/* @__PURE__ */ jsxs("aside", {
				className: "w-full lg:w-64 bg-[#111514] border-r border-[#2A332B] flex flex-col justify-between shrink-0",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "p-5 border-b border-[#2A332B] flex items-center justify-between",
					children: [/* @__PURE__ */ jsx(Logo, {
						size: "sm",
						showSubtitle: false
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[10px] font-mono text-[#C7F36B] bg-[#171C19] border border-[#2A332B] px-2 py-0.5 rounded",
						children: "CMS ADMIN"
					})]
				}), /* @__PURE__ */ jsxs("nav", {
					className: "p-3 space-y-1",
					children: [
						/* @__PURE__ */ jsx("button", {
							onClick: () => setActiveTab("overview"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "overview" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(LayoutDashboard, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Overview" })]
							})
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveTab("projects"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "projects" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(Film, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "All Projects" })]
							}), /* @__PURE__ */ jsx("span", {
								className: `text-[10px] font-mono px-1.5 py-0.2 rounded ${activeTab === "projects" ? "bg-[#090A0B]/20 text-[#090A0B]" : "bg-[#171C19] text-[#A0A89F]"}`,
								children: totalProjects
							})]
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => {
								setEditingProject(null);
								setIsFormModalOpen(true);
							},
							className: "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-[#C7F36B] hover:bg-[#C7F36B]/10 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ jsx(PlusCircle, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Add New Project" })]
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => setActiveTab("categories"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "categories" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(FolderKanban, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Categories" })]
							})
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveTab("inquiries"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "inquiries" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(MessageSquare, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Client Inquiries" })]
							}), unreadInquiries > 0 && /* @__PURE__ */ jsx("span", {
								className: "text-[10px] font-bold bg-[#C7F36B] text-[#090A0B] px-1.5 py-0.2 rounded-full",
								children: unreadInquiries
							})]
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveTab("intro-video"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "intro-video" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(Play, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Intro Video" })]
							}), /* @__PURE__ */ jsx("span", {
								className: `text-[9px] font-mono px-1.5 py-0.5 rounded ${activeTab === "intro-video" ? "bg-[#090A0B]/20 text-[#090A0B]" : "text-[#C7F36B] bg-[#C7F36B]/10"}`,
								children: "16:9"
							})]
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveTab("profile"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "profile" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(Camera, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Profile Settings" })]
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[9px] font-mono text-[#C7F36B] bg-[#C7F36B]/10 px-1.5 py-0.5 rounded",
								children: "Picture"
							})]
						}),
						/* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveTab("sql-setup"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "sql-setup" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(Database, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Database Setup" })]
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[9px] font-mono text-[#C7F36B] bg-[#C7F36B]/10 px-1 rounded",
								children: "SQL"
							})]
						}),
						/* @__PURE__ */ jsx("button", {
							onClick: () => setActiveTab("settings"),
							className: `w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${activeTab === "settings" ? "bg-[#C7F36B] text-[#090A0B]" : "text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19]"}`,
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(Settings, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Settings" })]
							})
						})
					]
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "p-4 border-t border-[#2A332B] space-y-3",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3 text-xs",
						children: [/* @__PURE__ */ jsx("div", {
							className: "w-9 h-9 rounded-full overflow-hidden border border-[#2A332B] shrink-0 bg-[#090A0B]",
							children: /* @__PURE__ */ jsx("img", {
								src: effectiveProfileImage,
								alt: "Ismail Sarder Profile",
								className: "w-full h-full object-cover object-top"
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "min-w-0 pr-1 flex-1",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-[10px] font-mono text-[#A0A89F] block",
								children: "SIGNED IN AS"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs font-semibold text-[#F5F5F0] truncate block",
								children: user?.email || "Ismail Sarder"
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ jsxs("button", {
							onClick: onBackToHome,
							className: "px-2 py-2 text-[11px] font-medium text-[#A0A89F] hover:text-[#F5F5F0] bg-[#171C19] border border-[#2A332B] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ jsx(ExternalLink, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Public Site" })]
						}), /* @__PURE__ */ jsxs("button", {
							onClick: () => signOut(),
							className: "px-2 py-2 text-[11px] font-medium text-rose-400 hover:text-rose-300 bg-[#171C19] border border-[#2A332B] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ jsx(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Log Out" })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex-1 flex flex-col min-w-0 overflow-y-auto",
				children: [
					/* @__PURE__ */ jsxs("header", {
						className: "px-6 py-4 bg-[#111514] border-b border-[#2A332B] flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h1", {
							className: "text-base sm:text-lg font-bold font-heading text-[#F5F5F0] capitalize",
							children: [
								activeTab === "overview" && "Studio Portfolio Overview",
								activeTab === "projects" && "Portfolio Video Management",
								activeTab === "categories" && "Creative Categories & Taxonomy",
								activeTab === "inquiries" && "Client Leads & Inquiries",
								activeTab === "intro-video" && "Homepage Intro Video Management",
								activeTab === "profile" && "Profile Picture & Identity Settings",
								activeTab === "sql-setup" && "Supabase Schema & Storage Configuration",
								activeTab === "settings" && "System Configuration & Security"
							]
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-xs text-[#A0A89F]",
							children: ["Supabase Project: ", /* @__PURE__ */ jsx("code", {
								className: "text-[#C7F36B] font-mono",
								children: "ogzrhiwvgahjnazeuxmg"
							})]
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("button", {
								onClick: loadData,
								className: "p-2 text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19] rounded-lg border border-[#2A332B] transition-colors cursor-pointer",
								title: "Refresh data",
								children: /* @__PURE__ */ jsx(RefreshCw, { className: `w-4 h-4 ${loading ? "animate-spin" : ""}` })
							}), /* @__PURE__ */ jsxs("button", {
								onClick: () => {
									setEditingProject(null);
									setIsFormModalOpen(true);
								},
								className: "px-3.5 py-2 text-xs font-bold font-heading uppercase tracking-wider text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-md transition-all flex items-center gap-1.5 cursor-pointer shadow-sm",
								children: [/* @__PURE__ */ jsx(PlusCircle, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Add Project" })]
							})]
						})]
					}),
					errorNotice && /* @__PURE__ */ jsxs("div", {
						className: "m-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start justify-between gap-3 animate-fade-in",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-2.5",
							children: [/* @__PURE__ */ jsx(AlertCircle, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-semibold block",
									children: "Supabase Migration Notice:"
								}), /* @__PURE__ */ jsx("p", { children: errorNotice })]
							})]
						}), /* @__PURE__ */ jsx("button", {
							onClick: () => setActiveTab("sql-setup"),
							className: "px-3 py-1.5 text-xs font-semibold text-[#090A0B] bg-amber-400 hover:bg-amber-300 rounded whitespace-nowrap cursor-pointer shrink-0",
							children: "Run SQL Script"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "p-6 space-y-6 flex-1",
						children: [
							activeTab === "overview" && /* @__PURE__ */ jsxs("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "p-5 rounded-xl bg-[#111514] border border-[#2A332B] space-y-1",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-[11px] font-mono uppercase tracking-wider text-[#A0A89F]",
												children: "Total Projects"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-3xl font-extrabold font-heading text-[#F5F5F0] tabular-nums",
												children: totalProjects
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "p-5 rounded-xl bg-[#111514] border border-[#2A332B] space-y-1",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-[11px] font-mono uppercase tracking-wider text-[#A0A89F]",
												children: "Live / Published"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-3xl font-extrabold font-heading text-[#C7F36B] tabular-nums",
												children: publishedProjects
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "p-5 rounded-xl bg-[#111514] border border-[#2A332B] space-y-1",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-[11px] font-mono uppercase tracking-wider text-[#A0A89F]",
												children: "Draft Projects"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-3xl font-extrabold font-heading text-amber-400 tabular-nums",
												children: draftProjects
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "p-5 rounded-xl bg-[#111514] border border-[#2A332B] space-y-1",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-[11px] font-mono uppercase tracking-wider text-[#A0A89F]",
												children: "Client Inquiries"
											}), /* @__PURE__ */ jsxs("div", {
												className: "text-3xl font-extrabold font-heading text-[#F5F5F0] tabular-nums flex items-baseline gap-2",
												children: [/* @__PURE__ */ jsx("span", { children: inquiries.length }), unreadInquiries > 0 && /* @__PURE__ */ jsxs("span", {
													className: "text-xs text-[#C7F36B] font-mono font-normal",
													children: [
														"(",
														unreadInquiries,
														" unread)"
													]
												})]
											})]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 lg:grid-cols-12 gap-6",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-8 bg-[#111514] border border-[#2A332B] rounded-xl p-5 space-y-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ jsx("h3", {
													className: "text-sm font-bold font-heading text-[#F5F5F0]",
													children: "Recent Portfolio Projects"
												}), /* @__PURE__ */ jsxs("button", {
													onClick: () => setActiveTab("projects"),
													className: "text-xs text-[#C7F36B] hover:underline",
													children: [
														"View All (",
														totalProjects,
														")"
													]
												})]
											}), projects.length === 0 ? /* @__PURE__ */ jsx("div", {
												className: "py-8 text-center text-xs text-[#A0A89F]",
												children: "No projects uploaded yet. Click “Add New Project” to upload your first AI UGC video!"
											}) : /* @__PURE__ */ jsx("div", {
												className: "space-y-2.5",
												children: projects.slice(0, 4).map((p) => /* @__PURE__ */ jsxs("div", {
													className: "p-3 rounded-lg bg-[#171C19] border border-[#2A332B] flex items-center justify-between gap-3 text-xs",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-3 min-w-0",
														children: [/* @__PURE__ */ jsx("img", {
															src: p.thumbnail_url,
															alt: p.title,
															className: "w-12 h-10 object-cover rounded bg-black shrink-0"
														}), /* @__PURE__ */ jsxs("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ jsx("span", {
																className: "font-semibold text-[#F5F5F0] truncate block",
																children: p.title
															}), /* @__PURE__ */ jsxs("div", {
																className: "flex items-center gap-2 text-[10px] text-[#A0A89F] font-mono mt-0.5",
																children: [
																	/* @__PURE__ */ jsx("span", { children: p.category }),
																	/* @__PURE__ */ jsx("span", { children: "·" }),
																	/* @__PURE__ */ jsx("span", { children: p.duration || "0:30" })
																]
															})]
														})]
													}), /* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-2 shrink-0",
														children: [/* @__PURE__ */ jsx("span", {
															className: `px-2 py-0.5 text-[10px] font-mono rounded ${p.is_published ? "bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30" : "bg-zinc-700/30 text-zinc-400 border border-zinc-700"}`,
															children: p.is_published ? "Published" : "Draft"
														}), /* @__PURE__ */ jsx("button", {
															onClick: () => {
																setEditingProject(p);
																setIsFormModalOpen(true);
															},
															className: "p-1.5 text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#111514] rounded",
															children: /* @__PURE__ */ jsx(Edit, { className: "w-3.5 h-3.5" })
														})]
													})]
												}, p.id))
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-4 bg-[#111514] border border-[#2A332B] rounded-xl p-5 space-y-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ jsx("h3", {
													className: "text-sm font-bold font-heading text-[#F5F5F0]",
													children: "Recent Leads"
												}), /* @__PURE__ */ jsxs("button", {
													onClick: () => setActiveTab("inquiries"),
													className: "text-xs text-[#C7F36B] hover:underline",
													children: [
														"All Leads (",
														inquiries.length,
														")"
													]
												})]
											}), inquiries.length === 0 ? /* @__PURE__ */ jsx("div", {
												className: "py-8 text-center text-xs text-[#A0A89F]",
												children: "No inquiries submitted yet. Form submissions from the portfolio will appear here."
											}) : /* @__PURE__ */ jsx("div", {
												className: "space-y-2.5",
												children: inquiries.slice(0, 3).map((inq) => /* @__PURE__ */ jsxs("div", {
													className: "p-3 rounded-lg bg-[#171C19] border border-[#2A332B] space-y-1 text-xs",
													children: [
														/* @__PURE__ */ jsxs("div", {
															className: "flex items-center justify-between",
															children: [/* @__PURE__ */ jsx("span", {
																className: "font-semibold text-[#F5F5F0]",
																children: inq.brand_name || inq.name
															}), !inq.is_read && /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-[#C7F36B]" })]
														}),
														/* @__PURE__ */ jsxs("p", {
															className: "text-[11px] text-[#A0A89F] line-clamp-2",
															children: [
																"“",
																inq.message,
																"”"
															]
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "text-[10px] font-mono text-[#A0A89F] pt-1",
															children: [
																new Date(inq.created_at).toLocaleDateString(),
																" · ",
																inq.email
															]
														})
													]
												}, inq.id))
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-6 bg-[#111514] border border-[#2A332B] rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-4",
												children: [/* @__PURE__ */ jsx("div", {
													className: "w-14 h-14 rounded-xl border border-[#2A332B] shrink-0 bg-[#171C19] flex items-center justify-center text-[#C7F36B]",
													children: /* @__PURE__ */ jsx(Play, { className: "w-6 h-6" })
												}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("h4", {
														className: "text-sm font-bold font-heading text-[#F5F5F0]",
														children: "Creator Intro Video"
													}), /* @__PURE__ */ jsx("span", {
														className: "text-[10px] font-mono text-[#C7F36B] bg-[#171C19] border border-[#2A332B] px-1.5 py-0.2 rounded",
														children: "16:9"
													})]
												}), /* @__PURE__ */ jsx("p", {
													className: "text-xs text-[#A0A89F] mt-0.5",
													children: "Manage homepage introduction video, thumbnail, and section copy."
												})] })]
											}), /* @__PURE__ */ jsxs("button", {
												onClick: () => setActiveTab("intro-video"),
												className: "px-4 py-2 text-xs font-semibold text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-lg transition-colors flex items-center gap-2 cursor-pointer shrink-0",
												children: [/* @__PURE__ */ jsx(Film, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Manage Intro" })]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-6 bg-[#111514] border border-[#2A332B] rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-4",
												children: [/* @__PURE__ */ jsx("div", {
													className: "w-14 h-14 rounded-full overflow-hidden border-2 border-[#C7F36B] shrink-0 bg-[#090A0B] shadow-md",
													children: /* @__PURE__ */ jsx("img", {
														src: effectiveProfileImage,
														alt: "Active Profile Headshot",
														className: "w-full h-full object-cover object-top"
													})
												}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("h4", {
														className: "text-sm font-bold font-heading text-[#F5F5F0]",
														children: "Official Studio Headshot"
													}), /* @__PURE__ */ jsx("span", {
														className: "text-[10px] font-mono text-[#C7F36B] bg-[#171C19] border border-[#2A332B] px-1.5 py-0.2 rounded",
														children: "LIVE"
													})]
												}), /* @__PURE__ */ jsx("p", {
													className: "text-xs text-[#A0A89F] mt-0.5",
													children: "Active headshot displayed across Homepage Hero and About sections."
												})] })]
											}), /* @__PURE__ */ jsxs("button", {
												onClick: () => setActiveTab("profile"),
												className: "px-4 py-2 text-xs font-semibold text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-lg transition-colors flex items-center gap-2 cursor-pointer shrink-0",
												children: [/* @__PURE__ */ jsx(Camera, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Manage Picture" })]
											})]
										})
									]
								})]
							}),
							activeTab === "projects" && /* @__PURE__ */ jsxs("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "p-4 bg-[#111514] border border-[#2A332B] rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "relative flex-1 max-w-sm",
										children: [/* @__PURE__ */ jsx(Search, { className: "w-3.5 h-3.5 text-[#A0A89F] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ jsx("input", {
											type: "text",
											value: searchQuery,
											onChange: (e) => setSearchQuery(e.target.value),
											placeholder: "Search projects...",
											className: "w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsxs("select", {
											value: categoryFilter,
											onChange: (e) => setCategoryFilter(e.target.value),
											className: "px-2.5 py-1.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]",
											children: [/* @__PURE__ */ jsx("option", {
												value: "All",
												children: "All Categories"
											}), categories.map((c) => /* @__PURE__ */ jsx("option", {
												value: c,
												children: c
											}, c))]
										}), /* @__PURE__ */ jsxs("select", {
											value: statusFilter,
											onChange: (e) => setStatusFilter(e.target.value),
											className: "px-2.5 py-1.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]",
											children: [
												/* @__PURE__ */ jsx("option", {
													value: "All",
													children: "All Statuses"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "Published",
													children: "Published Only"
												}),
												/* @__PURE__ */ jsx("option", {
													value: "Draft",
													children: "Drafts Only"
												})
											]
										})]
									})]
								}), filteredProjects.length === 0 ? /* @__PURE__ */ jsxs("div", {
									className: "p-12 text-center bg-[#111514] border border-[#2A332B] rounded-xl space-y-3",
									children: [
										/* @__PURE__ */ jsx(Film, { className: "w-8 h-8 text-[#A0A89F] mx-auto" }),
										/* @__PURE__ */ jsx("h3", {
											className: "text-sm font-bold font-heading text-[#F5F5F0]",
											children: "No projects found"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs text-[#A0A89F]",
											children: "Try adjusting your filters or upload a new project."
										}),
										/* @__PURE__ */ jsx("button", {
											onClick: () => {
												setEditingProject(null);
												setIsFormModalOpen(true);
											},
											className: "px-4 py-2 text-xs font-bold text-[#090A0B] bg-[#C7F36B] rounded-md cursor-pointer",
											children: "Add Project"
										})
									]
								}) : /* @__PURE__ */ jsx("div", {
									className: "bg-[#111514] border border-[#2A332B] rounded-xl overflow-hidden divide-y divide-[#2A332B]",
									children: filteredProjects.map((p) => /* @__PURE__ */ jsxs("div", {
										className: "p-4 hover:bg-[#171C19]/50 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3.5 min-w-0",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "relative w-16 h-12 rounded-lg overflow-hidden bg-black border border-[#2A332B] shrink-0 group",
												children: [/* @__PURE__ */ jsx("img", {
													src: p.thumbnail_url,
													alt: p.title,
													className: "w-full h-full object-cover"
												}), p.video_url && /* @__PURE__ */ jsx("button", {
													onClick: () => setPreviewingVideoProject(p),
													className: "absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",
													title: "Preview video",
													children: /* @__PURE__ */ jsx(Play, { className: "w-4 h-4 text-[#C7F36B] fill-current" })
												})]
											}), /* @__PURE__ */ jsxs("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("span", {
														className: "font-bold text-[#F5F5F0] truncate block",
														children: p.title
													}), p.is_featured && /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 text-[#C7F36B] fill-current shrink-0" })]
												}), /* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center gap-2 text-[11px] text-[#A0A89F] font-mono mt-0.5",
													children: [
														/* @__PURE__ */ jsx("span", { children: p.category }),
														/* @__PURE__ */ jsx("span", { children: "·" }),
														/* @__PURE__ */ jsx("span", { children: p.duration || "0:30" }),
														/* @__PURE__ */ jsx("span", { children: "·" }),
														/* @__PURE__ */ jsx("span", {
															className: "text-[#C7F36B]",
															children: normalizeAspectRatio(p.aspect_ratio, p.video_width, p.video_height)
														}),
														p.brand_name && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", { children: "·" }), /* @__PURE__ */ jsx("span", {
															className: "text-[#F5F5F0]",
															children: p.brand_name
														})] })
													]
												})]
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-2 self-end sm:self-center shrink-0",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-1 border border-[#2A332B] rounded bg-[#171C19] px-1",
													children: [
														/* @__PURE__ */ jsx("button", {
															onClick: () => handleMoveOrder(p, "up"),
															className: "p-1 text-[#A0A89F] hover:text-[#F5F5F0]",
															title: "Move up",
															children: /* @__PURE__ */ jsx(ArrowUp, { className: "w-3 h-3" })
														}),
														/* @__PURE__ */ jsx("span", {
															className: "text-[10px] font-mono px-1 text-[#A0A89F]",
															children: p.display_order
														}),
														/* @__PURE__ */ jsx("button", {
															onClick: () => handleMoveOrder(p, "down"),
															className: "p-1 text-[#A0A89F] hover:text-[#F5F5F0]",
															title: "Move down",
															children: /* @__PURE__ */ jsx(ArrowDown, { className: "w-3 h-3" })
														})
													]
												}),
												/* @__PURE__ */ jsx("button", {
													onClick: () => handleTogglePublish(p),
													className: `px-2.5 py-1 rounded text-[11px] font-mono font-medium border transition-colors cursor-pointer ${p.is_published ? "bg-[#C7F36B]/15 text-[#C7F36B] border-[#C7F36B]/30" : "bg-zinc-800 text-zinc-400 border-zinc-700"}`,
													children: p.is_published ? "Published" : "Draft"
												}),
												/* @__PURE__ */ jsx("button", {
													onClick: () => handleToggleFeatured(p),
													className: `p-1.5 rounded border transition-colors cursor-pointer ${p.is_featured ? "bg-[#C7F36B]/15 text-[#C7F36B] border-[#C7F36B]/30" : "text-[#A0A89F] hover:text-[#F5F5F0] border-[#2A332B]"}`,
													title: "Toggle featured status",
													children: /* @__PURE__ */ jsx(Star, { className: `w-3.5 h-3.5 ${p.is_featured ? "fill-current" : ""}` })
												}),
												/* @__PURE__ */ jsx("button", {
													onClick: () => {
														setEditingProject(p);
														setIsFormModalOpen(true);
													},
													className: "p-1.5 text-[#A0A89F] hover:text-[#F5F5F0] hover:bg-[#171C19] rounded border border-[#2A332B] cursor-pointer",
													title: "Edit project",
													children: /* @__PURE__ */ jsx(Edit, { className: "w-3.5 h-3.5" })
												}),
												confirmDeleteId === p.id ? /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-1",
													children: [/* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => handleDeleteProject(p),
														disabled: deletingProjectId === p.id,
														className: "px-2 py-1 text-[10px] font-bold bg-rose-500 text-white rounded cursor-pointer",
														children: "Confirm"
													}), /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => setConfirmDeleteId(null),
														className: "px-2 py-1 text-[10px] text-[#A0A89F] hover:text-[#F5F5F0] border border-[#2A332B] rounded cursor-pointer",
														children: "Cancel"
													})]
												}) : /* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => handleDeleteProject(p),
													disabled: deletingProjectId === p.id,
													className: "p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded border border-[#2A332B] cursor-pointer",
													title: "Delete project",
													children: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" })
												})
											]
										})]
									}, p.id))
								})]
							}),
							activeTab === "categories" && /* @__PURE__ */ jsx("div", {
								className: "space-y-4",
								children: /* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
									children: categories.map((cat) => {
										const count = projects.filter((p) => p.category === cat).length;
										const publishedCount = projects.filter((p) => p.category === cat && p.is_published).length;
										return /* @__PURE__ */ jsxs("div", {
											className: "p-5 rounded-xl bg-[#111514] border border-[#2A332B] space-y-3",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ jsx("h3", {
														className: "font-bold font-heading text-sm text-[#F5F5F0]",
														children: cat
													}), /* @__PURE__ */ jsxs("span", {
														className: "text-xs font-mono text-[#C7F36B] bg-[#C7F36B]/10 px-2 py-0.5 rounded",
														children: [count, " Projects"]
													})]
												}),
												/* @__PURE__ */ jsxs("p", {
													className: "text-xs text-[#A0A89F]",
													children: [
														publishedCount,
														" live in public portfolio · ",
														count - publishedCount,
														" drafts"
													]
												}),
												/* @__PURE__ */ jsx("button", {
													onClick: () => {
														setCategoryFilter(cat);
														setActiveTab("projects");
													},
													className: "text-xs text-[#C7F36B] hover:underline font-semibold",
													children: "Filter & View Projects →"
												})
											]
										}, cat);
									})
								})
							}),
							activeTab === "inquiries" && /* @__PURE__ */ jsxs("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between gap-4 p-4 bg-[#111514] border border-[#2A332B] rounded-xl text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "relative flex-1 max-w-sm",
										children: [/* @__PURE__ */ jsx(Search, { className: "w-3.5 h-3.5 text-[#A0A89F] absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ jsx("input", {
											type: "text",
											value: inquirySearch,
											onChange: (e) => setInquirySearch(e.target.value),
											placeholder: "Search leads by brand or email...",
											className: "w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs text-[#F5F5F0] focus:outline-none focus:border-[#C7F36B]"
										})]
									}), /* @__PURE__ */ jsxs("span", {
										className: "text-xs font-mono text-[#A0A89F]",
										children: [
											"Total: ",
											inquiries.length,
											" (",
											unreadInquiries,
											" unread)"
										]
									})]
								}), inquiries.length === 0 ? /* @__PURE__ */ jsxs("div", {
									className: "p-12 text-center bg-[#111514] border border-[#2A332B] rounded-xl space-y-2 text-xs text-[#A0A89F]",
									children: [
										/* @__PURE__ */ jsx(MessageSquare, { className: "w-8 h-8 mx-auto text-[#A0A89F]" }),
										/* @__PURE__ */ jsx("p", {
											className: "font-semibold text-[#F5F5F0]",
											children: "No inquiries found"
										}),
										/* @__PURE__ */ jsx("p", { children: "Inquiries submitted through your contact form will be listed here." })
									]
								}) : /* @__PURE__ */ jsx("div", {
									className: "space-y-3",
									children: inquiries.filter((i) => inquirySearch === "" || (i.brand_name || i.brandName || "").toLowerCase().includes(inquirySearch.toLowerCase()) || (i.email || "").toLowerCase().includes(inquirySearch.toLowerCase()) || (i.name || "").toLowerCase().includes(inquirySearch.toLowerCase()) || (i.message || "").toLowerCase().includes(inquirySearch.toLowerCase())).map((inq) => /* @__PURE__ */ jsxs("div", {
										className: `p-5 rounded-xl border transition-all text-xs space-y-3 ${inq.is_read ? "bg-[#111514] border-[#2A332B]" : "bg-[#171C19] border-[#C7F36B]/40 shadow-sm shadow-[#C7F36B]/5"}`,
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ jsx("span", {
														className: "font-bold text-sm text-[#F5F5F0]",
														children: inq.brand_name || inq.name
													}), !inq.is_read && /* @__PURE__ */ jsx("span", {
														className: "px-2 py-0.5 rounded text-[10px] font-mono bg-[#C7F36B] text-[#090A0B] font-bold",
														children: "NEW"
													})]
												}), /* @__PURE__ */ jsxs("div", {
													className: "flex items-center gap-2 text-xs",
													children: [/* @__PURE__ */ jsx("button", {
														onClick: () => handleToggleInquiryRead(inq),
														className: "px-2.5 py-1 rounded bg-[#171C19] border border-[#2A332B] text-[#A0A89F] hover:text-[#F5F5F0] cursor-pointer",
														children: inq.is_read ? "Mark Unread" : "Mark Read"
													}), confirmDeleteId === inq.id ? /* @__PURE__ */ jsxs("div", {
														className: "flex items-center gap-1",
														children: [/* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => handleDeleteInquiry(inq.id),
															className: "px-2 py-1 text-[10px] font-bold bg-rose-500 text-white rounded cursor-pointer",
															children: "Confirm"
														}), /* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => setConfirmDeleteId(null),
															className: "px-2 py-1 text-[10px] text-[#A0A89F] border border-[#2A332B] rounded cursor-pointer",
															children: "Cancel"
														})]
													}) : /* @__PURE__ */ jsx("button", {
														type: "button",
														onClick: () => handleDeleteInquiry(inq.id),
														className: "p-1.5 text-rose-400 hover:text-rose-300 rounded bg-[#171C19] border border-[#2A332B] cursor-pointer",
														title: "Delete inquiry",
														children: /* @__PURE__ */ jsx(Trash2, { className: "w-3.5 h-3.5" })
													})]
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] text-[#A0A89F] font-mono border-y border-[#2A332B] py-2",
												children: [
													/* @__PURE__ */ jsxs("div", { children: [
														/* @__PURE__ */ jsx("span", {
															className: "text-[#A0A89F]",
															children: "Contact:"
														}),
														" ",
														/* @__PURE__ */ jsx("span", {
															className: "text-[#F5F5F0]",
															children: inq.name
														}),
														" (",
														/* @__PURE__ */ jsx("a", {
															href: `mailto:${inq.email}`,
															className: "text-[#C7F36B] hover:underline",
															children: inq.email
														}),
														")"
													] }),
													/* @__PURE__ */ jsxs("div", { children: [
														/* @__PURE__ */ jsx("span", {
															className: "text-[#A0A89F]",
															children: "Package:"
														}),
														" ",
														/* @__PURE__ */ jsx("span", {
															className: "text-[#C7F36B] font-semibold",
															children: inq.selectedPackage || inq.selected_package || "Standard Inquiry"
														})
													] }),
													/* @__PURE__ */ jsxs("div", { children: [
														/* @__PURE__ */ jsx("span", {
															className: "text-[#A0A89F]",
															children: "Scope:"
														}),
														" ",
														/* @__PURE__ */ jsxs("span", {
															className: "text-[#F5F5F0]",
															children: [inq.videoCount || inq.video_count || inq.industry || "1-2 Videos", inq.timeline ? ` · ${inq.timeline}` : ""]
														})
													] }),
													/* @__PURE__ */ jsxs("div", { children: [
														/* @__PURE__ */ jsx("span", {
															className: "text-[#A0A89F]",
															children: "Budget:"
														}),
														" ",
														/* @__PURE__ */ jsx("span", {
															className: "text-[#F5F5F0] font-medium",
															children: inq.budget
														})
													] })
												]
											}),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
												className: "text-[10px] font-mono uppercase tracking-wider text-[#A0A89F] block mb-1",
												children: "Message Brief:"
											}), /* @__PURE__ */ jsx("p", {
												className: "text-xs text-[#F5F5F0] leading-relaxed whitespace-pre-wrap bg-[#090A0B] p-3 rounded-lg border border-[#2A332B]",
												children: inq.message
											})] }),
											inq.selected_services && inq.selected_services.length > 0 && /* @__PURE__ */ jsxs("div", {
												className: "flex flex-wrap items-center gap-1.5 pt-1",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-[10px] text-[#A0A89F]",
													children: "Services requested:"
												}), inq.selected_services.map((srv) => /* @__PURE__ */ jsx("span", {
													className: "text-[10px] font-mono px-2 py-0.5 rounded bg-[#171C19] border border-[#2A332B] text-[#F5F5F0]",
													children: srv
												}, srv))]
											})
										]
									}, inq.id))
								})]
							}),
							activeTab === "intro-video" && /* @__PURE__ */ jsx(IntroVideoManager, {}),
							activeTab === "profile" && /* @__PURE__ */ jsx(ProfilePictureManager, {}),
							activeTab === "sql-setup" && /* @__PURE__ */ jsxs("div", {
								className: "bg-[#111514] border border-[#2A332B] rounded-xl p-6 space-y-6",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
										children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
											className: "text-base font-bold font-heading text-[#F5F5F0]",
											children: "Supabase SQL Schema & Admin UUID RLS Setup"
										}), /* @__PURE__ */ jsxs("p", {
											className: "text-xs text-[#A0A89F] mt-1 leading-relaxed",
											children: [
												"Execute this non-destructive script in your Supabase SQL Editor to lock all database writes, inquiry reads, and storage uploads strictly to your Admin UUID (",
												/* @__PURE__ */ jsx("code", {
													className: "text-[#C7F36B]",
													children: configuredAdminUuid || user.id
												}),
												")."
											]
										})] }), /* @__PURE__ */ jsx("button", {
											onClick: handleCopySql,
											className: "px-4 py-2 text-xs font-bold font-heading uppercase text-[#090A0B] bg-[#C7F36B] hover:bg-[#d6ff7d] rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0",
											children: copiedSql ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Copied SQL!" })] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Copy, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Copy SQL Schema" })] })
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "p-4 rounded-lg bg-[#171C19] border border-[#2A332B] text-xs space-y-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "font-semibold text-[#F5F5F0] block",
											children: "How to apply in 60 seconds:"
										}), /* @__PURE__ */ jsxs("ol", {
											className: "list-decimal pl-4 space-y-1 text-[#A0A89F]",
											children: [
												/* @__PURE__ */ jsxs("li", { children: [
													"Open the ",
													/* @__PURE__ */ jsx("a", {
														href: "https://supabase.com/dashboard/project/ogzrhiwvgahjnazeuxmg/sql",
														target: "_blank",
														rel: "noopener noreferrer",
														className: "text-[#C7F36B] hover:underline",
														children: "Supabase SQL Editor"
													}),
													"."
												] }),
												/* @__PURE__ */ jsxs("li", { children: [
													"Click ",
													/* @__PURE__ */ jsx("strong", { children: "“New query”" }),
													"."
												] }),
												/* @__PURE__ */ jsxs("li", { children: [
													"Paste the SQL script below (pre-configured with your Admin UUID) and click ",
													/* @__PURE__ */ jsx("strong", { children: "“Run”" }),
													"."
												] }),
												/* @__PURE__ */ jsxs("li", { children: [
													"Tables, storage buckets (",
													/* @__PURE__ */ jsx("code", {
														className: "text-[#F5F5F0]",
														children: "portfolio-videos"
													}),
													", ",
													/* @__PURE__ */ jsx("code", {
														className: "text-[#F5F5F0]",
														children: "portfolio-thumbnails"
													}),
													", ",
													/* @__PURE__ */ jsx("code", {
														className: "text-[#F5F5F0]",
														children: "profile-images"
													}),
													"), and ",
													/* @__PURE__ */ jsx("code", {
														className: "text-[#F5F5F0]",
														children: "auth.uid()"
													}),
													" RLS security rules will be enforced cleanly."
												] })
											]
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "relative",
										children: /* @__PURE__ */ jsx("pre", {
											className: "p-4 rounded-xl bg-[#090A0B] border border-[#2A332B] text-[11px] font-mono text-[#A0A89F] overflow-x-auto max-h-[380px] leading-relaxed",
											children: dynamicSetupSql
										})
									})
								]
							}),
							activeTab === "settings" && /* @__PURE__ */ jsxs("div", {
								className: "bg-[#111514] border border-[#2A332B] rounded-xl p-6 space-y-6 text-xs",
								children: [
									/* @__PURE__ */ jsx("h3", {
										className: "text-base font-bold font-heading text-[#F5F5F0]",
										children: "Supabase Connection & Admin UUID Security"
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "p-4 rounded-lg bg-[#171C19] border border-[#2A332B] space-y-1",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-[10px] font-mono uppercase text-[#A0A89F]",
													children: "Connected Supabase URL"
												}), /* @__PURE__ */ jsx("p", {
													className: "text-xs font-mono text-[#F5F5F0] truncate",
													children: activeSupabaseUrl
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "p-4 rounded-lg bg-[#171C19] border border-[#2A332B] space-y-1",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-[10px] font-mono uppercase text-[#A0A89F]",
													children: "Authorized Admin Email"
												}), /* @__PURE__ */ jsx("p", {
													className: "text-xs font-mono text-[#C7F36B] truncate",
													children: user.email
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "p-4 rounded-lg bg-[#171C19] border border-[#2A332B] space-y-1.5",
												children: [
													/* @__PURE__ */ jsxs("div", {
														className: "flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ jsx("span", {
															className: "text-[10px] font-mono uppercase text-[#A0A89F]",
															children: "Admin User UUID"
														}), /* @__PURE__ */ jsxs("button", {
															type: "button",
															onClick: handleCopyUuid,
															className: "text-[10px] font-mono text-[#C7F36B] hover:underline flex items-center gap-1 cursor-pointer",
															children: [copiedUuid ? /* @__PURE__ */ jsx(Check, { className: "w-3 h-3" }) : /* @__PURE__ */ jsx(Copy, { className: "w-3 h-3" }), /* @__PURE__ */ jsx("span", { children: copiedUuid ? "Copied" : "Copy UUID" })]
														})]
													}),
													/* @__PURE__ */ jsx("p", {
														className: "text-xs font-mono text-[#F5F5F0] truncate",
														title: user.id,
														children: user.id
													}),
													/* @__PURE__ */ jsx("span", {
														className: "block text-[10px] font-mono text-[#A0A89F]",
														children: adminUuidConfigured ? "VITE_ADMIN_UUID env check active" : "Tip: Set VITE_ADMIN_UUID in .env to lock frontend to this UUID"
													})
												]
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "pt-4 border-t border-[#2A332B] space-y-3",
										children: [/* @__PURE__ */ jsx("h4", {
											className: "font-bold text-[#F5F5F0]",
											children: "Security & RLS Enforcement"
										}), /* @__PURE__ */ jsxs("p", {
											className: "text-[#A0A89F] leading-relaxed",
											children: [
												"Studio writes, storage uploads, and client inquiry reads are protected by Supabase ",
												/* @__PURE__ */ jsx("code", {
													className: "text-[#F5F5F0]",
													children: "signInWithPassword"
												}),
												" JWT verification combined with PostgreSQL Row Level Security enforcing ",
												/* @__PURE__ */ jsx("code", {
													className: "text-[#C7F36B]",
													children: "auth.uid()"
												}),
												" against your Admin UUID. Public visitors only have read-only access to published projects and insert-only access for valid inquiries."
											]
										})]
									})
								]
							})
						]
					})
				]
			}),
			isFormModalOpen && /* @__PURE__ */ jsx(ProjectFormModal, {
				project: editingProject,
				onClose: () => setIsFormModalOpen(false),
				onSaved: () => {
					setIsFormModalOpen(false);
					loadData();
				}
			}),
			previewingVideoProject && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in",
				onClick: () => setPreviewingVideoProject(null),
				children: /* @__PURE__ */ jsxs("div", {
					onClick: (e) => e.stopPropagation(),
					className: `relative w-full ${getModalContainerMaxWidthClass(previewingVideoProject.aspect_ratio, previewingVideoProject.video_width, previewingVideoProject.video_height)} bg-[#111514] rounded-2xl overflow-hidden border border-[#2A332B] p-3`,
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between px-2 pb-2 text-xs font-mono text-[#A0A89F]",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "truncate pr-2 text-[#F5F5F0]",
							children: [
								previewingVideoProject.title,
								" ·",
								" ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-[#C7F36B]",
									children: normalizeAspectRatio(previewingVideoProject.aspect_ratio, previewingVideoProject.video_width, previewingVideoProject.video_height)
								})
							]
						}), /* @__PURE__ */ jsx("button", {
							onClick: () => setPreviewingVideoProject(null),
							className: "p-1 text-white hover:text-[#C7F36B] cursor-pointer",
							"aria-label": "Close preview",
							children: /* @__PURE__ */ jsx(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ jsx("div", {
						style: {
							aspectRatio: getPresentationAspectRatio(previewingVideoProject.aspect_ratio, previewingVideoProject.video_width, previewingVideoProject.video_height),
							maxHeight: "75vh"
						},
						className: "relative w-full mx-auto bg-black rounded-xl overflow-hidden flex items-center justify-center",
						children: /* @__PURE__ */ jsx("video", {
							src: previewingVideoProject.video_url,
							controls: true,
							autoPlay: true,
							className: "w-full h-full object-contain"
						})
					})]
				})
			})
		]
	});
};
export { AdminDashboard };
