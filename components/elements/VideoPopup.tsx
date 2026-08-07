"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const scrollY = useRef(0);

  const openModal = () => {
    scrollY.current = window.scrollY;
    setIsOpen(true);
    setVideoSrc("https://www.youtube.com/embed/L61p2uyiMSo?autoplay=1");
    document.body.classList.add("video-modal-open");
  };

  const closeModal = () => {
    setIsOpen(false);
    setVideoSrc(""); // stop video
    document.body.classList.remove("video-modal-open");
    window.scrollTo(0, scrollY.current); // restore scroll position
  };

  // Safety cleanup if component unmounts
  useEffect(() => {
    return () => {
      document.body.classList.remove("video-modal-open");
    };
  }, []);

  return (
    <div className="video-popup-box">
      {/* Play Button */}
      <button
        type="button"
        className="play-btn"
        onClick={openModal}
      >
        <i className="flaticon-play-button"></i>
      </button>

      {/* Fullscreen Modal */}
      {isOpen && (
        <div className="video-overlay" onClick={closeModal}>
          <div className="video-container" onClick={(e) => e.stopPropagation()}>
            {videoSrc && (
              <iframe
                src={videoSrc}
                title="YouTube video"
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
              />
            )}
            <button
              type="button"
              className="close-btn"
              onClick={closeModal}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
