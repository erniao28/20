
import React, { useState } from 'react';
import { TRUTH_PUNISHMENTS, DARE_PUNISHMENTS } from '../constants';

interface Props {
  loserName: string;
  onClose: () => void;
}

const PunishmentModal: React.FC<Props> = ({ loserName, onClose }) => {
  const [selected, setSelected] = useState<{ type: '真心话' | '大冒险'; content: string } | null>(null);

  const handlePick = (type: 'TRUTH' | 'DARE') => {
    const list = type === 'TRUTH' ? TRUTH_PUNISHMENTS : DARE_PUNISHMENTS;
    const randomIndex = Math.floor(Math.random() * list.length);
    setSelected({
      type: type === 'TRUTH' ? '真心话' : '大冒险',
      content: list[randomIndex]
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        {!selected ? (
          <div className="text-center">
            <h2 className="text-3xl font-black text-slate-800 mb-2">惩罚降临！</h2>
            <p className="text-slate-500 mb-8">败者 <span className="font-bold text-rose-600">{loserName}</span>，请做出你的选择</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handlePick('TRUTH')}
                className="py-12 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-indigo-600 hover:bg-indigo-100 transition-colors"
              >
                <div className="text-3xl mb-2">💬</div>
                <div className="font-bold">真心话</div>
              </button>
              <button
                onClick={() => handlePick('DARE')}
                className="py-12 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-600 hover:bg-rose-100 transition-colors"
              >
                <div className="text-3xl mb-2">🔥</div>
                <div className="font-bold">大冒险</div>
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className={`inline-block px-4 py-1 rounded-full mb-4 font-bold ${selected.type === '真心话' ? 'bg-indigo-100 text-indigo-600' : 'bg-rose-100 text-rose-600'}`}>
              {selected.type}
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-8 leading-relaxed">
              {selected.content}
            </div>
            <button
              onClick={onClose}
              className="w-full py-4 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors"
            >
              接受挑战，完成惩罚
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PunishmentModal;
