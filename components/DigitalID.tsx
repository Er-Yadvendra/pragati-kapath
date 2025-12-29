'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { Play, Upload, Download } from 'lucide-react';
import Image from 'next/image';

// Media wall data (placeholder - can be replaced with real data)
const mediaItems = [
  { id: 1, thumbnail: '/images/rally-1.jpg', title: 'Rally 1' },
  { id: 2, thumbnail: '/images/rally-2.jpg', title: 'Rally 2' },
  { id: 3, thumbnail: '/images/development-1.jpg', title: 'Development 1' },
  { id: 4, thumbnail: '/images/development-2.jpg', title: 'Development 2' },
  { id: 5, thumbnail: '/images/rally-3.jpg', title: 'Rally 3' },
  { id: 6, thumbnail: '/images/development-3.jpg', title: 'Development 3' },
];

export default function DigitalID() {
  const { language } = useLanguage();
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('');
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  const [photoPosition, setPhotoPosition] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Handle photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // 3D tilt effect with mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Normalize mouse position to -0.5 to 0.5
      mouseX.set((e.clientX - centerX) / rect.width);
      mouseY.set((e.clientY - centerY) / rect.height);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Download card as high-quality image
  const handleDownload = async () => {
    if (!cardRef.current) return;

    setIsDownloading(true);
    try {
      // Dynamic import for html-to-image
      const { toPng } = await import('html-to-image');
      
      const dataUrl = await toPng(cardRef.current, {
        quality: 1.0,
        pixelRatio: 3, // 3x scale for 4K quality
        backgroundColor: 'transparent',
      });

      const link = document.createElement('a');
      link.download = `samajwadi-digital-identity-${name || 'card'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error: any) {
      console.error('Error downloading card:', error);
      if (error?.message?.includes('Cannot find module') || error?.code === 'MODULE_NOT_FOUND') {
        alert(language === 'hi' 
          ? 'डाउनलोड सुविधा उपलब्ध नहीं है। कृपया html-to-image पैकेज इंस्टॉल करें: npm install html-to-image'
          : 'Download feature not available. Please install html-to-image package: npm install html-to-image');
      } else {
        alert(language === 'hi' 
          ? 'डाउनलोड करते समय त्रुटि हुई।'
          : 'Error downloading card.');
      }
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      className="relative w-full bg-[#FBFBFB] min-h-screen py-64 overflow-hidden"
      id="pulse"
    >
      {/* PDA Watermark Pattern Background */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            #ED1C24 10px,
            #ED1C24 20px
          )`,
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2
            className="font-teko font-bold mb-6"
            style={{
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              color: '#1A1A1A',
              letterSpacing: '0.05em',
              lineHeight: 1.1,
            }}
          >
            {language === 'hi' ? 'डिजिटल पहचान' : 'Digital Identity'}
          </h2>
          <p
            className={`${
              language === 'hi' ? 'font-hind' : 'font-inter'
            } font-light`}
            style={{
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
              color: '#000000',
              opacity: 0.6,
              letterSpacing: '0.1em',
            }}
          >
            {language === 'hi'
              ? 'अपनी डिजिटल पहचान बनाएं'
              : 'Create Your Digital Identity'}
          </p>
        </div>

        {/* ID Card Generator Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          {/* Form Section */}
          <div className="space-y-8">
            <div>
              <label
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } block mb-4 text-sm font-medium`}
                style={{ color: '#1A1A1A', letterSpacing: '0.05em' }}
              >
                {language === 'hi' ? 'नाम' : 'Name'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={language === 'hi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } w-full bg-transparent border-0 border-b-2 focus:outline-none focus:border-[#ED1C24] transition-colors duration-300`}
                style={{
                  padding: '12px 0',
                  fontSize: '1.125rem',
                  color: '#1A1A1A',
                  borderColor: '#E0E0E0',
                  boxShadow: 'none',
                }}
              />
            </div>

            <div>
              <label
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } block mb-4 text-sm font-medium`}
                style={{ color: '#1A1A1A', letterSpacing: '0.05em' }}
              >
                {language === 'hi' ? 'जिला' : 'District'}
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder={language === 'hi' ? 'अपना जिला दर्ज करें' : 'Enter your district'}
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } w-full bg-transparent border-0 border-b-2 focus:outline-none focus:border-[#ED1C24] transition-colors duration-300`}
                style={{
                  padding: '12px 0',
                  fontSize: '1.125rem',
                  color: '#1A1A1A',
                  borderColor: '#E0E0E0',
                  boxShadow: 'none',
                }}
              />
            </div>

            {/* Photo Upload Field */}
            <div>
              <label
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } block mb-4 text-sm font-medium`}
                style={{ color: '#1A1A1A', letterSpacing: '0.05em' }}
              >
                {language === 'hi' ? 'फोटो अपलोड करें' : 'Upload Photo'}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                id="photo-upload"
              />
              <label
                htmlFor="photo-upload"
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-lg border-2 border-dashed transition-all duration-300 group-hover:border-[#ED1C24] group-hover:bg-[#ED1C24]/5"
                  style={{
                    borderColor: uploadedPhoto ? '#ED1C24' : '#E0E0E0',
                  }}
                >
                  <Upload
                    size={20}
                    style={{
                      color: uploadedPhoto ? '#ED1C24' : '#999999',
                    }}
                  />
                </div>
                <span
                  className={`${
                    language === 'hi' ? 'font-hind' : 'font-inter'
                  } text-sm`}
                  style={{
                    color: uploadedPhoto ? '#ED1C24' : '#666666',
                  }}
                >
                  {uploadedPhoto
                    ? language === 'hi'
                      ? 'फोटो अपलोड हो गई'
                      : 'Photo Uploaded'
                    : language === 'hi'
                    ? 'फोटो चुनें'
                    : 'Choose Photo'}
                </span>
              </label>
            </div>

            {/* Photo Position Adjustment Controls */}
            {uploadedPhoto && (
              <div className="space-y-4 p-4 rounded-lg border-2 border-[#ED1C24]/20 bg-[#ED1C24]/5">
                <p
                  className={`${
                    language === 'hi' ? 'font-hind' : 'font-inter'
                  } text-sm font-medium mb-3`}
                  style={{ color: '#1A1A1A' }}
                >
                  {language === 'hi' ? 'फोटो स्थान समायोजित करें (चेहरा स्पष्ट दिखे)' : 'Adjust Photo Position (Make Face Clearly Visible)'}
                </p>
                
                {/* X Position Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } text-xs`}
                      style={{ color: '#666666' }}
                    >
                      {language === 'hi' ? 'बाएं-दाएं' : 'Left-Right (X)'}
                    </span>
                    <span
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } text-xs font-bold`}
                      style={{ color: '#ED1C24' }}
                    >
                      {Math.round(photoPosition.x)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={photoPosition.x}
                    onChange={(e) => {
                      const newX = Number(e.target.value);
                      setPhotoPosition(prev => ({ ...prev, x: newX }));
                    }}
                    onInput={(e) => {
                      const newX = Number((e.target as HTMLInputElement).value);
                      setPhotoPosition(prev => ({ ...prev, x: newX }));
                    }}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #ED1C24 0%, #ED1C24 ${photoPosition.x}%, #E0E0E0 ${photoPosition.x}%, #E0E0E0 100%)`,
                    }}
                  />
                </div>

                {/* Y Position Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } text-xs`}
                      style={{ color: '#666666' }}
                    >
                      {language === 'hi' ? 'ऊपर-नीचे' : 'Up-Down (Y)'}
                    </span>
                    <span
                      className={`${
                        language === 'hi' ? 'font-hind' : 'font-inter'
                      } text-xs font-bold`}
                      style={{ color: '#ED1C24' }}
                    >
                      {Math.round(photoPosition.y)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={photoPosition.y}
                    onChange={(e) => {
                      const newY = Number(e.target.value);
                      setPhotoPosition(prev => ({ ...prev, y: newY }));
                    }}
                    onInput={(e) => {
                      const newY = Number((e.target as HTMLInputElement).value);
                      setPhotoPosition(prev => ({ ...prev, y: newY }));
                    }}
                    className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #ED1C24 0%, #ED1C24 ${photoPosition.y}%, #E0E0E0 ${photoPosition.y}%, #E0E0E0 100%)`,
                    }}
                  />
                </div>

                {/* Quick Reset Button */}
                <button
                  onClick={() => setPhotoPosition({ x: 50, y: 50 })}
                  className="w-full px-4 py-2 rounded-lg font-hind text-sm font-medium transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(237, 28, 36, 0.1)',
                    color: '#ED1C24',
                    border: '1px solid rgba(237, 28, 36, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(237, 28, 36, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(237, 28, 36, 0.1)';
                  }}
                >
                  {language === 'hi' ? 'केंद्र में रखें' : 'Reset to Center'}
                </button>
              </div>
            )}

            {/* Download Button - Enhanced */}
            <div className="space-y-2">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg font-teko font-bold text-white uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: '#ED1C24',
                  boxShadow: '0 4px 15px rgba(237, 28, 36, 0.3)',
                }}
                onMouseEnter={(e) => {
                  if (!isDownloading) {
                    e.currentTarget.style.transform = 'scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(237, 28, 36, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(237, 28, 36, 0.3)';
                }}
              >
                <Download size={20} />
                {isDownloading
                  ? (language === 'hi' ? 'डाउनलोड हो रहा है...' : 'Downloading...')
                  : (language === 'hi' ? 'कार्ड डाउनलोड करें (4K)' : 'Download Card (4K)')}
              </button>
              <p
                className={`${
                  language === 'hi' ? 'font-hind' : 'font-inter'
                } text-xs text-center`}
                style={{ color: '#666666', opacity: 0.7 }}
              >
                {language === 'hi' 
                  ? 'उच्च गुणवत्ता PNG (3x रिज़ॉल्यूशन)' 
                  : 'High-quality PNG (3x resolution)'}
              </p>
            </div>
          </div>

          {/* Premium 16:9 Digital ID Card */}
          <div
            className="flex items-center justify-center"
            style={{
              perspective: '1000px',
              perspectiveOrigin: 'center center',
            }}
          >
            <motion.div
              ref={cardRef}
              className="relative"
              style={{
                width: '640px',
                height: '360px',
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Premium Card Container */}
              <div
                className="relative w-full h-full rounded-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #8B0000 0%, #ED1C24 50%, #660000 100%)',
                  boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                }}
              >
                {/* Ghost Style Bicycle Background - Full Card (Larger Size) */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    zIndex: 2,
                    backgroundImage: 'url(/images/bicycle.png)',
                    backgroundSize: '120%',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    opacity: 0.2,
                    filter: 'brightness(0) invert(1)',
                    mixBlendMode: 'screen',
                  }}
                />

                {/* Glassmorphism Data Area */}
                <div
                  className="absolute inset-0 backdrop-blur-lg"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
                    zIndex: 3,
                  }}
                />

                {/* Card Content */}
                <div className="relative z-10 h-full p-6 flex flex-col">
                  {/* Top Section - Leadership Portraits */}
                  <div className="flex items-start justify-between mb-4">
                    {/* Netaji Photo - Left Top */}
                    <div
                      className="relative w-20 h-20 rounded-full overflow-hidden"
                      style={{
                        border: '3px solid rgba(255, 215, 0, 0.5)',
                        boxShadow: '0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2)',
                      }}
                    >
                      <Image
                        src="/images/netaji.jpeg"
                        alt="Shri Mulayam Singh Yadav"
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* SIM Card Chip - Left */}
                    <div
                      className="absolute left-6 bottom-6 w-12 h-10 rounded-md"
                      style={{
                        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(255, 215, 0, 0.4)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="w-8 h-6 rounded-sm"
                          style={{
                            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                          }}
                        />
                      </div>
                    </div>

                    {/* Akhilesh Yadav Photo - Right Top */}
                    <div
                      className="relative w-20 h-20 rounded-full overflow-hidden"
                      style={{
                        border: '3px solid rgba(255, 215, 0, 0.5)',
                        boxShadow: '0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2)',
                      }}
                    >
                      <Image
                        src="/images/akhilesh-color.jpg"
                        alt="Akhilesh Yadav"
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Center Section - User Data */}
                  <div className="flex-1 flex items-center justify-between gap-8">
                    {/* Center-Left: User Photo with Position Adjustment */}
                    <div className="flex-shrink-0 relative group">
                      {uploadedPhoto ? (
                        <div
                          className="relative w-32 h-32 rounded-full overflow-hidden cursor-move"
                          style={{
                            border: '4px solid rgba(255, 255, 255, 0.9)',
                            boxShadow: '0 0 30px rgba(255, 255, 255, 0.5), 0 0 60px rgba(255, 255, 255, 0.3)',
                          }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            const handleMouseMove = (moveEvent: MouseEvent) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const parentRect = cardRef.current?.getBoundingClientRect();
                              if (parentRect) {
                                const x = ((moveEvent.clientX - parentRect.left - rect.width / 2) / (rect.width * 2)) * 100 + 50;
                                const y = ((moveEvent.clientY - parentRect.top - rect.height / 2) / (rect.height * 2)) * 100 + 50;
                                setPhotoPosition({
                                  x: Math.max(0, Math.min(100, x)),
                                  y: Math.max(0, Math.min(100, y)),
                                });
                              }
                            };
                            const handleMouseUp = () => {
                              window.removeEventListener('mousemove', handleMouseMove);
                              window.removeEventListener('mouseup', handleMouseUp);
                            };
                            window.addEventListener('mousemove', handleMouseMove);
                            window.addEventListener('mouseup', handleMouseUp);
                          }}
                        >
                          <img
                            src={uploadedPhoto}
                            alt="Profile"
                            className="w-full h-full object-cover"
                            style={{
                              objectPosition: `${photoPosition.x}% ${photoPosition.y}%`,
                              transition: 'object-position 0.1s ease-out',
                            }}
                          />
                          {/* Drag indicator overlay */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                            <span
                              className="text-white text-xs font-bold bg-black/70 px-3 py-1.5 rounded-full backdrop-blur-sm"
                              style={{
                                fontFamily: language === 'hi' ? 'Hind, sans-serif' : 'Inter, sans-serif',
                              }}
                            >
                              {language === 'hi' ? 'खींचें' : 'Drag'}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="relative w-32 h-32 rounded-full flex items-center justify-center"
                          style={{
                            border: '4px solid rgba(255, 255, 255, 0.9)',
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.1) 100%)',
                            boxShadow: '0 0 30px rgba(255, 255, 255, 0.5), 0 0 60px rgba(255, 255, 255, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.2)',
                          }}
                        >
                          {/* Glowing Digital Soldier Silhouette */}
                          <svg
                            width="80"
                            height="80"
                            viewBox="0 0 80 80"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx="40"
                              cy="40"
                              r="35"
                              fill="rgba(255, 255, 255, 0.3)"
                              style={{
                                filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))',
                              }}
                            />
                            <path
                              d="M40 20 L50 35 L45 40 L40 35 L35 40 L30 35 Z"
                              fill="rgba(255, 255, 255, 0.9)"
                              style={{
                                filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 1))',
                              }}
                            />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Center-Right: User Info */}
                    <div className="flex-1">
                      {/* Title */}
                      <h3
                        className="font-teko font-bold mb-3"
                        style={{
                          fontSize: '1.5rem',
                          color: '#FFD700',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
                        }}
                      >
                        {language === 'hi' ? 'समाजवादी डिजिटल पहचान' : 'Samajwadi Digital Identity'}
                      </h3>

                      {/* Name */}
                      <h4
                        className="font-teko font-bold mb-2"
                        style={{
                          fontSize: '2.5rem',
                          color: '#FFFFFF',
                          letterSpacing: '0.05em',
                          textShadow: '0 2px 15px rgba(0, 0, 0, 0.6)',
                          lineHeight: 1.1,
                        }}
                      >
                        {name || (language === 'hi' ? 'नाम' : 'Name')}
                      </h4>

                      {/* District with Red Accent Tag */}
                      <div className="flex items-center gap-3">
                        <span
                          className={`${
                            language === 'hi' ? 'font-hind' : 'font-inter'
                          } font-medium`}
                          style={{
                            fontSize: '1.125rem',
                            color: '#FFFFFF',
                            textShadow: '0 1px 5px rgba(0, 0, 0, 0.5)',
                          }}
                        >
                          {district || (language === 'hi' ? 'जिला' : 'District')}
                        </span>
                        <span
                          className="px-3 py-1 rounded-full font-hind font-bold text-xs uppercase"
                          style={{
                            backgroundColor: '#22C55E',
                            color: '#FFFFFF',
                            boxShadow: '0 2px 8px rgba(34, 197, 94, 0.6)',
                          }}
                        >
                          {language === 'hi' ? 'सक्रिय' : 'Active'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section - Signature */}
                  <div className="mt-auto flex justify-end">
                    <div className="relative">
                      <div
                        className="font-teko font-bold italic"
                        style={{
                          fontSize: '1.25rem',
                          color: 'rgba(255, 255, 255, 0.9)',
                          textShadow: '0 1px 5px rgba(0, 0, 0, 0.5)',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {language === 'hi' ? 'अखिलेश यादव' : 'Akhilesh Yadav'}
                      </div>
                      <div
                        className="absolute -bottom-1 left-0 right-0 h-0.5"
                        style={{
                          background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.8), transparent)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Media Wall - Masonry Grid */}
        <div className="mb-16">
          <h3
            className="font-teko font-bold mb-8 text-center"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#1A1A1A',
              letterSpacing: '0.05em',
            }}
          >
            {language === 'hi' ? 'मीडिया दीवार' : 'Media Wall'}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mediaItems.map((item) => (
              <motion.div
                key={item.id}
                className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group"
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${item.thumbnail})`,
                    filter: 'brightness(0.7)',
                  }}
                >
                  {/* Fallback gradient */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(237, 28, 36, 0.8) 0%, rgba(26, 26, 26, 0.9) 100%)',
                    }}
                  />
                </div>

                {/* Play Icon - Magnetic Effect */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    <Play
                      size={32}
                      fill="white"
                      color="white"
                      style={{ marginLeft: '4px' }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
