import { useState, type ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Check, Loader, Briefcase, Building, Clock, Calendar } from 'lucide-react';
import { api } from '../services/api'; // Ensure this api service handles the new data structure if needed
import './Onboarding.css';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        goal: '',
        targetCompanies: [] as string[],
        ratings: {
            aptitude: 5,
            coding: 5,
            cs: 5,
            communication: 5
        },
        hoursPerDay: 2,
        placementStart: ''
    });

    const handleGoalSelect = (goal: string) => {
        setFormData({ ...formData, goal });
    };

    const handleCompanyToggle = (company: string) => {
        const current = formData.targetCompanies;
        const updated = current.includes(company)
            ? current.filter(c => c !== company)
            : [...current, company];
        setFormData({ ...formData, targetCompanies: updated });
    };

    const handleRatingChange = (field: keyof typeof formData.ratings, value: string) => {
        setFormData({
            ...formData,
            ratings: { ...formData.ratings, [field]: parseInt(value) }
        });
    };

    const handleNext = () => {
        if (step < 5) setStep(step + 1);
        else handleSubmit();
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            // Mock API call or use existing api structure
            // const response = await api.submitOnboarding(formData);

            // Simulating API response delay and success for now
            await new Promise(resolve => setTimeout(resolve, 1500));

            const mockPlan = { status: 'success', message: 'Plan generated' };

            localStorage.setItem('userPreferences', JSON.stringify(formData));
            // Navigate to baseline assessment as per flow
            navigate('/assessment');

        } catch (e) {
            console.error(e);
            alert("Failed to save preferences. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container'>
            <div className='onboarding-container'>
                <div className='step-indicator'>
                    {[1, 2, 3, 4, 5].map((s) => (
                        <div key={s} className={`step-dot ${step === s ? 'active' : ''} ${step > s ? 'completed' : ''}`}>
                            {step > s ? <Check size={16} /> : s}
                        </div>
                    ))}
                </div>

                <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {step === 1 && "What is your primary goal?"}
                    {step === 2 && "Target Companies"}
                    {step === 3 && "Rate your current skills"}
                    {step === 4 && "Time Availability"}
                    {step === 5 && "When do placements start?"}
                </h2>
                <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '2rem' }}>
                    Step {step} of 5
                </p>

                {step === 1 && (
                    <div className='animate-fade-in grid-options'>
                        {["Service companies", "Product companies", "Data roles", "Core branch", "Not sure"].map(opt => (
                            <div
                                key={opt}
                                className={`option-card ${formData.goal === opt ? 'selected' : ''}`}
                                onClick={() => handleGoalSelect(opt)}
                            >
                                <Briefcase size={24} style={{ marginBottom: '0.5rem', color: formData.goal === opt ? 'white' : '#6366f1' }} />
                                <span>{opt}</span>
                            </div>
                        ))}
                    </div>
                )}

                {step === 2 && (
                    <div className='animate-fade-in'>
                        <div className='grid-options'>
                            {["TCS", "Infosys", "Wipro", "Accenture", "Amazon", "Google", "Microsoft", "Capgemini", "Cognizant", "Startup"].map(company => (
                                <div
                                    key={company}
                                    className={`option-card ${formData.targetCompanies.includes(company) ? 'selected' : ''}`}
                                    onClick={() => handleCompanyToggle(company)}
                                >
                                    <Building size={24} style={{ marginBottom: '0.5rem', color: formData.targetCompanies.includes(company) ? 'white' : '#10b981' }} />
                                    <span>{company}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className='animate-fade-in'>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', textAlign: 'center' }}>Be honest! We use this to tailor your plan.</p>

                        <div className='form-group'>
                            <label className='form-label'>Aptitude (Quant, Logical, Verbal)</label>
                            <div className="slider-container">
                                <input type='range' min='1' max='10' value={formData.ratings.aptitude} onChange={(e) => handleRatingChange('aptitude', e.target.value)} className='range-slider' />
                                <span className="slider-value">{formData.ratings.aptitude}/10</span>
                            </div>
                        </div>
                        <div className='form-group'>
                            <label className='form-label'>DSA & Coding</label>
                            <div className="slider-container">
                                <input type='range' min='1' max='10' value={formData.ratings.coding} onChange={(e) => handleRatingChange('coding', e.target.value)} className='range-slider' />
                                <span className="slider-value">{formData.ratings.coding}/10</span>
                            </div>
                        </div>
                        <div className='form-group'>
                            <label className='form-label'>CS Fundamentals (OS, DBMS, OOPs)</label>
                            <div className="slider-container">
                                <input type='range' min='1' max='10' value={formData.ratings.cs} onChange={(e) => handleRatingChange('cs', e.target.value)} className='range-slider' />
                                <span className="slider-value">{formData.ratings.cs}/10</span>
                            </div>
                        </div>
                        <div className='form-group'>
                            <label className='form-label'>Communication / English</label>
                            <div className="slider-container">
                                <input type='range' min='1' max='10' value={formData.ratings.communication} onChange={(e) => handleRatingChange('communication', e.target.value)} className='range-slider' />
                                <span className="slider-value">{formData.ratings.communication}/10</span>
                            </div>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className='animate-fade-in'>
                        <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>How many hours per day can you study?</h3>
                        <div className='grid-options'>
                            {[1, 2, 3, 4, "5+"].map(hrs => (
                                <div
                                    key={hrs}
                                    className={`option-card ${formData.hoursPerDay === (typeof hrs === 'string' ? 5 : hrs) ? 'selected' : ''}`}
                                    onClick={() => setFormData({ ...formData, hoursPerDay: typeof hrs === 'string' ? 5 : hrs })}
                                >
                                    <Clock size={24} style={{ marginBottom: '0.5rem', color: '#f59e0b' }} />
                                    <span>{hrs} {typeof hrs === 'number' ? 'Hour' + (hrs > 1 ? 's' : '') : 'Hours'}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {step === 5 && (
                    <div className='animate-fade-in'>
                        <div className='form-group' style={{ maxWidth: '400px', margin: '0 auto' }}>
                            <label className='form-label'>When are your placements starting?</label>
                            <input
                                type="month"
                                className="form-input"
                                value={formData.placementStart}
                                onChange={(e) => setFormData({ ...formData, placementStart: e.target.value })}
                            />
                        </div>

                        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem', color: '#334155' }}>AI Analysis Preview</h4>
                            <p style={{ color: '#64748b' }}>
                                Based on your goal to crack <strong>{formData.goal || 'companies'}</strong> and your available time, we will create a personalized roadmap.
                            </p>
                        </div>
                    </div>
                )}

                <div className='btn-group'>
                    <button onClick={handleBack} disabled={step === 1} className='btn btn-outline' style={{ opacity: step === 1 ? 0 : 1 }}>
                        <ChevronLeft size={20} /> Back
                    </button>
                    <button onClick={handleNext} className='btn btn-primary' disabled={loading}>
                        {loading ? <span className="flex items-center gap-2"><Loader className="animate-spin" size={20} /> Generating...</span> : (step === 5 ? 'Generate my plan' : 'Next')} <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
