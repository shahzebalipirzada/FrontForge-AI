import React, { useState } from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Bot, Eye, EyeOff, Check, Cpu, Sliders, Terminal } from 'lucide-react';
import type { AIModel } from '../../types/settings';

const MODEL_OPTIONS: { id: AIModel; name: string; provider: string; description: string; badge: string }[] = [
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    description: 'Fastest & highest accuracy for React components, Tailwind styling, and complex UI state.',
    badge: 'Recommended',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    description: 'Omni model excels at multimodal code comprehension and clean TypeScript architectural patterns.',
    badge: 'Popular',
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google AI',
    description: 'Massive context length ideal for analyzing huge component libraries and design tokens.',
    badge: '2M Context',
  },
  {
    id: 'deepseek-v3',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    description: 'High performance open-weights reasoning model optimized for web app generation.',
    badge: 'Fast',
  },
];

export const AISettings: React.FC = () => {
  const { draftSettings, updateAI } = useSettingsStore();
  const { ai } = draftSettings;

  const [showAnthropic, setShowAnthropic] = useState(false);
  const [showOpenAI, setShowOpenAI] = useState(false);
  const [showGoogle, setShowGoogle] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Bot className="w-5 h-5 text-indigo-400" />
          AI Models & API Configuration
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure default AI generation models, custom system instructions, and secure API keys.
        </p>
      </div>

      {/* Default Model Cards */}
      <div className="space-y-4">
        <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider">
          Default Generation Model
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODEL_OPTIONS.map((model) => {
            const isSelected = ai.defaultModel === model.id;
            return (
              <div
                key={model.id}
                onClick={() => updateAI({ defaultModel: model.id })}
                className={`p-4 rounded-2xl cursor-pointer transition-all border relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500 shadow-lg shadow-indigo-500/10'
                    : 'glass-card border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Cpu className={`w-4 h-4 ${isSelected ? 'text-indigo-400' : 'text-slate-500'}`} />
                      <h4 className="text-sm font-bold text-slate-100">{model.name}</h4>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-indigo-500 text-white'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {model.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{model.description}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800/60">
                  <span>Provider: {model.provider}</span>
                  {isSelected && (
                    <span className="text-indigo-400 font-semibold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Selected
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* API Key Management */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          API Key Credentials
        </h3>

        <div className="space-y-4">
          {/* Anthropic API Key */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-medium text-slate-300">Anthropic API Key</label>
              <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Valid Key
              </span>
            </div>
            <div className="relative">
              <input
                type={showAnthropic ? 'text' : 'password'}
                value={ai.anthropicKey}
                onChange={(e) => updateAI({ anthropicKey: e.target.value })}
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-4 pr-10 py-2 text-sm text-slate-200 font-mono transition-all outline-none"
              />
              <button
                type="button"
                onClick={() => setShowAnthropic(!showAnthropic)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showAnthropic ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* OpenAI API Key */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-medium text-slate-300">OpenAI API Key</label>
              <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Valid Key
              </span>
            </div>
            <div className="relative">
              <input
                type={showOpenAI ? 'text' : 'password'}
                value={ai.openaiKey}
                onChange={(e) => updateAI({ openaiKey: e.target.value })}
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-4 pr-10 py-2 text-sm text-slate-200 font-mono transition-all outline-none"
              />
              <button
                type="button"
                onClick={() => setShowOpenAI(!showOpenAI)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showOpenAI ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Google AI Key */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-medium text-slate-300">Google Gemini API Key</label>
              <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Valid Key
              </span>
            </div>
            <div className="relative">
              <input
                type={showGoogle ? 'text' : 'password'}
                value={ai.googleKey}
                onChange={(e) => updateAI({ googleKey: e.target.value })}
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-4 pr-10 py-2 text-sm text-slate-200 font-mono transition-all outline-none"
              />
              <button
                type="button"
                onClick={() => setShowGoogle(!showGoogle)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showGoogle ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Model Hyperparameters */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" /> Model Hyperparameters
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-300">Temperature</label>
              <span className="text-xs font-mono font-bold text-indigo-400">{ai.temperature}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.0"
              step="0.05"
              value={ai.temperature}
              onChange={(e) => updateAI({ temperature: parseFloat(e.target.value) })}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>Precise (0.0)</span>
              <span>Balanced (0.7)</span>
              <span>Creative (1.0)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-medium text-slate-300">Max Generation Tokens</label>
              <span className="text-xs font-mono font-bold text-indigo-400">{ai.maxTokens}</span>
            </div>
            <input
              type="range"
              min="1024"
              max="8192"
              step="512"
              value={ai.maxTokens}
              onChange={(e) => updateAI({ maxTokens: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>1K Tokens</span>
              <span>4K Tokens</span>
              <span>8K Tokens</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div>
            <h4 className="text-sm font-semibold text-slate-200">Stream Token Responses</h4>
            <p className="text-xs text-slate-400">Stream component generation tokens in real-time</p>
          </div>
          <button
            onClick={() => updateAI({ streamResponses: !ai.streamResponses })}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              ai.streamResponses ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                ai.streamResponses ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* System Prompt Editor */}
      <div className="glass-card rounded-2xl p-6 space-y-3">
        <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Terminal className="w-4 h-4 text-indigo-400" /> Default Workspace System Prompt
        </label>
        <textarea
          rows={3}
          value={ai.systemPrompt}
          onChange={(e) => updateAI({ systemPrompt: e.target.value })}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl p-3 text-xs text-slate-200 font-mono leading-relaxed transition-all outline-none resize-y"
        />
      </div>
    </div>
  );
};
