import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/signup');
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Image 1: Hero with logo and tagline */}
            <div className="w-full">
                <img 
                    src="/images/lp-1.png" 
                    alt="Only-U プライベートSNS - あなたの推しを育てる、特別な場所。"
                    className="w-full h-auto object-cover"
                    data-testid="img-lp-hero"
                />
            </div>

            {/* Image 2: Expression - スマホに女性の写真 */}
            <div className="w-full">
                <img 
                    src="/images/lp-2.png" 
                    alt="好きなことを表現する。それだけで、推しの心に届く。"
                    className="w-full h-auto object-cover"
                    data-testid="img-lp-expression"
                />
            </div>

            {/* Image 3: You are the protagonist - あなたが主役 */}
            <div className="w-full">
                <img 
                    src="/images/lp-3.png" 
                    alt="ここでは、あなたが主役。Only-Uで、あなたの物語を始めよう。"
                    className="w-full h-auto object-cover"
                    data-testid="img-lp-protagonist"
                />
            </div>

            {/* Image 4: Monetization - 稼げるファンクラブ */}
            <div className="w-full">
                <img 
                    src="/images/lp-4.png" 
                    alt="稼げるファンクラブで、物語に彩りを"
                    className="w-full h-auto object-cover"
                    data-testid="img-lp-monetization"
                />
            </div>

            {/* Image 5: Recruitment Banner */}
            <div className="w-full">
                <img 
                    src="/images/lp-5.png" 
                    alt="RECRUIT - 運営・開発メンバー募集"
                    className="w-full h-auto object-cover"
                    data-testid="img-lp-recruit"
                />
            </div>

            {/* CTA Button Section with Pink Gradient */}
            <div className="w-full py-16 bg-gradient-to-r from-pink-400 to-pink-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" data-testid="text-cta-title">
                        Only-Uで、あなたの物語を始めよう
                    </h2>
                    <p className="text-lg md:text-xl text-white/90 mb-8" data-testid="text-cta-subtitle">
                        今すぐ無料で登録して、特別なコミュニティに参加しましょう
                    </p>
                    <button
                        onClick={handleGetStarted}
                        className="px-12 py-4 bg-white text-pink-600 font-bold text-lg rounded-full hover:scale-105 active:scale-95 transition-transform duration-200 shadow-lg hover:shadow-xl"
                        data-testid="button-get-started"
                    >
                        無料登録
                    </button>
                </div>
            </div>

            {/* Footer */}
            <div className="w-full py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex flex-col items-center md:items-start">
                            <img 
                                src="/images/logo.webp" 
                                alt="Only-U Logo" 
                                className="h-12 mb-4"
                                data-testid="img-footer-logo"
                            />
                            <p className="text-sm text-gray-600" data-testid="text-copyright">
                                © 2025 Only-U. All rights reserved.
                            </p>
                        </div>
                        <div className="flex flex-col md:flex-row gap-6 text-sm">
                            <button 
                                onClick={() => navigate('/terms')}
                                className="text-gray-600 hover:text-pink-600 transition-colors"
                                data-testid="link-terms"
                            >
                                利用規約
                            </button>
                            <button 
                                onClick={() => navigate('/privacy')}
                                className="text-gray-600 hover:text-pink-600 transition-colors"
                                data-testid="link-privacy"
                            >
                                プライバシーポリシー
                            </button>
                            <button 
                                onClick={() => navigate('/legal')}
                                className="text-gray-600 hover:text-pink-600 transition-colors"
                                data-testid="link-legal"
                            >
                                特定商取引法に基づく表記
                            </button>
                            <button 
                                onClick={() => navigate('/guidelines')}
                                className="text-gray-600 hover:text-pink-600 transition-colors"
                                data-testid="link-guidelines"
                            >
                                コンテンツガイドライン
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
