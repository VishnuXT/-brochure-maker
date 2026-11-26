import React, { useState } from 'react';
import { Smartphone, Laptop, Printer, Sparkles, Copy, Check, ArrowRight } from 'lucide-react';

export const MobileNotice = ({ onContinueAnyway }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="pro-mobile-notice">
      <div className="pro-mobile-card">
        {/* Status Badge */}
        <div className="pro-mobile-badge">
          <Sparkles size={14} className="text-amber-500 dark:text-amber-400" />
          <span>Mobile View In Development</span>
        </div>

        {/* Visual Device Graphics */}
        <div className="pro-mobile-devices">
          <div className="pro-device-box phone">
            <Smartphone size={32} className="text-gray-400 dark:text-gray-500" />
            <span className="pro-device-caption">Mobile View</span>
          </div>

          <div className="pro-device-arrow">
            <ArrowRight size={22} className="text-blue-500" />
          </div>

          <div className="pro-device-box laptop">
            <Laptop size={44} className="text-blue-600 dark:text-blue-400" />
            <span className="pro-device-caption active">Use Laptop / PC</span>
          </div>
        </div>

        {/* Main Headings */}
        <h1 className="pro-mobile-title">
          Please Continue with a Laptop
        </h1>
        <p className="pro-mobile-desc">
          <strong>Brochure Creator Studio</strong> is currently optimized for desktop and laptop displays to give you precise control over fold alignments, layout guides, and print margins.
        </p>

        {/* Key Desktop Features */}
        <div className="pro-mobile-features">
          <div className="pro-mobile-feature-row">
            <div className="pro-feature-bullet" />
            <span>Multi-panel fold guides & exact print bleed boundaries</span>
          </div>
          <div className="pro-mobile-feature-row">
            <div className="pro-feature-bullet" />
            <span>Drag-and-drop visual editing with real-time rulers</span>
          </div>
          <div className="pro-mobile-feature-row">
            <div className="pro-feature-bullet" />
            <span>High-resolution direct vector printing & PDF export</span>
          </div>
        </div>

        {/* Actions */}
        <div className="pro-mobile-actions">
          <button
            type="button"
            className="pro-mobile-btn-primary"
            onClick={handleCopyLink}
          >
            {copied ? (
              <>
                <Check size={16} className="text-emerald-300" />
                <span>Link Copied! Paste on your Laptop</span>
              </>
            ) : (
              <>
                <Copy size={16} />
                <span>Copy Link for your Laptop</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="pro-mobile-btn-secondary"
            onClick={onContinueAnyway}
          >
            Continue with desktop view anyway
          </button>
        </div>

        {/* Footer */}
        <div className="pro-mobile-footer">
          <Printer size={13} className="text-blue-500" />
          <span>Brochure Creator Studio • Desktop Edition</span>
        </div>
      </div>
    </div>
  );
};
