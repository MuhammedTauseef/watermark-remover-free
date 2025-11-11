
import React, { useState, useCallback } from 'react';
import { removeWatermark } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setOriginalImage(file);
    setProcessedImage(null);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleProcessImage = useCallback(async () => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setProcessedImage(null);

    try {
      const resultBase64 = await removeWatermark(originalImage);
      setProcessedImage(resultBase64);
    } catch (err) {
      console.error(err);
      setError('Failed to process the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);
  
  const handleReset = () => {
      setOriginalImage(null);
      setOriginalImagePreview(null);
      setProcessedImage(null);
      setIsLoading(false);
      setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 selection:bg-teal-500 selection:text-white">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
            AI Watermark Remover
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Upload an image to magically remove watermarks using Gemini AI.
          </p>
        </header>

        <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-700">
          {!originalImagePreview && (
            <ImageUploader onImageUpload={handleImageUpload} />
          )}

          {originalImagePreview && !processedImage && !isLoading && (
            <div className="text-center flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-4">Image Ready</h2>
              <img src={originalImagePreview} alt="Preview" className="max-h-80 rounded-lg shadow-lg mb-6 border-2 border-gray-600" />
              <div className="flex space-x-4">
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 transition-all duration-300"
                  >
                    Choose Another Image
                  </button>
                  <button
                    onClick={handleProcessImage}
                    disabled={isLoading}
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg hover:from-teal-600 hover:to-blue-700 transition-all duration-300 shadow-lg"
                  >
                    Remove Watermark
                  </button>
              </div>
            </div>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center h-64">
              <Spinner />
              <p className="mt-4 text-lg text-gray-300 animate-pulse">Removing watermark, please wait...</p>
            </div>
          )}

          {error && (
            <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
              <p className="font-bold">An Error Occurred</p>
              <p>{error}</p>
               <button
                    onClick={handleReset}
                    className="mt-4 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 transition-all duration-300"
                  >
                    Try Again
                </button>
            </div>
          )}

          {processedImage && originalImagePreview && (
            <ResultDisplay
              originalImage={originalImagePreview}
              processedImage={`data:image/png;base64,${processedImage}`}
              onReset={handleReset}
            />
          )}
        </main>
        
        <footer className="text-center mt-8 text-gray-500 text-sm">
            <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
