import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Assessment.css';

const Assessment = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        aptitude: Array(8).fill(""),
        coding: "",
        coding2: "",
        cs_basics: Array(5).fill(""),
        communication_transcript: "",
        communication2: ""
    });

    const [language, setLanguage] = useState("python");
    const [isListening, setIsListening] = useState(false);

    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Text-to-speech not supported in this browser.");
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognitionRef = useRef<any>(null);

    const startListening = (field: 'communication_transcript' | 'communication2') => {
        if (isListening) {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            setIsListening(false);
            return;
        }

        if (!('webkitSpeechRecognition' in window)) {
            alert("Speech recognition not supported in this browser.");
            return;
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognitionRef.current = recognition;
        setIsListening(true);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;

            // Functional update to avoid stale closure state if user is typing
            setFormData(prev => ({
                ...prev,
                [field]: prev[field] ? prev[field] + " " + transcript : transcript
            }));
        };

        recognition.onend = () => {
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognition.onerror = () => {
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognition.start();
    };

    const codingProblems = {
        problem1: {
            title: "Problem 1: Palindrome Check",
            description: "Write a function `is_palindrome(s)` that checks if a given string is a palindrome. Ignore case and spaces.",
            testCases: [
                { input: '"Racecar"', output: "true" },
                { input: '"hello"', output: "false" }
            ],
            boilerplate: {
                python: `def is_palindrome(s):\n    # Your code here\n    pass`,
                javascript: `function isPalindrome(s) {\n    // Your code here\n    return false;\n}`,
                java: `public boolean isPalindrome(String s) {\n    // Your code here\n    return false;\n}`,
                cpp: `bool isPalindrome(string s) {\n    // Your code here\n    return false;\n}`,
                c: `bool isPalindrome(char * s) {\n    // Your code here\n    return false;\n}`,
                csharp: `public bool IsPalindrome(string s) {\n    // Your code here\n    return false;\n}`,
                ruby: `def is_palindrome(s)\n    # Your code here\nend`,
                go: `func isPalindrome(s string) bool {\n    // Your code here\n    return false\n}`,
                swift: `func isPalindrome(_ s: String) -> Bool {\n    // Your code here\n    return false\n}`,
                kotlin: `fun isPalindrome(s: String): Boolean {\n    // Your code here\n    return false\n}`,
                rust: `fn is_palindrome(s: String) -> bool {\n    // Your code here\n    false\n}`,
                php: `function isPalindrome($s) {\n    // Your code here\n    return false;\n}`,
                typescript: `function isPalindrome(s: string): boolean {\n    // Your code here\n    return false;\n}`
            }
        },
        problem2: {
            title: "Problem 2: Find Maximum",
            description: "Write a function to find the maximum element in a list/array of numbers.",
            testCases: [
                { input: "[1, 5, 3, 9, 2]", output: "9" },
                { input: "[-5, -1, -10]", output: "-1" }
            ],
            boilerplate: {
                python: `def find_max(arr):\n    # Your code here\n    pass`,
                javascript: `function findMax(arr) {\n    // Your code here\n    return 0;\n}`,
                java: `public int findMax(int[] arr) {\n    // Your code here\n    return 0;\n}`,
                cpp: `int findMax(vector<int>& arr) {\n    // Your code here\n    return 0;\n}`,
                c: `int findMax(int* arr, int arrSize) {\n    // Your code here\n    return 0;\n}`,
                csharp: `public int FindMax(int[] arr) {\n    // Your code here\n    return 0;\n}`,
                ruby: `def find_max(arr)\n    # Your code here\nend`,
                go: `func findMax(arr []int) int {\n    // Your code here\n    return 0\n}`,
                swift: `func findMax(_ arr: [Int]) -> Int {\n    // Your code here\n    return 0\n}`,
                kotlin: `fun findMax(arr: IntArray): Int {\n    // Your code here\n    return 0\n}`,
                rust: `fn find_max(arr: Vec<i32>) -> i32 {\n    // Your code here\n    0\n}`,
                php: `function findMax($arr) {\n    // Your code here\n    return 0;\n}`,
                typescript: `function findMax(arr: number[]): number {\n    // Your code here\n    return 0;\n}`
            }
        }
    };

    const aptitudeQuestions = [
        { id: 1, q: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "324 metres", "150 metres"] },
        { id: 2, q: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is:", options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"] },
        { id: 3, q: "If A is the brother of B; B is the sister of C; and C is the father of D, how D is related to A?", options: ["Brother", "Sister", "Nephew", "Cannot be determined"] },
        { id: 4, q: "Find the missing number in the series: 2, 5, 10, 17, 26, ?", options: ["35", "37", "40", "42"] },
        { id: 5, q: "A and B can do a piece of work in 15 days. B alone can do it in 20 days. In how many days can A alone do it?", options: ["30", "40", "45", "60"] },
        { id: 6, q: "If P is 40% more efficient than Q, how much time will P take to do a work which Q does in 14 days?", options: ["8 days", "10 days", "12 days", "9 days"] },
        { id: 7, q: "The average of 5 consecutive odd numbers is 61. What is the sum of the smallest and largest numbers?", options: ["120", "122", "124", "118"] },
        { id: 8, q: "Choose the word synonymous with 'Ephemeral':", options: ["Short-lived", "Eternal", "Heavy", "Mysterious"] }
    ];

    const csQuestions = [
        { id: 1, q: "Which of the following is NOT a characteristic of a relational database model?", options: ["Tables", "Primary Keys", "Tree Structure", "Foreign Keys"] },
        { id: 2, q: "What is the time complexity of searching an element in a balanced Binary Search Tree (BST)?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"] },
        { id: 3, q: "In OOP, wrapping data and methods into a single unit is called:", options: ["Abstraction", "Encapsulation", "Polymorphism", "Inheritance"] },
        { id: 4, q: "Which layer of the OSI model is responsible for routing?", options: ["Transport", "Network", "Data Link", "Session"] },
        { id: 5, q: "Which scheduling algorithm is non-preemptive?", options: ["Round Robin", "FCFS", "SRTF", "Priority"] }
    ];

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const lang = e.target.value;
        setLanguage(lang);
        setFormData(prev => ({
            ...prev,
            coding: codingProblems.problem1.boilerplate[lang as keyof typeof codingProblems.problem1.boilerplate],
            coding2: codingProblems.problem2.boilerplate[lang as keyof typeof codingProblems.problem2.boilerplate]
        }));
    };

    const handleAptitudeChange = (index: number, answer: string) => {
        const newApt = [...formData.aptitude];
        newApt[index] = answer;
        setFormData({ ...formData, aptitude: newApt });
    };

    const handleCSChange = (index: number, answer: string) => {
        const newCS = [...formData.cs_basics];
        newCS[index] = answer;
        setFormData({ ...formData, cs_basics: newCS });
    };

    const handleSubmit = async () => {
        setLoading(true);
        const userId = user?.id || 1;

        try {
            const response = await fetch('http://localhost:5000/api/assessment/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: userId,
                    aptitude: formData.aptitude,
                    coding: { code1: formData.coding, code2: formData.coding2, language: language },
                    cs_basics: formData.cs_basics,
                    communication_transcript: formData.communication_transcript + "\n\n" + formData.communication2
                })
            });

            if (!response.ok) throw new Error('Submission failed');

            const result = await response.json();
            console.log(result);
            alert("Assessment Complete! Redirecting to analysis...");
            navigate('/assessment/result');
        } catch (error) {
            console.error(error);
            alert("Failed to submit assessment. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const isStepValid = () => {
        if (step === 1) return formData.aptitude.every(a => a !== "");
        if (step === 2) return formData.coding.length > 5 && formData.coding2.length > 5;
        if (step === 3) return formData.cs_basics.every(a => a !== "");
        if (step === 4) return formData.communication_transcript.length > 5 && formData.communication2.length > 5;
        return false;
    };

    return (
        <div className="assessment-container">
            <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#0f172a' }}>Baseline Skill Assessment</h1>
            <div className="steps-indicator">
                <span className={step >= 1 ? 'active' : ''}>1. Aptitude</span>
                <span className={step >= 2 ? 'active' : ''}>2. Coding</span>
                <span className={step >= 3 ? 'active' : ''}>3. CS Basics</span>
                <span className={step >= 4 ? 'active' : ''}>4. Communication</span>
            </div>

            {step === 1 && (
                <div className="step-content">
                    <h2>Aptitude Test (Quant, Logical, Verbal)</h2>
                    {aptitudeQuestions.map((q, i) => (
                        <div key={q.id} className="question-block">
                            <p>{i + 1}. {q.q}</p>
                            {q.options.map(opt => (
                                <label key={opt} style={{
                                    background: formData.aptitude[i] === opt ? '#e0f2fe' : 'transparent',
                                    borderColor: formData.aptitude[i] === opt ? '#0ea5e9' : 'transparent'
                                }}>
                                    <input
                                        type="radio"
                                        name={`apt_q${q.id}`}
                                        value={opt}
                                        checked={formData.aptitude[i] === opt}
                                        onChange={() => handleAptitudeChange(i, opt)}
                                    /> {opt}
                                </label>
                            ))}
                        </div>
                    ))}
                    <div style={{ textAlign: 'right' }}>
                        <button onClick={() => setStep(2)} disabled={!isStepValid()}>Next: Coding Challenge</button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="step-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2>Coding Challenge</h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 600, color: '#475569' }}>Language:</label>
                            <select
                                value={language}
                                onChange={handleLanguageChange}
                                style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #cbd5e1', minWidth: '150px' }}
                            >
                                <option value="python">Python</option>
                                <option value="javascript">JavaScript</option>
                                <option value="java">Java</option>
                                <option value="cpp">C++</option>
                                <option value="c">C</option>
                                <option value="csharp">C#</option>
                                <option value="ruby">Ruby</option>
                                <option value="go">Go</option>
                                <option value="swift">Swift</option>
                                <option value="kotlin">Kotlin</option>
                                <option value="rust">Rust</option>
                                <option value="php">PHP</option>
                                <option value="typescript">TypeScript</option>
                            </select>
                        </div>
                    </div>

                    <div className="question-block">
                        <p><strong>{codingProblems.problem1.title}</strong></p>
                        <p>{codingProblems.problem1.description}</p>
                        <div style={{ background: '#e2e8f0', padding: '0.75rem', borderRadius: '6px', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                            <strong>Test Cases:</strong>
                            <ul style={{ margin: '0.5rem 0 0 1.5rem', padding: 0 }}>
                                {codingProblems.problem1.testCases.map((tc, i) => (
                                    <li key={i}>Input: <code>{tc.input}</code> → Output: <code>{tc.output}</code></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <textarea
                        rows={10}
                        placeholder={codingProblems.problem1.boilerplate[language as keyof typeof codingProblems.problem1.boilerplate]}
                        value={formData.coding}
                        onChange={(e) => setFormData({ ...formData, coding: e.target.value })}
                        style={{ fontFamily: 'monospace', marginBottom: '2rem', background: '#1e293b', color: '#f8fafc' }}
                    />

                    <div className="question-block">
                        <p><strong>{codingProblems.problem2.title}</strong></p>
                        <p>{codingProblems.problem2.description}</p>
                        <div style={{ background: '#e2e8f0', padding: '0.75rem', borderRadius: '6px', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                            <strong>Test Cases:</strong>
                            <ul style={{ margin: '0.5rem 0 0 1.5rem', padding: 0 }}>
                                {codingProblems.problem2.testCases.map((tc, i) => (
                                    <li key={i}>Input: <code>{tc.input}</code> → Output: <code>{tc.output}</code></li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <textarea
                        rows={10}
                        placeholder={codingProblems.problem2.boilerplate[language as keyof typeof codingProblems.problem2.boilerplate]}
                        value={formData.coding2}
                        onChange={(e) => setFormData({ ...formData, coding2: e.target.value })}
                        style={{ fontFamily: 'monospace', background: '#1e293b', color: '#f8fafc' }}
                    />

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <button onClick={() => setStep(1)} style={{ background: '#94a3b8' }}>Back</button>
                        <button onClick={() => setStep(3)} disabled={!isStepValid()}>Next: CS Basics</button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="step-content">
                    <h2>CS Fundamentals</h2>
                    {csQuestions.map((q, i) => (
                        <div key={q.id} className="question-block">
                            <p>{i + 1}. {q.q}</p>
                            {q.options.map(opt => (
                                <label key={opt} style={{
                                    background: formData.cs_basics[i] === opt ? '#e0f2fe' : 'transparent',
                                    borderColor: formData.cs_basics[i] === opt ? '#0ea5e9' : 'transparent'
                                }}>
                                    <input
                                        type="radio"
                                        name={`cs_q${q.id}`}
                                        value={opt}
                                        checked={formData.cs_basics[i] === opt}
                                        onChange={() => handleCSChange(i, opt)}
                                    /> {opt}
                                </label>
                            ))}
                        </div>
                    ))}
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <button onClick={() => setStep(2)} style={{ background: '#94a3b8' }}>Back</button>
                        <button onClick={() => setStep(4)} disabled={!isStepValid()}>Next: Communication</button>
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="step-content">
                    <h2>Communication Check</h2>

                    {/* Task 1 */}
                    <div className="question-block">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p><strong>Task 1 (Voice/Text):</strong> "Tell me about a time you faced a challenge in a project and how you overcame it." (Use STAR method)</p>
                            <button
                                onClick={() => speak("Tell me about a time you faced a challenge in a project and how you overcame it.")}
                                style={{ background: '#3b82f6', padding: '0.3rem 0.6rem', fontSize: '0.8rem', marginLeft: '1rem', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                🔊 Listen
                            </button>
                        </div>
                    </div>
                    <div style={{ position: 'relative', marginBottom: '2rem' }}>
                        <textarea
                            rows={6}
                            placeholder="Type your answer or click 'Start Recording'..."
                            value={formData.communication_transcript}
                            onChange={(e) => setFormData({ ...formData, communication_transcript: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        <button
                            onClick={() => startListening('communication_transcript')}
                            style={{
                                position: 'absolute',
                                bottom: '0.5rem',
                                right: '0.5rem',
                                background: isListening ? '#ef4444' : '#22c55e',
                                fontSize: '0.8rem',
                                padding: '0.3rem 0.6rem',
                                color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
                            }}
                        >
                            {isListening ? '🛑 Stop' : '🎤 Record Answer'}
                        </button>
                    </div>

                    {/* Task 2 */}
                    <div className="question-block">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p><strong>Task 2 (Voice/Text):</strong> "Introduce yourself and explain why we should hire you."</p>
                            <button
                                onClick={() => speak("Introduce yourself and explain why we should hire you.")}
                                style={{ background: '#3b82f6', padding: '0.3rem 0.6rem', fontSize: '0.8rem', marginLeft: '1rem', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                            >
                                🔊 Listen
                            </button>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>For this demo, please type your response or use voice recording.</p>
                    </div>
                    <div style={{ position: 'relative', marginBottom: '1rem' }}>
                        <textarea
                            rows={6}
                            placeholder="Type your answer or click 'Start Recording'..."
                            value={formData.communication2 || ''}
                            onChange={(e) => setFormData({ ...formData, communication2: e.target.value })}
                            style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        <button
                            onClick={() => startListening('communication2')}
                            style={{
                                position: 'absolute',
                                bottom: '0.5rem',
                                right: '0.5rem',
                                background: isListening ? '#ef4444' : '#22c55e',
                                fontSize: '0.8rem',
                                padding: '0.3rem 0.6rem',
                                color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
                            }}
                        >
                            {isListening ? '🛑 Stop' : '🎤 Record Answer'}
                        </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                        <button onClick={() => setStep(3)} style={{ background: '#94a3b8', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>Back</button>
                        <button onClick={handleSubmit} disabled={loading || !isStepValid()} style={{ background: loading || !isStepValid() ? '#ccc' : '#2563eb', color: 'white', padding: '0.5rem 1rem', borderRadius: '4px', border: 'none', cursor: loading || !isStepValid() ? 'not-allowed' : 'pointer' }}>
                            {loading ? "Analyzing Capabilities..." : "Submit Assessment"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Assessment;
