
import React, { useState } from 'react';
import { ForbiddenWord } from '../types';

interface Props {
  onStart: (names: string[], extraWords: ForbiddenWord[]) => void;
  defaultWords: ForbiddenWord[];
}

const SetupScreen: React.FC<Props> = ({ onStart, defaultWords }) => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [customSegment, setCustomSegment] = useState('');

  const parseCustomWords = (text: string): ForbiddenWord[] => {
    // Extract unique Chinese characters from the input text
    const chars = Array.from(new Set(text.match(/[\u4e00-\u9fa5]/g) || []));
    return chars.map(char => ({
      char,
      frequency: '自定义',
      difficulty: '未知',
      description: '玩家添加的秘密情报。'
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const extra = parseCustomWords(customSegment);
    onStart([name1, name2], extra);
  };

  return (
    <div className="bg-white rounded-[50px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] p-10 max-w-2xl w-full mt-8 border-8 border-indigo-50 relative overflow-hidden">
      {/* Decorative Character Art Background Hints */}
      <div className="absolute top-0 right-0 p-4 text-8xl opacity-10 rotate-12 select-none pointer-events-none">🦊</div>
      <div className="absolute bottom-0 left-0 p-4 text-8xl opacity-10 -rotate-12 select-none pointer-events-none">🐰</div>

      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-4 bg-slate-100 px-6 py-2 rounded-full mb-6">
          <span className="text-2xl">🚔</span>
          <span className="text-xs font-black text-slate-500 tracking-widest uppercase">ZPD 训练场入口</span>
        </div>
        <h2 className="text-4xl font-black text-slate-800 mb-2">言灵大作战</h2>
        <p className="text-slate-400 font-medium">谁会是动物城最守规矩的市民？</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Nick Side */}
          <div className="p-6 rounded-[35px] bg-gradient-to-br from-orange-50 to-amber-50 border-4 border-orange-100 shadow-inner group transition-all hover:border-orange-300">
            <div className="text-center mb-4">
              <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">🦊</div>
              <label className="text-lg font-black text-orange-700 block">狐尼克</label>
            </div>
            <input
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="尼克的称号..."
              className="w-full px-4 py-4 rounded-2xl bg-white border-2 border-orange-200 focus:border-orange-500 outline-none transition-all font-bold text-center placeholder:text-orange-200"
              required
            />
          </div>

          {/* Judy Side */}
          <div className="p-6 rounded-[35px] bg-gradient-to-br from-blue-50 to-indigo-50 border-4 border-blue-100 shadow-inner group transition-all hover:border-blue-300">
            <div className="text-center mb-4">
              <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">🐰</div>
              <label className="text-lg font-black text-blue-700 block">朱迪</label>
            </div>
            <input
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="朱迪的勋章..."
              className="w-full px-4 py-4 rounded-2xl bg-white border-2 border-blue-200 focus:border-blue-500 outline-none transition-all font-bold text-center placeholder:text-blue-200"
              required
            />
          </div>
        </div>

        {/* Custom Word Bank Segment */}
        <div className="bg-slate-50 p-8 rounded-[40px] border-4 border-dashed border-slate-200 hover:border-indigo-200 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-black text-slate-700 flex items-center gap-2">
              <span className="text-xl">📋</span> 扩充机密字库
            </h4>
            <span className="text-[10px] bg-slate-200 px-2 py-1 rounded text-slate-500 font-bold uppercase tracking-widest">Optional</span>
          </div>
          <textarea
            value={customSegment}
            onChange={(e) => setCustomSegment(e.target.value)}
            placeholder="粘贴一段文字或词汇（如：你是猪吗？我不是。），系统将自动提取其中的汉字混入今天的随机库..."
            className="w-full h-32 px-5 py-4 rounded-3xl border-2 border-slate-100 focus:border-indigo-400 outline-none text-sm font-medium resize-none leading-relaxed"
          />
          <div className="mt-2 text-[10px] text-slate-400 italic text-right px-2">
            * 抽取时将从系统库与此扩展库中随机挑选
          </div>
        </div>

        <button
          type="submit"
          className="group w-full py-6 rounded-[30px] bg-slate-900 text-white font-black text-2xl hover:bg-black transition-all shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] flex items-center justify-center gap-4 active:scale-95"
        >
          <span className="text-3xl animate-pulse">⚡</span>
          <span>开启心之对决</span>
          <span className="text-3xl animate-pulse">⚡</span>
        </button>
      </form>
    </div>
  );
};

export default SetupScreen;
