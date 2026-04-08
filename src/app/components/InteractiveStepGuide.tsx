import { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Play, AlertTriangle } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  warning?: string;
  tips?: string[];
}

interface InteractiveStepGuideProps {
  title: string;
  steps: Step[];
  color?: string;
}

export function InteractiveStepGuide({ title, steps, color = 'from-blue-500 to-blue-600' }: InteractiveStepGuideProps) {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [isStarted, setIsStarted] = useState(false);

  const toggleStep = (index: number) => {
    setExpandedStep(expandedStep === index ? null : index);
  };

  const toggleComplete = (index: number) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(index)) {
      newCompleted.delete(index);
    } else {
      newCompleted.add(index);
    }
    setCompletedSteps(newCompleted);
  };

  const resetProgress = () => {
    setCompletedSteps(new Set());
    setExpandedStep(null);
    setIsStarted(false);
  };

  const allCompleted = completedSteps.size === steps.length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">{title}</h3>
        {isStarted && (
          <div className="text-sm">
            <span className="text-gray-500">进度: </span>
            <span className={`font-bold ${allCompleted ? 'text-green-600' : 'text-blue-600'}`}>
              {completedSteps.size} / {steps.length}
            </span>
          </div>
        )}
      </div>

      {!isStarted ? (
        <div className="text-center py-12">
          <div className={`w-20 h-20 bg-gradient-to-br ${color} rounded-full flex items-center justify-center mx-auto mb-6`}>
            <Play className="w-10 h-10 text-white ml-1" />
          </div>
          <h4 className="text-xl font-semibold mb-3">准备学习急救步骤</h4>
          <p className="text-gray-600 mb-6">
            跟随交互式指导，逐步学习{title}的完整流程
          </p>
          <button
            onClick={() => {
              setIsStarted(true);
              setExpandedStep(0);
            }}
            className={`inline-flex items-center gap-2 bg-gradient-to-r ${color} text-white px-8 py-4 rounded-xl hover:shadow-lg transition-all font-medium`}
          >
            <Play className="w-5 h-5" />
            开始学习
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {steps.map((step, index) => {
              const isExpanded = expandedStep === index;
              const isCompleted = completedSteps.has(index);

              return (
                <div
                  key={index}
                  className={`border-2 rounded-xl transition-all ${
                    isCompleted
                      ? 'border-green-300 bg-green-50'
                      : isExpanded
                      ? 'border-blue-300 bg-blue-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <button
                    onClick={() => toggleStep(index)}
                    className="w-full flex items-center justify-between p-4 text-left"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleComplete(index);
                        }}
                        className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'border-green-500 bg-green-500'
                            : 'border-gray-300 hover:border-blue-500'
                        }`}
                      >
                        {isCompleted && <CheckCircle className="w-5 h-5 text-white" />}
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold ${isCompleted ? 'text-green-700' : 'text-gray-900'}`}>
                            步骤 {index + 1}:
                          </span>
                          <span className={isCompleted ? 'text-green-700' : 'text-gray-900'}>
                            {step.title}
                          </span>
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-2 border-t border-gray-200 space-y-4 animate-in slide-in-from-top-2 duration-200">
                      <p className="text-gray-700 leading-relaxed">{step.description}</p>

                      {step.warning && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex gap-3">
                          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="font-semibold text-yellow-800 text-sm mb-1">注意事项</div>
                            <p className="text-sm text-yellow-700">{step.warning}</p>
                          </div>
                        </div>
                      )}

                      {step.tips && step.tips.length > 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="font-semibold text-blue-800 text-sm mb-2">💡 实用提示</div>
                          <ul className="space-y-1">
                            {step.tips.map((tip, tipIndex) => (
                              <li key={tipIndex} className="text-sm text-blue-700 flex gap-2">
                                <span>•</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex gap-3 pt-2">
                        {index < steps.length - 1 && (
                          <button
                            onClick={() => {
                              toggleComplete(index);
                              setExpandedStep(index + 1);
                            }}
                            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
                          >
                            完成并继续
                          </button>
                        )}
                        {index === steps.length - 1 && !isCompleted && (
                          <button
                            onClick={() => toggleComplete(index)}
                            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-medium"
                          >
                            标记为完成
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allCompleted && (
            <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-xl p-6 text-center animate-in zoom-in-95 duration-300">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h4 className="text-2xl font-bold text-green-800 mb-2">恭喜完成学习！</h4>
              <p className="text-green-700 mb-4">
                您已掌握{title}的完整流程。建议定期复习以保持熟练度。
              </p>
              <button
                onClick={resetProgress}
                className="bg-white text-green-700 px-6 py-3 rounded-lg hover:bg-green-50 transition-colors font-medium border border-green-300"
              >
                重新学习
              </button>
            </div>
          )}

          {!allCompleted && (
            <div className="flex gap-3">
              <button
                onClick={resetProgress}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-all"
              >
                重置进度
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
