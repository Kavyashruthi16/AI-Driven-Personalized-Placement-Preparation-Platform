import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, Loader, X } from 'lucide-react';
import './ResumeAnalyzer.css';

interface AnalysisResult {
    score: number;
    summary: string;
    strengths: string[];
    weaknesses: string[];
    missing_keywords: string[];
    suggestions: string[];
    formatting_score: number;
    error?: string;
}

const ResumeAnalyzer = () => {
    const [file, setFile] = useState<File | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setAnalyzing(true);

        try {
            // Updated API call to send file
            const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
            const dreamRole = userProfile.dreamRole || 'Software Engineer';
            const formData = new FormData();
            formData.append('file', file);
            formData.append('dream_role', dreamRole);

            const response = await fetch('http://localhost:5000/api/resume/analyze', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error(error);
            alert("Failed to analyze resume. Please try again.");
        } finally {
            setAnalyzing(false);
        }
    };



    return (
        <div className="container resume-container">
            <header className="page-header">
                <h1>AI Resume Expert</h1>
                <p>Upload your resume to get instant feedback and ATS optimization tips.</p>
            </header>

            <div className="upload-section">
                <div className="upload-box">
                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFileChange}
                        className="file-input"
                        id="resume-upload"
                    />
                    <label htmlFor="resume-upload" className="upload-label">
                        <Upload size={48} className="upload-icon" />
                        <span className="upload-text">
                            {file ? file.name : "Click to upload your Resume (PDF)"}
                        </span>
                    </label>
                    {file && (
                        <button onClick={() => setFile(null)} className="remove-file-btn">
                            <X size={20} />
                        </button>
                    )}
                </div>

                <button
                    onClick={handleAnalyze}
                    disabled={!file || analyzing}
                    className="btn btn-primary analyze-btn"
                >
                    {analyzing ? (
                        <>
                            <Loader className="animate-spin" size={20} /> Analyzing...
                        </>
                    ) : (
                        <>
                            <FileText size={20} /> Analyze Resume
                        </>
                    )}
                </button>
            </div>

            {result && !result.error && (
                <div className="analysis-results animate-fade-in">
                    <div className="score-card">
                        <div className="score-ring" style={{ background: `conic-gradient(var(--primary) ${result.score}%, #f1f5f9 0)` }}>
                            <span className="score-value">{result.score}</span>
                        </div>
                        <div className="score-details">
                            <h3>ATS Summary</h3>
                            <p>{result.summary}</p>
                        </div>
                    </div>

                    <div className="results-grid">
                        <div className="result-card strengths">
                            <h3><CheckCircle size={20} /> Key Strengths</h3>
                            <ul>
                                {result.strengths.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="result-card weaknesses">
                            <h3><AlertTriangle size={20} /> Areas to Improve</h3>
                            <ul>
                                {result.weaknesses.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="result-card keywords">
                            <h3>Missing Keywords</h3>
                            <div className="keyword-tags">
                                {result.missing_keywords.map((keyword, i) => (
                                    <span key={i} className="tag">{keyword}</span>
                                ))}
                            </div>
                        </div>

                        <div className="result-card suggestions">
                            <h3>Actionable Suggestions</h3>
                            <ul>
                                {result.suggestions.map((suggestion, i) => (
                                    <li key={i}>{suggestion}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
            {result?.error && (
                <div className="error-message">
                    <AlertTriangle size={20} />
                    <p>Error analyzing resume. Please ensure it's a valid PDF with readable text.</p>
                </div>
            )}
        </div>
    );
};

export default ResumeAnalyzer;
