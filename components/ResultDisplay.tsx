
import React from 'react';
import DownloadIcon from './icons/DownloadIcon';

interface ResultDisplayProps {
  originalImage: string;
  processedImage: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, processedImage, onReset }) => {
    
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = 'watermark-removed.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full mb-8">
            <div className="flex flex-col items-center">
                <h3 className="text-xl font-semibold mb-3 text-gray-300">Original</h3>
                <img src={originalImage} alt="Original" className="rounded-lg shadow-xl w-full h-auto object-contain border-2 border-gray-600" />
            </div>
            <div className="flex flex-col items-center">
                <h3 className="text-xl font-semibold mb-3 text-teal-400">Watermark Removed</h3>
                <img src={processedImage} alt="Processed" className="rounded-lg shadow-xl w-full h-auto object-contain border-2 border-teal-500" />
            </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
             <button
                onClick={handleDownload}
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all duration-300 shadow-lg w-full sm:w-auto"
            >
                <DownloadIcon className="w-5 h-5 mr-2" />
                Download Image
            </button>
             <button
                onClick={onReset}
                className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 transition-all duration-300 w-full sm:w-auto"
            >
                Process Another Image
            </button>
        </div>
    </div>
  );
};

export default ResultDisplay;
