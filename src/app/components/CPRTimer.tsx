import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Heart, Wind } from 'lucide-react';

export function CPRTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [compressions, setCompressions] = useState(0);
  const [breaths, setBreaths] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [phase, setPhase] = useState<'compression' | 'breath'>('compression');
  const [lastPressed, setLastPressed] = useState<'compression' | 'breath' | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setCompressions(0);
    setBreaths(0);
    setCycles(0);
    setTimeElapsed(0);
    setPhase('compression');
    setLastPressed(null);
  };

  const handleCompression = () => {
    if (!isRunning) return;
    const newCompressions = compressions + 1;
    setCompressions(newCompressions);
    setLastPressed('compression');
    playBeep(220);
    if (newCompressions % 30 === 0) {
      setPhase('breath');
    }
  };

  const handleBreath = () => {
    if (!isRunning || phase !== 'breath') return;
    const newBreaths = breaths + 1;
    setBreaths(newBreaths);
    setLastPressed('breath');
    playBeep(440);
    if (newBreaths % 2 === 0) {
      setPhase('compression');
      setCycles((c) => c + 1);
    }
  };

  const playBeep = (frequency: number) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.1);
    } catch {
      // Silently fail if audio not available
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const compressionProgress = compressions % 30;
  const breathProgress = breaths % 2;

  return (
    <div>
      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-28 h-28 rounded-full mb-3 relative" style={{ backgroundColor: '#e8eef3' }}>
          <div className="text-3xl font-bold" style={{ color: '#2c5f7f' }}>{formatTime(timeElapsed)}</div>
          {isRunning && (
            <div className="absolute inset-0 rounded-full border-2 animate-ping opacity-30" style={{ borderColor: '#2c5f7f' }}></div>
          )}
        </div>
        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
          <Volume2 className="w-3.5 h-3.5" />
          <span>节拍提示已启用</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="rounded-xl p-4 text-center" style={{ backgroundColor: '#fdf1ee' }}>
          <div className="text-2xl font-bold mb-0.5" style={{ color: '#d9634a' }}>{compressions}</div>
          <div className="text-xs" style={{ color: '#b05035' }}>按压次数</div>
        </div>
        <div className="rounded-xl p-4 text-center" style={{ backgroundColor: '#edf3f8' }}>
          <div className="text-2xl font-bold mb-0.5" style={{ color: '#4a7c9e' }}>{breaths}</div>
          <div className="text-xs" style={{ color: '#2c5f7f' }}>人工呼吸</div>
        </div>
        <div className="rounded-xl p-4 text-center" style={{ backgroundColor: '#e8f5f0' }}>
          <div className="text-2xl font-bold mb-0.5" style={{ color: '#5a9b7d' }}>{cycles}</div>
          <div className="text-xs" style={{ color: '#3d7a5e' }}>完成周期</div>
        </div>
      </div>

      {/* Current Phase indicator */}
      <div
        className="rounded-xl p-4 mb-5 text-white text-center"
        style={{
          background:
            phase === 'compression'
              ? 'linear-gradient(135deg, #2c5f7f 0%, #1e4560 100%)'
              : 'linear-gradient(135deg, #5a9b7d 0%, #3d7a5e 100%)',
        }}
      >
        <div className="text-xs opacity-75 mb-1">当前阶段</div>
        <div className="font-semibold text-lg">
          {phase === 'compression' ? '胸外按压（30次）' : '人工呼吸（2次）'}
        </div>
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-1 mt-2">
          {phase === 'compression'
            ? Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full transition-all"
                  style={{ backgroundColor: i < compressionProgress ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.3)' }}
                />
              ))
            : Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full transition-all mx-1"
                  style={{ backgroundColor: i < breathProgress ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.3)' }}
                />
              ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={handleCompression}
          disabled={!isRunning || phase !== 'compression'}
          className={`py-5 rounded-xl font-semibold text-base flex flex-col items-center gap-1.5 transition-all ${
            isRunning && phase === 'compression'
              ? 'text-white shadow-md active:scale-95 hover:opacity-90'
              : 'cursor-not-allowed'
          }`}
          style={
            isRunning && phase === 'compression'
              ? { backgroundColor: '#d9634a' }
              : { backgroundColor: '#f0f5f9', color: '#c0c8d0' }
          }
        >
          <Heart className="w-6 h-6" />
          按压
        </button>
        <button
          onClick={handleBreath}
          disabled={!isRunning || phase !== 'breath'}
          className={`py-5 rounded-xl font-semibold text-base flex flex-col items-center gap-1.5 transition-all ${
            isRunning && phase === 'breath'
              ? 'text-white shadow-md active:scale-95 hover:opacity-90'
              : 'cursor-not-allowed'
          }`}
          style={
            isRunning && phase === 'breath'
              ? { backgroundColor: '#5a9b7d' }
              : { backgroundColor: '#f0f5f9', color: '#c0c8d0' }
          }
        >
          <Wind className="w-6 h-6" />
          呼吸
        </button>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3">
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="flex-1 flex items-center justify-center gap-2 text-white py-3.5 rounded-xl font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all"
            style={{ backgroundColor: '#2c5f7f' }}
          >
            <Play className="w-5 h-5" />
            开始 CPR
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium shadow-sm hover:opacity-90 active:scale-95 transition-all"
            style={{ backgroundColor: '#e67e4d', color: '#fff' }}
          >
            <Pause className="w-5 h-5" />
            暂停
          </button>
        )}
        <button
          onClick={handleReset}
          className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium transition-all hover:shadow-sm active:scale-95"
          style={{ backgroundColor: '#e8eef3', color: '#4a5568' }}
        >
          <RotateCcw className="w-4 h-4" />
          重置
        </button>
      </div>

      {/* Instructions */}
      <div className="mt-4 p-4 rounded-xl border" style={{ backgroundColor: '#f0f5f9', borderColor: 'rgba(44,95,127,0.1)' }}>
        <p className="text-xs font-medium mb-2" style={{ color: '#2c5f7f' }}>使用说明</p>
        <ol className="space-y-1 text-xs text-gray-600">
          <li className="flex gap-2"><span style={{ color: '#4a7c9e' }}>①</span>点击「开始CPR」启动计时器</li>
          <li className="flex gap-2"><span style={{ color: '#4a7c9e' }}>②</span>进行30次胸外按压，每次点击「按压」</li>
          <li className="flex gap-2"><span style={{ color: '#4a7c9e' }}>③</span>完成30次后，进行2次人工呼吸</li>
          <li className="flex gap-2"><span style={{ color: '#4a7c9e' }}>④</span>重复循环，直到急救人员到达</li>
        </ol>
      </div>
    </div>
  );
}
