import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  introVideoService,
  IntroVideoSettings,
  DEFAULT_INTRO_VIDEO_SETTINGS,
} from '../services/introVideoService.ts';
import { useProfile } from '../context/ProfileContext.tsx';
import { aboutIsmail } from '../assets/images.ts';
import { sanitizeHttpUrl } from '../lib/security.ts';

interface IntroVideoPlayerProps {
  videoUrl: string;
  thumbnailUrl?: string;
  title?: string;
}

function formatTime(seconds: number): string {
  if (!seconds || !isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const IntroVideoPlayer: React.FC<IntroVideoPlayerProps> = ({
  videoUrl: rawVideoUrl,
  thumbnailUrl: rawThumbnailUrl,
  title = 'Creator Introduction Video',
}) => {
  const videoUrl = sanitizeHttpUrl(rawVideoUrl, { allowRelative: true, allowBlob: true }) || '';
  const thumbnailUrl = sanitizeHttpUrl(rawThumbnailUrl, { allowRelative: true, allowBlob: true }) || undefined;
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideControlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  // Set iOS/Android inline attributes for mobile WebViews
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.setAttribute('webkit-playsinline', 'true');
      video.setAttribute('x5-playsinline', 'true');
    }
  }, [videoUrl]);

  useEffect(() => {
    setHasStarted(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setVideoError(false);
    setThumbError(false);
  }, [videoUrl, thumbnailUrl]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const scheduleHideControls = useCallback(() => {
    if (hideControlsTimerRef.current) {
      clearTimeout(hideControlsTimerRef.current);
    }
    setShowControls(true);
    if (isPlaying) {
      hideControlsTimerRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2800);
    }
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (hideControlsTimerRef.current) {
        clearTimeout(hideControlsTimerRef.current);
      }
    };
  }, []);

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;

    if (!hasStarted) {
      setHasStarted(true);
    }

    if (video.paused || video.ended) {
      try {
        await video.play();
        setIsPlaying(true);
        scheduleHideControls();
      } catch (err) {
        try {
          video.muted = true;
          setIsMuted(true);
          await video.play();
          setIsPlaying(true);
          scheduleHideControls();
        } catch (retryErr) {
          console.warn('Video playback failed:', retryErr || err);
        }
      }
    } else {
      video.pause();
      setIsPlaying(false);
      setShowControls(true);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isMuted || volume === 0) {
      const restoredVol = volume > 0 ? volume : 0.8;
      video.muted = false;
      video.volume = restoredVol;
      setIsMuted(false);
      setVolume(restoredVol);
    } else {
      video.muted = true;
      setIsMuted(true);
    }
    scheduleHideControls();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const nextVol = parseFloat(e.target.value);
    const video = videoRef.current;
    setVolume(nextVol);
    if (video) {
      video.volume = nextVol;
      video.muted = nextVol === 0;
    }
    setIsMuted(nextVol === 0);
    scheduleHideControls();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const nextTime = parseFloat(e.target.value);
    const video = videoRef.current;
    if (video) {
      video.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
    scheduleHideControls();
  };

  const handleToggleFullscreen = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const container = containerRef.current;
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          await container.requestFullscreen();
        } else if (video?.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      if (video?.webkitEnterFullscreen) {
        try {
          video.webkitEnterFullscreen();
        } catch {
          // Ignore unsupported fullscreen contexts
        }
      }
    }
  };

  if (!videoUrl) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0B0C16] border border-white/10 flex items-center justify-center shadow-2xl">
        {thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt={title}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.16) 0%, rgba(11,12,22,0.9) 55%, rgba(5,5,8,0.98) 100%)',
          }}
        />
        <div className="relative z-10 text-center px-6 py-8 max-w-md space-y-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/[0.04] border border-white/15 text-[#38BDF8] flex items-center justify-center mx-auto shadow-lg shadow-[#8B5CF6]/20">
            <Film className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#C084FC]">
              <Sparkles className="w-3 h-3" /> 16:9 Studio Introduction Player
            </span>
            <p className="text-lg sm:text-xl font-bold font-heading text-[#F8FAFC]">
              Upload-Ready Studio Video Player
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Upload a creator introduction MP4 inside Admin &rarr; Intro Video Manager, or preview live AI UGC and CGI product commercials below.
            </p>
            <div className="pt-2">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold font-heading uppercase tracking-wider text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] rounded-lg hover:brightness-110 transition-all min-h-[44px]"
              >
                Watch Portfolio Showcase
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={scheduleHideControls}
      onTouchStart={scheduleHideControls}
      onMouseLeave={() => {
        if (isPlaying) setShowControls(false);
      }}
      className="relative w-full aspect-video min-h-[180px] rounded-2xl overflow-hidden bg-black border border-white/10 hover:border-[#38BDF8]/60 transition-colors shadow-2xl select-none group"
    >
      <video
        ref={videoRef}
        src={videoUrl}
        poster={!thumbError && thumbnailUrl ? thumbnailUrl : undefined}
        width={1280}
        height={720}
        playsInline
        muted={isMuted}
        preload="metadata"
        onClick={handleTogglePlay}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setVideoError(false);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          setIsPlaying(false);
          setShowControls(true);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setShowControls(true);
        }}
        onError={() => setVideoError(true)}
        className="block w-full h-full object-contain bg-black cursor-pointer"
      />

      {!hasStarted && (
        <div
          onClick={handleTogglePlay}
          className="absolute inset-0 z-20 cursor-pointer flex items-center justify-center bg-[#050508]"
        >
          {thumbnailUrl && !thumbError ? (
            <img
              src={thumbnailUrl}
              alt={`${title} — creator introduction video thumbnail`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              onError={() => setThumbError(true)}
              className="block w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          ) : (
            <div
              className="w-full h-full bg-[#0B0C16]"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.18) 0%, rgba(11,12,22,0.92) 60%, #050508 100%)',
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25 pointer-events-none" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePlay();
            }}
            aria-label="Play introduction video"
            className="relative z-10 flex flex-col items-center gap-3 focus:outline-none cursor-pointer group/play"
          >
            <span className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white shadow-[0_0_45px_rgba(139,92,246,0.55)] transition-all duration-300 group-hover/play:scale-110">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1 fill-current" />
            </span>
            <span className="px-4 py-1.5 rounded-md bg-black/80 border border-white/15 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#F8FAFC]">
              Watch Studio Introduction
            </span>
          </button>
        </div>
      )}

      {videoError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-black/90 p-6 text-center">
          <p className="text-xs sm:text-sm text-rose-400">
            Unable to load video stream. Please check your connection and try again.
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setVideoError(false);
              videoRef.current?.load();
            }}
            className="px-4 py-2 text-xs font-bold font-heading uppercase bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white rounded-md cursor-pointer min-h-[44px]"
          >
            Retry Video
          </button>
        </div>
      )}

      {hasStarted && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/95 via-black/75 to-transparent pt-8 pb-3 px-3 sm:px-5 transition-opacity duration-300 ${
            showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="relative w-full mb-2.5 flex items-center">
            <div className="relative w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] transition-all duration-100"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek video position"
              className="absolute inset-0 w-full h-6 opacity-0 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-3 text-xs text-[#F8FAFC]">
            <div className="flex items-center gap-2 sm:gap-3.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="min-w-[44px] min-h-[44px] p-2 rounded-lg bg-white/10 hover:bg-[#8B5CF6] text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="min-w-[44px] min-h-[44px] p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4 text-[#94A3B8]" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#38BDF8]" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume"
                  className="hidden sm:block w-20 accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                <span className="text-[#F8FAFC]">{formatTime(currentTime)}</span> / {formatTime(duration)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="min-w-[44px] min-h-[44px] p-2 rounded-lg bg-white/10 hover:bg-[#38BDF8] hover:text-black transition-colors flex items-center justify-center cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

interface IntroVideoSectionProps {
  refreshTrigger?: number;
  initialSettings?: IntroVideoSettings | null;
}

export const IntroVideoSection: React.FC<IntroVideoSectionProps> = ({
  refreshTrigger = 0,
  initialSettings,
}) => {
  const { effectiveProfileImage } = useProfile();
  const [settings, setSettings] = useState<IntroVideoSettings>(
    initialSettings || DEFAULT_INTRO_VIDEO_SETTINGS
  );
  const [loaded, setLoaded] = useState(Boolean(initialSettings));

  useEffect(() => {
    let active = true;
    introVideoService.getIntroVideoSettings().then((res) => {
      if (active) {
        setSettings(res);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, [refreshTrigger]);

  if (loaded && !settings.is_published) {
    return null;
  }

  return (
    <section
      id="intro-video"
      className="py-18 sm:py-24 bg-[#07080F] border-t border-white/[0.08] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[740px] h-[260px] sm:h-[380px] bg-gradient-to-r from-[#8B5CF6]/10 via-[#6366F1]/8 to-[#38BDF8]/10 blur-[130px] pointer-events-none rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-10 sm:mb-12"
        >
          <div className="text-xs font-semibold tracking-widest text-[#38BDF8] uppercase font-mono mb-3">
            {settings.heading || DEFAULT_INTRO_VIDEO_SETTINGS.heading}
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-heading text-[#F8FAFC] tracking-[-0.02em] leading-[1.1] mb-4 [text-wrap:balance]">
            {settings.subheading || DEFAULT_INTRO_VIDEO_SETTINGS.subheading}
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed font-sans max-w-2xl mx-auto">
            {settings.description || DEFAULT_INTRO_VIDEO_SETTINGS.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative bg-[#0B0C16]/80 backdrop-blur-xl border border-white/15 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
            <div
              aria-hidden="true"
              className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6]/20 via-transparent to-[#38BDF8]/20 rounded-3xl blur-lg -z-10 pointer-events-none"
            />

            <div className="flex items-center justify-between gap-2 px-1.5 sm:px-2 pb-2.5 text-[10px] sm:text-xs font-mono text-[#94A3B8]">
              <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                <img
                  src={effectiveProfileImage}
                  alt="Ismail Sarder — AI UGC Video Ads Creator portrait"
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.src !== aboutIsmail) {
                      e.currentTarget.src = aboutIsmail;
                    }
                  }}
                  className="block shrink-0 w-6 h-6 rounded-full object-cover object-top border border-[#8B5CF6]/70"
                />
                <span className="text-[#F8FAFC] font-semibold truncate">ISMAIL SARDER STUDIO</span>
              </div>
              <span className="text-[#38BDF8] shrink-0">16:9 CREATOR INTRO</span>
            </div>

            <IntroVideoPlayer
              videoUrl={settings.video_url}
              thumbnailUrl={settings.thumbnail_url}
              title={settings.subheading || 'Meet Ismail Sarder — Creator Introduction'}
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-[10px] sm:text-xs font-mono text-[#94A3B8]">
              <span>AI UGC · CGI PRODUCT ADS · AI SPOKESPERSON VIDEOS</span>
              <span className="text-[#C084FC]">CREATIVE APPROACH &amp; SERVICES</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
