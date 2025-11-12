import { useState, useEffect } from 'react';
import { UploadPreview } from './components/UploadPreview';
import { NFTDetails } from './components/NFTDetails';
import { MintConfirmation } from './components/MintConfirmation';
import { SuccessScreen } from './components/SuccessScreen';
import { ThemeToggle } from './components/ThemeToggle';

export interface NFTData {
  file: File | null;
  preview: string;
  name: string;
  description: string;
  supply: string;
  blockchain: string;
}

export default function App() {
  const [step, setStep] = useState(1);
  const [isDark, setIsDark] = useState(false);
  const [nftData, setNftData] = useState<NFTData>({
    file: null,
    preview: '',
    name: '',
    description: '',
    supply: '',
    blockchain: 'ethereum'
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const updateNFTData = (data: Partial<NFTData>) => {
    setNftData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const resetFlow = () => {
    setStep(1);
    setNftData({
      file: null,
      preview: '',
      name: '',
      description: '',
      supply: '',
      blockchain: 'ethereum'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950 transition-colors duration-300">
      <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-indigo-600 dark:text-indigo-400 mb-2">NFT Minting Studio</h1>
          <p className="text-gray-600 dark:text-gray-400">Create and mint your NFT in 4 simple steps</p>
        </div>

        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      step >= num
                        ? 'bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {num}
                  </div>
                  <span className="text-xs mt-2 text-gray-600 dark:text-gray-400">
                    {num === 1 && 'Upload'}
                    {num === 2 && 'Details'}
                    {num === 3 && 'Confirm'}
                    {num === 4 && 'Success'}
                  </span>
                </div>
                {num < 4 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all duration-300 ${
                      step > num ? 'bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500' : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-3xl mx-auto">
          {step === 1 && (
            <UploadPreview
              nftData={nftData}
              updateNFTData={updateNFTData}
              onNext={nextStep}
            />
          )}
          {step === 2 && (
            <NFTDetails
              nftData={nftData}
              updateNFTData={updateNFTData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {step === 3 && (
            <MintConfirmation
              nftData={nftData}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}
          {step === 4 && (
            <SuccessScreen
              nftData={nftData}
              onReset={resetFlow}
            />
          )}
        </div>
      </div>
    </div>
  );
}