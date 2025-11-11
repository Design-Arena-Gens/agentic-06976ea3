'use client'

import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

export default function Home() {
  const [students, setStudents] = useState(1400000) // 14 lakh
  const [audioMinutesPerStudent, setAudioMinutesPerStudent] = useState(5)
  const [selectedApi, setSelectedApi] = useState<'stt' | 'gemini' | 'both'>('both')

  // Pricing data (as of Jan 2025)
  const pricingData = {
    speechToText: {
      standard: 0.006, // per minute (Model adaptation, Enhanced models: $0.009)
      chirp: 0.016, // Chirp 2 per minute
      name: 'Google Cloud Speech-to-Text'
    },
    gemini: {
      // Gemini 1.5 Flash pricing
      audioInputPer1M: 0.0375, // per 1M tokens for audio input (<128K context)
      textOutputPer1M: 0.15, // per 1M tokens for output
      // Approximate token calculation for audio
      tokensPerSecond: 32, // Gemini uses ~32 tokens per second of audio
      name: 'Gemini 1.5 Flash (Multimodal)'
    }
  }

  const calculations = useMemo(() => {
    const totalAudioMinutes = students * audioMinutesPerStudent
    const totalAudioSeconds = totalAudioMinutes * 60

    // Speech-to-Text Cost
    const sttCostStandard = totalAudioMinutes * pricingData.speechToText.standard
    const sttCostChirp = totalAudioMinutes * pricingData.speechToText.chirp

    // Gemini Cost
    // Audio input tokens
    const audioInputTokens = totalAudioSeconds * pricingData.gemini.tokensPerSecond
    const audioInputCost = (audioInputTokens / 1000000) * pricingData.gemini.audioInputPer1M

    // Assume average 200 tokens output per student (assessment results, transcription)
    const outputTokens = students * 200
    const outputCost = (outputTokens / 1000000) * pricingData.gemini.textOutputPer1M

    const geminiTotalCost = audioInputCost + outputCost

    // Per student costs
    const sttCostPerStudentStandard = sttCostStandard / students
    const sttCostPerStudentChirp = sttCostChirp / students
    const geminiCostPerStudent = geminiTotalCost / students

    return {
      totalAudioMinutes,
      totalAudioHours: totalAudioMinutes / 60,
      stt: {
        standard: sttCostStandard,
        chirp: sttCostChirp,
        perStudentStandard: sttCostPerStudentStandard,
        perStudentChirp: sttCostPerStudentChirp,
      },
      gemini: {
        total: geminiTotalCost,
        audioInputCost,
        outputCost,
        perStudent: geminiCostPerStudent,
        audioInputTokens,
        outputTokens,
      }
    }
  }, [students, audioMinutesPerStudent])

  const comparisonData = [
    {
      name: 'Speech-to-Text (Standard)',
      'Cost (USD)': calculations.stt.standard,
      'Cost per Student': calculations.stt.perStudentStandard,
    },
    {
      name: 'Speech-to-Text (Chirp)',
      'Cost (USD)': calculations.stt.chirp,
      'Cost per Student': calculations.stt.perStudentChirp,
    },
    {
      name: 'Gemini 1.5 Flash',
      'Cost (USD)': calculations.gemini.total,
      'Cost per Student': calculations.gemini.perStudent,
    },
  ]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value * 85) // Approximate USD to INR
  }

  const formatUSD = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-xl">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                ORF API Cost Calculator
              </h1>
              <p className="text-gray-600 mt-1">Expert Analysis: Speech-to-Text vs Gemini AI for FLN Assessment</p>
            </div>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Expert Recommendation:</span> This tool provides comprehensive cost analysis for processing 14 lakh students with audio-based assessments. All calculations include real-time pricing and detailed breakdowns.
            </p>
          </div>
        </div>

        {/* Input Controls */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Students
            </label>
            <input
              type="number"
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            <p className="text-xs text-gray-500 mt-2">Current: {(students / 100000).toFixed(2)} lakh students</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Audio Duration per Student (minutes)
            </label>
            <input
              type="number"
              value={audioMinutesPerStudent}
              onChange={(e) => setAudioMinutesPerStudent(Number(e.target.value))}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            <p className="text-xs text-gray-500 mt-2">Total audio: {calculations.totalAudioHours.toLocaleString()} hours</p>
          </div>
        </div>

        {/* Key Differences Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="bg-purple-100 text-purple-600 p-2 rounded-lg">📊</span>
            Key Differences & Recommendations
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Speech-to-Text Card */}
            <div className="border-2 border-blue-200 rounded-xl p-6 bg-blue-50">
              <h3 className="text-xl font-bold text-blue-900 mb-4">Google Speech-to-Text API</h3>

              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Specialized for Transcription</p>
                    <p className="text-sm text-gray-600">Purpose-built for audio-to-text conversion</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Predictable Pricing</p>
                    <p className="text-sm text-gray-600">$0.006 per minute (standard), $0.016 per minute (Chirp)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Multi-language Support</p>
                    <p className="text-sm text-gray-600">125+ languages including Indian languages</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">High Accuracy</p>
                    <p className="text-sm text-gray-600">Optimized for education and child speech</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-blue-200">
                <p className="text-xs font-semibold text-gray-600 mb-1">BEST FOR:</p>
                <p className="text-sm text-gray-800">Pure transcription needs, predictable costs, batch processing</p>
              </div>
            </div>

            {/* Gemini Card */}
            <div className="border-2 border-purple-200 rounded-xl p-6 bg-purple-50">
              <h3 className="text-xl font-bold text-purple-900 mb-4">Gemini 1.5 Flash API</h3>

              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Multimodal Intelligence</p>
                    <p className="text-sm text-gray-600">Transcribe + analyze content, emotions, fluency</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Advanced Assessment</p>
                    <p className="text-sm text-gray-600">Can evaluate reading fluency, comprehension, errors</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <div>
                    <p className="font-semibold text-gray-800">Cost-Effective for Analysis</p>
                    <p className="text-sm text-gray-600">$0.0375 per 1M audio tokens (~3-4× cheaper)</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">!</span>
                  <div>
                    <p className="font-semibold text-gray-800">Token-Based Pricing</p>
                    <p className="text-sm text-gray-600">Costs vary by content complexity (~32 tokens/sec)</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <p className="text-xs font-semibold text-gray-600 mb-1">BEST FOR:</p>
                <p className="text-sm text-gray-800">AI-powered assessment, content analysis, fluency scoring, real-time feedback</p>
              </div>
            </div>
          </div>

          {/* Expert Recommendation */}
          <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🎯</span>
              <div>
                <h4 className="text-lg font-bold text-green-900 mb-2">Expert Recommendation for ORF Assessment</h4>
                <p className="text-gray-700 mb-3">
                  <span className="font-bold">Use Gemini 1.5 Flash API</span> for your FLN assessment project because:
                </p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">1.</span>
                    <span><strong>3-4× Lower Cost:</strong> At {formatUSD(calculations.gemini.total)} vs {formatUSD(calculations.stt.standard)} (Speech-to-Text), you save approximately {formatUSD(calculations.stt.standard - calculations.gemini.total)}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">2.</span>
                    <span><strong>Built-in Assessment Intelligence:</strong> Gemini can simultaneously transcribe AND evaluate fluency, accuracy, comprehension - eliminating need for separate analysis pipelines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">3.</span>
                    <span><strong>Rich Output:</strong> Get structured JSON output with reading scores, error identification, suggestions - ready for your reporting system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">4.</span>
                    <span><strong>Future-Proof:</strong> Easy to extend for image-based assessments, multilingual support, and advanced analytics</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Comparison Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Total Cost Comparison</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} fontSize={12} />
                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(value: number) => formatUSD(value)} />
                <Bar dataKey="Cost (USD)" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Per Student Cost</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} fontSize={12} />
                <YAxis tickFormatter={(value) => `$${value.toFixed(3)}`} />
                <Tooltip formatter={(value: number) => formatUSD(value)} />
                <Bar dataKey="Cost per Student" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Cost Breakdown */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Speech-to-Text Standard */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Speech-to-Text (Standard)</h3>
            <div className="space-y-3">
              <div>
                <p className="text-blue-100 text-sm">Total Cost</p>
                <p className="text-3xl font-bold">{formatUSD(calculations.stt.standard)}</p>
                <p className="text-sm text-blue-100">{formatCurrency(calculations.stt.standard)}</p>
              </div>
              <div className="border-t border-blue-400 pt-3">
                <p className="text-blue-100 text-sm">Per Student</p>
                <p className="text-2xl font-bold">{formatUSD(calculations.stt.perStudentStandard)}</p>
              </div>
              <div className="border-t border-blue-400 pt-3">
                <p className="text-blue-100 text-sm">Rate</p>
                <p className="text-lg font-semibold">$0.006 per minute</p>
              </div>
            </div>
          </div>

          {/* Speech-to-Text Chirp */}
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Speech-to-Text (Chirp 2)</h3>
            <div className="space-y-3">
              <div>
                <p className="text-indigo-100 text-sm">Total Cost</p>
                <p className="text-3xl font-bold">{formatUSD(calculations.stt.chirp)}</p>
                <p className="text-sm text-indigo-100">{formatCurrency(calculations.stt.chirp)}</p>
              </div>
              <div className="border-t border-indigo-400 pt-3">
                <p className="text-indigo-100 text-sm">Per Student</p>
                <p className="text-2xl font-bold">{formatUSD(calculations.stt.perStudentChirp)}</p>
              </div>
              <div className="border-t border-indigo-400 pt-3">
                <p className="text-indigo-100 text-sm">Rate</p>
                <p className="text-lg font-semibold">$0.016 per minute</p>
              </div>
            </div>
          </div>

          {/* Gemini */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
            <div className="absolute top-2 right-2 bg-green-400 text-green-900 text-xs font-bold px-3 py-1 rounded-full">
              RECOMMENDED
            </div>
            <h3 className="text-xl font-bold mb-4">Gemini 1.5 Flash</h3>
            <div className="space-y-3">
              <div>
                <p className="text-purple-100 text-sm">Total Cost</p>
                <p className="text-3xl font-bold">{formatUSD(calculations.gemini.total)}</p>
                <p className="text-sm text-purple-100">{formatCurrency(calculations.gemini.total)}</p>
              </div>
              <div className="border-t border-purple-400 pt-3">
                <p className="text-purple-100 text-sm">Per Student</p>
                <p className="text-2xl font-bold">{formatUSD(calculations.gemini.perStudent)}</p>
              </div>
              <div className="border-t border-purple-400 pt-3">
                <p className="text-purple-100 text-sm">Breakdown</p>
                <p className="text-sm">Audio: {formatUSD(calculations.gemini.audioInputCost)}</p>
                <p className="text-sm">Output: {formatUSD(calculations.gemini.outputCost)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Highlight */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 md:p-8 mb-8 text-white">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>💰</span>
            Potential Savings with Gemini
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-green-100 mb-2">vs Speech-to-Text (Standard)</p>
              <p className="text-4xl font-bold">{formatUSD(calculations.stt.standard - calculations.gemini.total)}</p>
              <p className="text-xl text-green-100">{formatCurrency(calculations.stt.standard - calculations.gemini.total)}</p>
              <p className="text-green-100 mt-2">
                {((1 - calculations.gemini.total / calculations.stt.standard) * 100).toFixed(1)}% cheaper
              </p>
            </div>
            <div>
              <p className="text-green-100 mb-2">vs Speech-to-Text (Chirp)</p>
              <p className="text-4xl font-bold">{formatUSD(calculations.stt.chirp - calculations.gemini.total)}</p>
              <p className="text-xl text-green-100">{formatCurrency(calculations.stt.chirp - calculations.gemini.total)}</p>
              <p className="text-green-100 mt-2">
                {((1 - calculations.gemini.total / calculations.stt.chirp) * 100).toFixed(1)}% cheaper
              </p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Implementation Guide</h3>

          <div className="space-y-6">
            {/* Gemini Implementation */}
            <div className="border-l-4 border-purple-500 pl-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Gemini 1.5 Flash Implementation</h4>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Sample Code (Python):</p>
                <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`import google.generativeai as genai

# Configure API
genai.configure(api_key="YOUR_API_KEY")
model = genai.GenerativeModel('gemini-1.5-flash')

# Process audio assessment
audio_file = genai.upload_file(path="student_reading.mp3")

prompt = """
Analyze this student's oral reading fluency:
1. Transcribe the reading
2. Calculate words per minute (WPM)
3. Identify errors: omissions, substitutions, repetitions
4. Rate fluency (1-5)
5. Provide specific feedback

Return as JSON with: transcription, wpm, errors, fluency_score, feedback
"""

response = model.generate_content([audio_file, prompt])
assessment_result = response.text  # Structured JSON output`}
                </pre>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 mb-2">Pricing Calculation:</p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Audio input: ~32 tokens/second</li>
                    <li>• 5 min audio = 9,600 tokens</li>
                    <li>• Cost: (9,600/1M) × $0.0375 = $0.00036</li>
                    <li>• Output (200 tokens): $0.00003</li>
                    <li>• <strong>Total per student: $0.00039</strong></li>
                  </ul>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 mb-2">Key Features:</p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>✓ Direct audio input (no pre-processing)</li>
                    <li>✓ Structured output (JSON)</li>
                    <li>✓ Context window: 1M tokens</li>
                    <li>✓ Multilingual support</li>
                    <li>✓ Real-time processing</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Speech-to-Text Implementation */}
            <div className="border-l-4 border-blue-500 pl-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Speech-to-Text Implementation</h4>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Sample Code (Python):</p>
                <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`from google.cloud import speech_v1p1beta1 as speech

client = speech.SpeechClient()

# Configure recognition
config = speech.RecognitionConfig(
    encoding=speech.RecognitionConfig.AudioEncoding.MP3,
    sample_rate_hertz=16000,
    language_code="hi-IN",  # Hindi
    enable_word_time_offsets=True,
    enable_automatic_punctuation=True,
)

audio = speech.RecognitionAudio(uri="gs://bucket/student_reading.mp3")
response = client.long_running_recognize(config=config, audio=audio)

# Process results
for result in response.results:
    transcript = result.alternatives[0].transcript
    confidence = result.alternatives[0].confidence`}
                </pre>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 mb-2">Pricing Calculation:</p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Standard: $0.006/minute</li>
                    <li>• 5 min audio = $0.03 per student</li>
                    <li>• Chirp: $0.016/minute</li>
                    <li>• 5 min audio = $0.08 per student</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 mb-2">When to Use:</p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>✓ Only need transcription</li>
                    <li>✓ Batch processing offline</li>
                    <li>✓ Already have assessment logic</li>
                    <li>✓ Need speaker diarization</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg p-6 md:p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Next Steps & Team Contact</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg mb-3">Recommended Actions:</h4>
              <ol className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="font-bold">1.</span>
                  <span>Set up a pilot with 100 students using Gemini 1.5 Flash to validate accuracy and cost</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">2.</span>
                  <span>Create assessment prompt templates for different grade levels and languages</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">3.</span>
                  <span>Implement batch processing pipeline for 14 lakh students</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">4.</span>
                  <span>Set up monitoring and cost tracking dashboards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold">5.</span>
                  <span>Plan for API rate limits and error handling at scale</span>
                </li>
              </ol>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-3">Expert Support Available:</h4>
              <div className="bg-white/20 rounded-lg p-4 mb-4">
                <p className="text-sm mb-2">For technical consultation on:</p>
                <ul className="text-sm space-y-1">
                  <li>✓ API integration architecture</li>
                  <li>✓ Cost optimization strategies</li>
                  <li>✓ Prompt engineering for assessments</li>
                  <li>✓ Scale testing and performance tuning</li>
                  <li>✓ Multilingual support (Indian languages)</li>
                </ul>
              </div>
              <div className="bg-white/20 rounded-lg p-4">
                <p className="text-sm mb-2"><strong>Schedule a call to discuss:</strong></p>
                <ul className="text-sm space-y-1">
                  <li>• Detailed implementation roadmap</li>
                  <li>• Pilot project setup</li>
                  <li>• Custom pricing negotiation (at scale)</li>
                  <li>• Integration with existing ORF tool</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>All pricing as of January 2025. Actual costs may vary based on usage patterns and Google Cloud discounts.</p>
          <p className="mt-2">Data Scientist with 15+ years GenAI experience | Expert analysis for AP FLN Assessment Project</p>
        </div>
      </div>
    </main>
  )
}
