
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDownIcon } from '../components/icons/Icons';

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: '',
        subject: '',
        message: ''
    });

    const questionCategories = [
        { value: 'general', label: 'Pytanie ogólne', hint: 'Pytania dotyczące platformy, funkcji lub usług' },
        { value: 'business', label: 'Wsparcie dla firm', hint: 'Rejestracja firmy, profil, zarządzanie kontem biznesowym' },
        { value: 'ads', label: 'Reklamy i promocje', hint: 'Tworzenie reklam, promocje, okazje, widoczność' },
        { value: 'account', label: 'Konto i płatności', hint: 'Problemy z kontem, subskrypcje, faktury, płatności' },
        { value: 'technical', label: 'Problem techniczny', hint: 'Błędy, problemy z działaniem aplikacji' },
        { value: 'other', label: 'Inne', hint: 'Pozostałe pytania lub sugestie' }
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Here you would normally send the data to your backend
        alert('Twoje zapytanie zostało wysłane! Skontaktujemy się z Tobą wkrótce.');
    };

    const selectedCategoryHint = questionCategories.find(cat => cat.value === formData.category)?.hint;

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                    <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                        Twoje Imię *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-gray-400 focus:border-purple-400 focus:bg-white/30 transition-all duration-300"
                        placeholder="Wpisz swoje imię"
                    />
                </div>
                
                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                    <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                        Adres E-mail *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-gray-400 focus:border-purple-400 focus:bg-white/30 transition-all duration-300"
                        placeholder="twoj@email.com"
                    />
                </div>
            </div>

            {/* Category Selection */}
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Kategoria pytania *
                </label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    aria-label="Wybierz kategorię pytania"
                    className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-[var(--text-primary)] focus:border-purple-400 focus:bg-white/30 transition-all duration-300"
                >
                    <option value="">Wybierz kategorię swojego pytania</option>
                    {questionCategories.map(category => (
                        <option key={category.value} value={category.value}>
                            {category.label}
                        </option>
                    ))}
                </select>
                {selectedCategoryHint && (
                    <div className="mt-3 p-3 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 rounded-xl border border-white/20">
                        <p className="text-sm text-[var(--text-secondary)]">
                            💡 {selectedCategoryHint}
                        </p>
                    </div>
                )}
            </div>

            {/* Subject */}
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Temat *
                </label>
                <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-gray-400 focus:border-purple-400 focus:bg-white/30 transition-all duration-300"
                    placeholder="Krótko opisz swoje pytanie"
                />
            </div>

            {/* Message */}
            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30">
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Wiadomość *
                </label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-[var(--text-primary)] placeholder-gray-400 focus:border-purple-400 focus:bg-white/30 transition-all duration-300 resize-none"
                    placeholder="Opisz szczegółowo swoje pytanie lub problem. Im więcej informacji podasz, tym lepiej będziemy mogli Ci pomóc."
                />
                <div className="mt-2 text-xs text-[var(--text-secondary)]">
                    Podpowiedzi dla lepszego opisu:
                    <br />• Opisz krok po kroku co robiłeś
                    <br />• Dołącz informacje o błędach (jeśli występują)
                    <br />• Wspomnij na jakim urządzeniu korzystasz
                </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
                <button
                    type="submit"
                    className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 hover:from-purple-700 hover:via-blue-700 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 border-2 border-white/20"
                >
                    <span className="flex items-center gap-2">
                        📧 Wyślij Wiadomość
                    </span>
                </button>
            </div>
        </form>
    );
};

const faqCategories = [
    {
        title: 'Ogólne',
        icon: '🌟',
        items: [
            {
                q: 'Czym jest Tik in de buurt?',
                a: 'Tik in de buurt to nowoczesna platforma marketingowa zaprojektowana, aby łączyć lokalne firmy z klientami w ich mieście za pomocą angażujących reklam wideo i zdjęciowych.'
            },
            {
                q: 'Czy korzystanie z platformy jest darmowe?',
                a: 'Przeglądanie ogłoszeń i profili firm jest całkowicie bezpłatne dla wszystkich użytkowników. Dla firm oferujemy przystępne cenowo plany subskrypcji, aby mogły publikować reklamy i zarządzać profesjonalnym profilem.'
            },
            {
                q: 'W jakich miastach działa platforma?',
                a: 'Obecnie działamy w głównych miastach Holandii, w tym w Hadze, Rotterdamie i Amsterdamie. Stale rozszerzamy działalność na nowe obszary. Plan na 2027 to pokrycie całej Holandii.'
            }
        ]
    },
    {
        title: 'Dla Firm',
        icon: '🏢',
        items: [
            {
                q: 'Jak zarejestrować swoją firmę?',
                a: 'Możesz się zarejestrować, klikając przycisk \'Zaloguj się / Zacznij\' na stronie głównej, a następnie wybierając opcję rejestracji firmy. Kreator krok po kroku poprowadzi Cię przez cały proces.'
            },
            {
                q: 'Jak mogę poprawić widoczność mojego profilu?',
                a: 'Kompletny profil ma wyższą pozycję w rankingu. Upewnij się, że wypełniłeś wszystkie dane w \'Ustawieniach\', wgrałeś wysokiej jakości zdjęcia do galerii, regularnie publikujesz aktualizacje na swojej \'Tablicy\' i zachęcasz klientów do zostawiania opinii.'
            },
            {
                q: 'Czym jest \'Tablica\'?',
                a: '\'Tablica\' (Wall) to własna oś czasu Twojej firmy na stronie profilowej. Możesz publikować krótkie aktualizacje tekstowe, zdjęcia i ogłoszenia, aby utrzymać zaangażowanie swoich obserwatorów, całkowicie za darmo.'
            }
        ]
    },
    {
        title: 'Reklamy i Promocje',
        icon: '📢',
        items: [
            {
                q: 'Jakie rodzaje reklam mogę tworzyć?',
                a: 'Możesz tworzyć pionowe reklamy wideo (jak na TikTok/Reels), reklamy graficzne (pojedyncze lub kolaż) oraz specjalistyczne ogłoszenia dotyczące nieruchomości.'
            },
            {
                q: 'Jak działają \'Okazje\'?',
                a: 'Tworząc reklamę, możesz dodać procent zniżki. Spowoduje to automatyczne umieszczenie Twojej reklamy na naszej specjalnej stronie \'Okazje\', co zapewni jej dodatkową widoczność wśród łowców okazji. Reguła tej tablicy to minimum przecena -35%.'
            }
        ]
    },
    {
        title: 'Konto i Płatności',
        icon: '💳',
        items: [
            {
                q: 'Jak zmienić hasło?',
                a: 'Możesz zmienić swoje hasło w \'Ustawieniach\' na stronie swojego konta.'
            },
            {
                q: 'Jak mogę zasubskrybować plan?',
                a: 'Jeśli posiadasz profil firmowy, przejdź do strony \'Konto\' z paska bocznego panelu. Tam zobaczysz dostępne plany subskrypcji.'
            },
            {
                q: 'Gdzie mogę znaleźć moje faktury?',
                a: 'Twoja historia rozliczeń i faktury są dostępne na stronie \'Konto\' w panelu Twojej firmy.'
            },
            {
                q: 'Jak anulować subskrypcję?',
                a: 'Możesz zarządzać swoją subskrypcją lub ją anulować w dowolnym momencie na stronie \'Konto\'. Jeśli anulujesz, Twoja subskrypcja pozostanie aktywna do końca bieżącego okresu rozliczeniowego.'
            }
        ]
    }
];

const SupportPage: React.FC = () => {
    const { t } = useTranslation();
    const [activeFaq, setActiveFaq] = useState<string | null>(null);
    
    const toggleFaq = (key: string) => {
        setActiveFaq(activeFaq === key ? null : key);
    };

    return (
        <div className="flex-grow">
            {/* Modern Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        {/* Live Badge Frame */}
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Centrum Wsparcia Live</span>
                        </div>
                        
                        {/* Main Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                Centrum Wsparcia
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                Znajdź odpowiedzi na swoje pytania lub skontaktuj się z naszym zespołem wsparcia
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* FAQ Categories Grid */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/30 to-pink-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {faqCategories.map((category, catIndex) => (
                                <div key={catIndex} className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    {/* Category Header */}
                                    <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/40 mb-6">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{category.icon}</span>
                                            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                                {category.title}
                                            </h2>
                                        </div>
                                    </div>
                                    
                                    {/* FAQ Items */}
                                    <div className="space-y-4">
                                        {category.items.map((faq, itemIndex) => {
                                            const faqKey = `${catIndex}-${itemIndex}`;
                                            return (
                                                <div key={faqKey} className="bg-white/15 backdrop-blur-md rounded-2xl border border-white/30 overflow-hidden hover:bg-white/20 transition-all duration-300">
                                                    <button
                                                        onClick={() => toggleFaq(faqKey)}
                                                        className="w-full flex justify-between items-center p-6 text-left font-semibold text-[var(--text-primary)] hover:bg-white/10 transition-colors group"
                                                    >
                                                        <span className="pr-4">{faq.q}</span>
                                                        <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${activeFaq === faqKey ? 'rotate-180' : ''}`} />
                                                    </button>
                                                    <div
                                                        className={`grid transition-all duration-500 ease-in-out ${activeFaq === faqKey ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                                                    >
                                                        <div className="overflow-hidden">
                                                            <div className="bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl mx-4 mb-4 p-4 border border-white/25">
                                                                <p className="text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-600/5 via-blue-600/5 to-pink-500/5"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto">
                        {/* Contact Form Header */}
                        <div className="text-center mb-12">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl">
                                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent mb-4">
                                    Nadal potrzebujesz pomocy?
                                </h2>
                                <p className="text-lg text-[var(--text-secondary)]">
                                    Wypełnij poniższy formularz, a nasz zespół skontaktuje się z Tobą tak szybko, jak to możliwe.
                                </p>
                            </div>
                        </div>

                        {/* Modern Contact Form */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SupportPage;