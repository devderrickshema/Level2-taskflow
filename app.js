const { useState, useEffect, useRef } = React;

// Scroll Animation Hook
const useScrollAnimation = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
        );

        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);
};

// Hero Section Component
const HeroSection = () => (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50 to-green-50">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full animate-float"></div>
            <div className="absolute top-40 right-20 w-32 h-32 bg-green-400/15 rounded-full animate-float" style={{animationDelay: '-2s'}}></div>
            <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-yellow-400/25 rounded-full animate-float" style={{animationDelay: '-4s'}}></div>
            <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-blue-300/10 rounded-full animate-float" style={{animationDelay: '-1s'}}></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
            <div className="animate-on-scroll">
                {/* App Icon */}
                <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl shadow-lg mb-4">
                        <i className="fas fa-tasks text-3xl text-white"></i>
                    </div>
                </div>
                
                {/* App Name & Message */}
                <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                    Task<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Flow</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Transform chaos into clarity. Organize your tasks, boost productivity, and achieve your goals with our intuitive task management platform.
                </p>
                
                {/* CTA Button */}
                <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group">
                    <i className="fas fa-rocket mr-2 group-hover:animate-bounce"></i>
                    Get Started Free
                </button>
                
                {/* Additional Info */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center">
                        <i className="fas fa-check-circle text-green-500 mr-2"></i>
                        No credit card required
                    </div>
                    <div className="flex items-center">
                        <i className="fas fa-users text-blue-500 mr-2"></i>
                        Join 50,000+ users
                    </div>
                    <div className="flex items-center">
                        <i className="fas fa-star text-yellow-500 mr-2"></i>
                        4.9/5 rating
                    </div>
                </div>
            </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
            <i className="fas fa-chevron-down text-2xl text-gray-400"></i>
        </div>
    </section>
);

// Features Section Component
const FeaturesSection = () => {
    const features = [
        {
            icon: 'fas fa-brain',
            title: 'Smart Organization',
            description: 'AI-powered categorization automatically sorts your tasks by priority, deadline, and project context for maximum efficiency.',
            color: 'blue',
            delay: '0ms'
        },
        {
            icon: 'fas fa-users',
            title: 'Team Collaboration',
            description: 'Seamlessly collaborate with your team through real-time updates, shared workspaces, and integrated communication tools.',
            color: 'green',
            delay: '200ms'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Progress Analytics',
            description: 'Track your productivity with beautiful visualizations and insights that help you understand your work patterns.',
            color: 'yellow',
            delay: '400ms'
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 animate-on-scroll">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Powerful Features</h2>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto">Everything you need to stay organized and productive in one beautiful app</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div 
                            key={index}
                            className="text-center p-8 rounded-2xl bg-gradient-to-br hover:shadow-2xl transition-all duration-500 animate-on-scroll transform hover:-translate-y-2 group"
                            style={{
                                animationDelay: feature.delay,
                                background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                                '--tw-gradient-from': feature.color === 'blue' ? '#dbeafe' : feature.color === 'green' ? '#d1fae5' : '#fef3c7',
                                '--tw-gradient-to': feature.color === 'blue' ? '#bfdbfe' : feature.color === 'green' ? '#a7f3d0' : '#fde68a',
                                '--tw-gradient-stops': 'var(--tw-gradient-from), var(--tw-gradient-to)'
                            }}
                        >
                            <div className={`bg-gradient-to-r w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300 shadow-lg ${
                                feature.color === 'blue' ? 'from-blue-500 to-blue-600' : 
                                feature.color === 'green' ? 'from-green-500 to-green-600' : 
                                'from-yellow-500 to-yellow-600'
                            }`}>
                                <i className={`${feature.icon} text-2xl text-white`}></i>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Reviews Section Component
const ReviewsSection = () => {
    const reviews = [
        {
            name: 'Sarah Chen',
            role: 'Product Manager at TechCorp',
            avatar: 'SC',
            review: 'TaskFlow revolutionized how my team manages projects. We\'ve increased our productivity by 40% since switching. The smart organization feature is incredible!',
            color: 'blue',
            delay: '0ms'
        },
        {
            name: 'Marcus Johnson',
            role: 'Freelance Designer',
            avatar: 'MJ',
            review: 'The analytics feature is incredible. I finally understand my work patterns and can optimize my schedule perfectly. TaskFlow keeps me focused!',
            color: 'green',
            delay: '200ms'
        },
        {
            name: 'Emily Rodriguez',
            role: 'Startup Founder',
            avatar: 'ER',
            review: 'Simple, beautiful, and powerful. TaskFlow helps me stay focused on what matters most for growing my business. The team features are outstanding!',
            color: 'yellow',
            delay: '400ms'
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 animate-on-scroll">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What People Say</h2>
                    <p className="text-gray-600 text-xl">Join thousands of satisfied users who transformed their productivity</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div 
                            key={index}
                            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll group"
                            style={{animationDelay: review.delay}}
                        >
                            <div className={`border-l-4 ${
                                review.color === 'blue' ? 'border-blue-500' : 
                                review.color === 'green' ? 'border-green-500' : 
                                'border-yellow-500'
                            } pl-4 mb-6`}>
                                <div className="flex items-center mb-4">
                                    <div className={`w-14 h-14 bg-gradient-to-r rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform ${
                                        review.color === 'blue' ? 'from-blue-500 to-blue-600' : 
                                        review.color === 'green' ? 'from-green-500 to-green-600' : 
                                        'from-yellow-500 to-yellow-600'
                                    }`}>
                                        {review.avatar}
                                    </div>
                                    <div className="ml-4">
                                        <h4 className="font-bold text-gray-800 text-lg">{review.name}</h4>
                                        <p className="text-gray-500">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 italic leading-relaxed mb-4">"{review.review}"</p>
                            <div className="flex">
                                <span className="text-yellow-400 text-xl">★★★★★</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Pricing Section Component
const PricingSection = () => {
    const plans = [
        {
            name: 'Free',
            price: '$0',
            period: '/month',
            icon: 'fas fa-seedling',
            features: [
                { text: 'Up to 100 tasks', included: true },
                { text: 'Basic organization', included: true },
                { text: 'Mobile app access', included: true },
                { text: 'Team collaboration', included: false },
                { text: 'Advanced analytics', included: false }
            ],
            buttonText: 'Get Started Free',
            buttonStyle: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
            popular: false,
            delay: '0ms'
        },
        {
            name: 'Pro',
            price: '$12',
            period: '/month',
            icon: 'fas fa-rocket',
            features: [
                { text: 'Unlimited tasks', included: true },
                { text: 'Smart AI organization', included: true },
                { text: 'All platforms', included: true },
                { text: 'Team collaboration (5 users)', included: true },
                { text: 'Advanced analytics', included: true }
            ],
            buttonText: 'Start 14-Day Free Trial',
            buttonStyle: 'bg-white text-blue-600 hover:bg-gray-100',
            popular: true,
            delay: '200ms'
        },
        {
            name: 'Team',
            price: '$25',
            period: '/month',
            icon: 'fas fa-users',
            features: [
                { text: 'Everything in Pro', included: true },
                { text: 'Unlimited team members', included: true },
                { text: 'Advanced permissions', included: true },
                { text: 'Priority support', included: true },
                { text: 'Custom integrations', included: true }
            ],
            buttonText: 'Contact Sales',
            buttonStyle: 'bg-gradient-to-r from-green-500 to-yellow-500 text-white hover:shadow-lg',
            popular: false,
            delay: '400ms'
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16 animate-on-scroll">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Choose Your Plan</h2>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto">Start free and scale as you grow. All plans include 24/7 support and a 30-day money-back guarantee</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div 
                            key={index}
                            className={`p-8 rounded-3xl transition-all duration-500 transform hover:scale-105 animate-on-scroll relative ${
                                plan.popular 
                                    ? 'bg-gradient-to-br from-blue-500 to-green-500 text-white shadow-2xl' 
                                    : 'bg-gray-50 border-2 border-gray-200 hover:border-blue-300'
                            }`}
                            style={{animationDelay: plan.delay}}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-800 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
                                    MOST POPULAR
                                </div>
                            )}
                            <div className="text-center">
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                                    plan.popular 
                                        ? 'bg-white/20' 
                                        : plan.name === 'Free' 
                                            ? 'bg-gray-200' 
                                            : 'bg-gradient-to-r from-green-500 to-yellow-500'
                                }`}>
                                    <i className={`${plan.icon} text-2xl ${
                                        plan.popular ? 'text-white' : plan.name === 'Free' ? 'text-gray-600' : 'text-white'
                                    }`}></i>
                                </div>
                                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-800'}`}>
                                    {plan.name}
                                </h3>
                                <div className={`text-4xl font-bold mb-6 ${plan.popular ? 'text-white' : 'text-gray-800'}`}>
                                    {plan.price}<span className={`text-lg font-normal ${plan.popular ? 'opacity-75' : 'text-gray-500'}`}>
                                        {plan.period}
                                    </span>
                                </div>
                                <ul className="text-left space-y-4 mb-8">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-center">
                                            <i className={`fas ${feature.included ? 'fa-check' : 'fa-times'} mr-3 ${
                                                feature.included 
                                                    ? plan.popular ? 'text-green-300' : 'text-green-500'
                                                    : plan.popular ? 'text-gray-400' : 'text-gray-400'
                                            }`}></i>
                                            <span className={feature.included ? '' : 'text-gray-400'}>
                                                {feature.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${plan.buttonStyle}`}>
                                    {plan.buttonText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Additional Features */}
                <div className="text-center mt-12 animate-on-scroll" style={{animationDelay: '600ms'}}>
                    <p className="text-gray-500 mb-6">All plans include:</p>
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center">
                            <i className="fas fa-shield-alt text-green-500 mr-2"></i>
                            SSL Security
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-cloud text-blue-500 mr-2"></i>
                            Cloud Backup
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-headset text-yellow-500 mr-2"></i>
                            24/7 Support
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-mobile-alt text-green-500 mr-2"></i>
                            Mobile Apps
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Footer Component
const Footer = () => (
    <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
                {/* Company Info */}
                <div className="animate-on-scroll">
                    <div className="flex items-center mb-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center mr-3">
                            <i className="fas fa-tasks text-white"></i>
                        </div>
                        <h3 className="text-2xl font-bold">TaskFlow</h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed mb-6">
                        Empowering teams and individuals to achieve more through better organization and seamless collaboration.
                    </p>
                    <div className="flex space-x-4">
                        {['twitter', 'facebook', 'linkedin', 'instagram'].map((social) => (
                            <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 transform hover:scale-110">
                                <i className={`fab fa-${social}`}></i>
                            </a>
                        ))}
                    </div>
                </div>
                
                {/* Links Sections */}
                {[
                    {
                        title: 'Product',
                        links: ['Features', 'Pricing', 'Integrations', 'API', 'Mobile Apps'],
                        delay: '100ms'
                    },
                    {
                        title: 'Company',
                        links: ['About Us', 'Blog', 'Careers', 'Press', 'Partners'],
                        delay: '200ms'
                    },
                    {
                        title: 'Support',
                        links: ['Help Center', 'Contact Us', 'System Status', 'Privacy Policy', 'Terms of Service'],
                        delay: '300ms'
                    }
                ].map((section, index) => (
                    <div key={index} className="animate-on-scroll" style={{animationDelay: section.delay}}>
                        <h4 className="font-bold mb-4 text-lg">{section.title}</h4>
                        <ul className="space-y-3 text-gray-400">
                            {section.links.map((link, linkIndex) => (
                                <li key={linkIndex}>
                                    <a href="#" className="hover:text-white transition-colors duration-300">{link}</a>
                                </li>
                            ))}
                        </ul>
                        {section.title === 'Support' && (
                            <div className="mt-6">
                                <h5 className="font-semibold mb-3">Get in Touch</h5>
                                <div className="space-y-2 text-sm text-gray-400">
                                    <div className="flex items-center">
                                        <i className="fas fa-envelope mr-2"></i>
                                        <span>hello@taskflow.com</span>
                                    </div>
                                    <div className="flex items-center">
                                        <i className="fas fa-phone mr-2"></i>
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="flex items-center">
                                        <i className="fas fa-map-marker-alt mr-2"></i>
                                        <span>San Francisco, CA</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            
            {/* Footer Bottom */}
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400 animate-on-scroll" style={{animationDelay: '400ms'}}>
                <p>&copy; 2025 TaskFlow. All rights reserved. Made with ❤️ for productivity enthusiasts.</p>
            </div>
        </div>
    </footer>
);

// Main App Component
const App = () => {
    useScrollAnimation();

    return (
        <div className="min-h-screen">
            <HeroSection />
            <FeaturesSection />
            <ReviewsSection />
            <PricingSection />
            <Footer />
        </div>
    );
};

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));
