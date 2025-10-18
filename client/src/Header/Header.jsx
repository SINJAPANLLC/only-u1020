import React, { useState } from 'react';
import { Bell, Search, Users } from 'lucide-react';
import GenderSelectionModal from './GenderModal';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Header = () => {
    const { t, i18n } = useTranslation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedGender, setSelectedGender] = useState('General Adult');
    const navigate = useNavigate();

    const handleGenderSelect = (gender) => setSelectedGender(gender.label);
    const handleConfirm = (gender) => console.log('Selected gender preference:', gender);

    // Languages you want to allow quick switching
    const languageOptions = [
        { code: 'en', label: 'EN' },
        { code: 'ja', label: '日本語' },
    ];


    return (
        <>
            <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center">
                        <img
                            src="/logo.webp"
                            alt="Fans Hub Logo"
                            className="h-8 w-auto object-contain sm:h-16"
                        />
                    </div>

                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <button
                            className="p-2 hover:bg-pink-50 rounded-full transition-colors relative"
                            onClick={() => navigate('/settings/notifications')}
                            data-testid="button-notifications"
                        >
                            <Bell className="w-5 h-5 text-gray-600" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                        </button>

                        <button
                            className="p-2 hover:bg-pink-50 rounded-full transition-colors"
                            onClick={() => navigate('/search')}
                            data-testid="button-search"
                        >
                            <Search className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Gender Selection Modal */}
            <GenderSelectionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedGender={selectedGender}
                onGenderSelect={handleGenderSelect}
                onConfirm={handleConfirm}
            />
        </>
    );
};

export default Header;
