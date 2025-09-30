import React, { useState } from 'react';
import { PlayIcon } from './icons/Icons';

interface VideoUploadAreaProps {
    title?: string;
    subtitle?: string;
}

const VideoUploadArea: React.FC<VideoUploadAreaProps> = ({ 
    title = "Film Prezentacyjny",
    subtitle = "Przeciągnij i upuść film lub kliknij aby wybrać" 
}) => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoUrl, setVideoUrl] = useState<string>('');
    const [isDragging, setIsDragging] = useState(false);

    const handleFileUpload = (file: File | unknown) => {
        // Type guard to ensure file is actually a File object
        if (file instanceof File && file.type.startsWith('video/')) {
            setVideoFile(file);
            const url = URL.createObjectURL(file);
            setVideoUrl(url);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFileUpload(files[0]);
        }
    };

    return (
        <div className="iphone-frame">
            <div className="iphone-screen">
                <div className="iphone-content">
                    {videoUrl ? (
                        <video 
                            src={videoUrl} 
                            controls 
                            className="iphone-video"
                        >
                            Twoja przeglądarka nie obsługuje odtwarzania wideo.
                        </video>
                    ) : (
                        <div 
                            className={`video-placeholder ${isDragging ? 'border-white scale-105' : ''}`}
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById(`video-input-${Math.random()}`)?.click()}
                        >
                            <div className="video-placeholder-text">
                                <div className="text-4xl mb-4">📱</div>
                                <div className="text-lg font-bold mb-2">{title}</div>
                                <div className="text-sm opacity-80">{subtitle}</div>
                                <div className="text-sm opacity-80">jak korzystać z aplikacji</div>
                                <div className="mt-4 text-xs opacity-60">
                                    <div>Obsługiwane formaty: MP4, MOV, AVI</div>
                                </div>
                                <div className="mt-4">
                                    <PlayIcon className="w-8 h-8 mx-auto opacity-60" />
                                </div>
                            </div>
                            <input
                                id={`video-input-${Math.random()}`}
                                type="file"
                                accept="video/*"
                                onChange={handleFileInput}
                                className="hidden"
                                aria-label="Wybierz plik wideo do przesłania"
                                title="Wybierz plik wideo"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VideoUploadArea;