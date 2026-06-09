import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Brain, Target, Zap, AlertCircle,
  CheckCircle, XCircle, Loader2, Copy, Download,
  RefreshCw, FileText, BarChart3, TrendingUp,
  Award, Lightbulb, Rocket, Code, BookOpen,
  MessageSquare, ThumbsUp, ThumbsDown, Share2,
  Clock, Users, Star, ChevronRight
} from 'lucide-react';
import api from '../api/axios';

export default function AIPlayground() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('analysis');
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [selectedModel, setSelectedModel] = useState('openai');
  const [feedback, setFeedback] = useState(null);
  
  const textareaRef = useRef(null);

  // Sample suggestions for empty state
  const sampleTexts = [
    "Experienced software engineer with 5 years in full-stack development...",
    "Recent graduate with degree in Computer Science, seeking entry-level position...",
    "Project manager with expertise in agile methodologies and team leadership..."
  ];

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    setCharCount(newText.length);
    setWordCount(newText.trim() ? newText.trim().split(/\s+/).length : 0);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    setLoading(true);
    setResult(null);
    
    try {
      const r = await api.post('/ai/analyze', { 
        text,
        model: selectedModel 
      });
      
      setResult(r.data);
      
      // Add to history
      setHistory(prev => [{
        id: Date.now(),
        text: text.substring(0, 100) + '...',
        timestamp: new Date().toISOString(),
        score: r.data.score
      }, ...prev].slice(0, 5));
      
    } catch (err) {
      setResult({ 
        error: err.response?.data?.msg || err.message || 'Analysis failed' 
      });
    } finally { 
      setLoading(false); 
    }
  };

  const copyToClipboard = () => {
    if (result && !result.error) {
      const textToCopy = `Score: ${result.score}\nKeywords: ${result.keywords?.join(', ')}\n\nSuggestions:\n${result.suggestions?.join('\n')}`;
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadResults = () => {
    if (result && !result.error) {
      const data = {
        score: result.score,
        keywords: result.keywords,
        suggestions: result.suggestions,
        timestamp: new Date().toISOString(),
        text: text
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-analysis-${Date.now()}.json`;
      a.click();
    }
  };

  const clearAll = () => {
    setText('');
    setResult(null);
    setCharCount(0);
    setWordCount(0);
  };

  const useSampleText = (sample) => {
    setText(sample);
    setCharCount(sample.length);
    setWordCount(sample.trim().split(/\s+/).length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-indigo-500/30">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-200">AI-Powered Analysis</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Playground
          </h1>
          <p className="text-lg text-indigo-200 max-w-2xl mx-auto">
            Paste your resume or any text below and let our AI analyze it for skills, 
            keywords, and suggestions. Powered by advanced language models.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Input Area */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden"
            >
              {/* Input Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">Input Text</h2>
                      <p className="text-sm text-indigo-200">Enter your content for analysis</p>
                    </div>
                  </div>
                  
                  {/* Model Selector */}
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="openai" className="bg-slate-800">OpenAI GPT-4</option>
                    <option value="local" className="bg-slate-800">Local Model</option>
                    <option value="claude" className="bg-slate-800">Claude AI</option>
                  </select>
                </div>

                {/* Sample Texts */}
                <div className="flex flex-wrap gap-2">
                  {sampleTexts.map((sample, i) => (
                    <button
                      key={i}
                      onClick={() => useSampleText(sample)}
                      className="text-xs px-3 py-1 bg-white/5 hover:bg-white/10 text-indigo-200 rounded-full border border-white/10 transition-colors"
                    >
                      Sample {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Textarea */}
              <div className="p-6">
                <form onSubmit={submit}>
                  <div className="relative">
                    <textarea
                      ref={textareaRef}
                      value={text}
                      onChange={handleTextChange}
                      placeholder="Paste your resume, job description, or any text here..."
                      className="w-full p-4 pr-24 rounded-xl bg-slate-900/60 border border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 text-white placeholder-indigo-300/50 h-48 transition-all"
                    />
                    
                    {/* Character Counter */}
                    <div className="absolute bottom-4 right-4 text-xs text-indigo-300 bg-black/50 px-2 py-1 rounded-lg">
                      {charCount} chars | {wordCount} words
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 mt-4">
                    <motion.button
                      type="submit"
                      disabled={loading || !text.trim()}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="w-5 h-5" />
                          Analyze with AI
                        </>
                      )}
                    </motion.button>

                    <button
                      type="button"
                      onClick={clearAll}
                      disabled={!text}
                      className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-white font-medium disabled:opacity-50 transition-all flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Clear
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Results Section */}
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden"
                >
                  {/* Results Header */}
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center">
                          <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h2 className="text-xl font-semibold text-white">Analysis Results</h2>
                          <p className="text-sm text-indigo-200">AI-powered insights</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={copyToClipboard}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors relative"
                          title="Copy results"
                        >
                          {copied ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <Copy className="w-5 h-5 text-indigo-400" />
                          )}
                        </button>
                        <button
                          onClick={downloadResults}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Download results"
                        >
                          <Download className="w-5 h-5 text-indigo-400" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Results Content */}
                  <div className="p-6">
                    {result.error ? (
                      <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-6 text-center">
                        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
                        <p className="text-red-200 font-medium">Error: {result.error}</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Score Card */}
                        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-xl p-6 border border-indigo-500/30">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <Award className="w-5 h-5 text-indigo-400" />
                              <span className="text-indigo-200 font-medium">Overall Score</span>
                            </div>
                            <span className="text-2xl font-bold text-white">{result.score}%</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${result.score}%` }}
                            />
                          </div>
                        </div>

                        {/* Keywords */}
                        {result.keywords && result.keywords.length > 0 && (
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                              <Target className="w-5 h-5 text-indigo-400" />
                              Key Skills Found
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {result.keywords.map((keyword, i) => (
                                <motion.span
                                  key={i}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: i * 0.05 }}
                                  className="px-3 py-1 bg-indigo-600/30 text-indigo-200 rounded-full text-sm border border-indigo-500/50"
                                >
                                  {keyword}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Suggestions */}
                        {result.suggestions && result.suggestions.length > 0 && (
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                              <Lightbulb className="w-5 h-5 text-yellow-400" />
                              Improvement Suggestions
                            </h3>
                            <ul className="space-y-2">
                              {result.suggestions.map((suggestion, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-2 p-3 bg-white/5 rounded-lg border border-white/10"
                                >
                                  <ChevronRight className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                                  <span className="text-slate-300">{suggestion}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Feedback */}
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <span className="text-sm text-indigo-200">Was this analysis helpful?</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setFeedback('positive')}
                              className={`p-2 rounded-lg transition-colors ${
                                feedback === 'positive' ? 'bg-green-600/30 text-green-400' : 'hover:bg-white/10 text-indigo-400'
                              }`}
                            >
                              <ThumbsUp className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => setFeedback('negative')}
                              className={`p-2 rounded-lg transition-colors ${
                                feedback === 'negative' ? 'bg-red-600/30 text-red-400' : 'hover:bg-white/10 text-indigo-400'
                              }`}
                            >
                              <ThumbsDown className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Info Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* Quick Stats */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-400" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-indigo-200">Analyses Today</span>
                    <span className="text-white font-bold">24</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-indigo-200">Avg. Score</span>
                    <span className="text-white font-bold">78%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-indigo-200">Processing Time</span>
                    <span className="text-white font-bold">1.2s</span>
                  </div>
                </div>
              </div>

              {/* Recent History */}
              {history.length > 0 && (
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-indigo-400" />
                    Recent Analyses
                  </h3>
                  <div className="space-y-3">
                    {history.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors"
                        onClick={() => setText(item.text)}
                      >
                        <p className="text-sm text-white mb-1">{item.text}</p>
                        <div className="flex justify-between text-xs">
                          <span className="text-indigo-300">
                            {new Date(item.timestamp).toLocaleTimeString()}
                          </span>
                          <span className="text-emerald-400">Score: {item.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tips */}
              <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-2xl border border-indigo-500/30 p-6">
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400" />
                  Pro Tips
                </h3>
                <ul className="space-y-2 text-sm text-indigo-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Include your full work experience
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Add specific technical skills
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Mention achievements with numbers
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Use industry keywords
                  </li>
                </ul>
              </div>

              {/* Model Info */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <Rocket className="w-5 h-5 text-indigo-400" />
                  <span className="text-white font-medium">Current Model</span>
                </div>
                <p className="text-sm text-indigo-200">
                  {selectedModel === 'openai' && 'OpenAI GPT-4 - Most accurate'}
                  {selectedModel === 'local' && 'Local Model - Fast & Private'}
                  {selectedModel === 'claude' && 'Claude AI - Great for creative text'}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: <Brain />, label: 'AI-Powered', desc: 'Advanced ML models' },
            { icon: <Zap />, label: 'Real-time', desc: 'Instant results' },
            { icon: <Shield />, label: 'Secure', desc: 'Data encrypted' },
            { icon: <Users />, label: '10K+ Users', desc: 'Trusted platform' }
          ].map((feature, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
              <div className="flex justify-center text-indigo-400 mb-2">{feature.icon}</div>
              <div className="text-white font-medium text-sm">{feature.label}</div>
              <div className="text-indigo-300 text-xs">{feature.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}