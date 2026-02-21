import { useState } from 'react';
import Editor from 'react-simple-code-editor';
// @ts-ignore
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-ruby';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-swift';
import 'prismjs/components/prism-kotlin';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-php';
import 'prismjs/components/prism-typescript';
import 'prismjs/themes/prism.css';
import './Practice.css';
import { Play, Check, X, Terminal } from 'lucide-react';

// Example Problem Data
const PROBLEM = {
    title: "1. Two Sum",
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    examples: [
        { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
        { input: "nums = [3,2,4], target = 6", output: "[1,2]" }
    ],
    testCases: [
        { input: "[2,7,11,15], 9", expected: "[0,1]" },
        { input: "[3,2,4], 6", expected: "[1,2]" },
        { input: "[3,3], 6", expected: "[0,1]" }
    ]
};

const STARTER_CODE = {
    javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
    python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        pass`,
    java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}`,
    c: `/**
 * Note: The returned array must be malloced, assume caller calls free().
 */
int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    
}`,
    cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`,
    csharp: `public class Solution {
    public int[] TwoSum(int[] nums, int target) {
        
    }
}`,
    ruby: `def two_sum(nums, target)
    
end`,
    go: `func twoSum(nums []int, target int) []int {
    
}`,
    swift: `class Solution {
    func twoSum(_ nums: [Int], _ target: Int) -> [Int] {
        
    }
}`,
    kotlin: `class Solution {
    fun twoSum(nums: IntArray, target: Int): IntArray {
        
    }
}`,
    rust: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        
    }
}`,
    php: `class Solution {
    /**
     * @param Integer[] $nums
     * @param Integer $target
     * @return Integer[]
     */
    function twoSum($nums, $target) {
        
    }
}`,
    typescript: `function twoSum(nums: number[], target: number): number[] {
    
};`
};

type Language = keyof typeof STARTER_CODE;

const PracticeCoding = () => {
    const [language, setLanguage] = useState<Language>('python');
    const [code, setCode] = useState(STARTER_CODE.python);
    const [loading, setLoading] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [results, setResults] = useState<any>(null);
    const [activeTab, setActiveTab] = useState('problem');

    const handleLanguageChange = (lang: Language) => {
        setLanguage(lang);
        setCode(STARTER_CODE[lang]);
    };

    const getHighlighter = (lang: Language) => {
        switch (lang) {
            case 'python': return languages.python;
            case 'javascript': return languages.javascript;
            case 'java': return languages.java;
            case 'c': return languages.c;
            case 'cpp': return languages.cpp;
            case 'csharp': return languages.csharp;
            case 'ruby': return languages.ruby;
            case 'go': return languages.go;
            case 'swift': return languages.swift;
            case 'kotlin': return languages.kotlin;
            case 'rust': return languages.rust;
            case 'php': return languages.php;
            case 'typescript': return languages.typescript;
            default: return languages.clike;
        }
    };

    const runCode = async () => {
        setLoading(true);
        setActiveTab('console');
        setResults(null);

        try {
            const res = await fetch('http://localhost:5000/api/practice/code/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: code,
                    language: language,
                    problem: PROBLEM.title + "\n" + PROBLEM.description,
                    test_cases: PROBLEM.testCases
                })
            });
            const data = await res.json();
            setResults(data);
        } catch (e) {
            console.error(e);
            setResults({ status: "Error", feedback: "Failed to connect to server." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="practice-container full-height">
            <div className="split-view">
                {/* Left Panel: Problem Description */}
                <div className="problem-panel">
                    <div className="panel-header">
                        <h2>{PROBLEM.title}</h2>
                        <span className="difficulty-badge easy">Easy</span>
                    </div>
                    <div className="problem-content">
                        <p className="description" style={{ whiteSpace: 'pre-line' }}>{PROBLEM.description}</p>

                        <h3>Examples</h3>
                        {PROBLEM.examples.map((ex, i) => (
                            <div key={i} className="example-block">
                                <strong>Input:</strong> <code>{ex.input}</code><br />
                                <strong>Output:</strong> <code>{ex.output}</code>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Editor & Console */}
                <div className="editor-panel">
                    <div className="editor-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontWeight: 600, color: '#475569' }}>Language:</span>
                            <select
                                value={language}
                                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                                className="lang-select"
                                style={{ minWidth: '120px' }}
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

                        <button className="run-btn" onClick={runCode} disabled={loading}>
                            <Play size={16} /> {loading ? "Running..." : "Run"}
                        </button>
                    </div>

                    <div className="code-editor-wrapper">
                        <Editor
                            value={code}
                            onValueChange={code => setCode(code)}
                            highlight={code => highlight(code, getHighlighter(language) || languages.clike)}
                            padding={10}
                            style={{
                                fontFamily: '"Fira Code", monospace',
                                fontSize: 14,
                                height: '100%',
                            }}
                        />
                    </div>

                    <div className="console-panel">
                        <div className="console-tabs">
                            <button className={activeTab === 'console' ? 'active' : ''} onClick={() => setActiveTab('console')}>
                                <Terminal size={14} /> Test Results
                            </button>
                        </div>
                        <div className="console-content">
                            {!results && !loading && <span className="placeholder-text">Run your code to see results here.</span>}

                            {loading && <div className="loading-spinner">Running tests...</div>}

                            {results && (
                                <div className="results-container">
                                    <div className={`status-banner ${results.status === 'Passed' ? 'success' : 'error'}`}>
                                        {results.status === 'Passed' ? <Check size={18} /> : <X size={18} />}
                                        <span>{results.status === 'Passed' ? 'All Test Cases Passed!' : 'Wrong Answer / Error'}</span>
                                    </div>

                                    {results.test_results && results.test_results.length > 0 ? (
                                        <div className="test-cases-list">
                                            {// eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                results.test_results.map((tc: any, i: number) => (
                                                    <div key={i} className={`test-case-item ${tc.status === 'Passed' ? 'passed' : 'failed'}`}>
                                                        <div className="tc-header">
                                                            Case {i + 1}
                                                            <span className="tc-status">{tc.status}</span>
                                                        </div>
                                                        {tc.status === 'Failed' && (
                                                            <div className="tc-details">
                                                                <div>Input: <code>{tc.input}</code></div>
                                                                <div>Expected: <code>{tc.expected}</code></div>
                                                                <div>Output: <code>{tc.actual}</code></div>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                        </div>
                                    ) : (
                                        <div className="feedback-text">
                                            <h4>Feedback:</h4>
                                            <p>{results.feedback}</p>
                                            {results.output && (
                                                <pre className="error-log">{results.output}</pre>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PracticeCoding;
