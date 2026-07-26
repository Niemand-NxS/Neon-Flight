import React from 'react';
import { DailyMission } from '../lib/missions';
import { Compass, Zap, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface MissionsListProps {
  missions: DailyMission[];
  title?: string;
  compact?: boolean;
}

export default function MissionsList({ missions, title = 'TÄGLICHE MISSIONEN', compact = false }: MissionsListProps) {
  return (
    <div className="w-full bg-black/50 border border-white/10 rounded-xl p-2.5 sm:p-3 space-y-2 select-none">
      {/* Minimal Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <div className="flex items-center space-x-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-pulse" />
          <h4 className="font-orbitron font-bold text-[10px] sm:text-xs tracking-widest text-[#00ffcc] uppercase">
            {title}
          </h4>
        </div>
        <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider">
          Täglich
        </span>
      </div>

      {/* Minimal Mission Rows */}
      <div className="flex flex-col space-y-1.5">
        {missions.map((mission) => {
          let Icon = Compass;
          let iconColor = 'text-cyan-400';
          let progressUnit = 'm';

          if (mission.type === 'near_misses') {
            Icon = Zap;
            iconColor = 'text-amber-400';
            progressUnit = '';
          } else if (mission.type === 'survival') {
            Icon = Clock;
            iconColor = 'text-pink-400';
            progressUnit = 's';
          }

          const progressPercent = Math.min(100, Math.round((mission.current / mission.target) * 100));

          return (
            <div
              key={mission.id}
              className={`flex items-center justify-between px-2 py-1.5 rounded-lg border transition-all space-x-2 ${
                mission.completed
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}
            >
              {/* Icon & Description */}
              <div className="flex items-center space-x-2 min-w-0 flex-1">
                <Icon className={`w-3 h-3 shrink-0 ${iconColor}`} />
                <span className={`font-medium tracking-wide truncate text-[10px] sm:text-[11px] ${mission.completed ? 'text-emerald-400 font-bold' : 'text-white/80'}`}>
                  {mission.description}
                </span>
              </div>

              {/* Progress Bar & Numerical stats */}
              <div className="flex items-center space-x-2 shrink-0">
                <div className="w-12 sm:w-16 h-1 bg-white/10 rounded-full overflow-hidden hidden sm:block">
                  <motion.div
                    className={`h-full rounded-full ${mission.completed ? 'bg-emerald-400' : 'bg-[#00ffcc]'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                {/* Progress Text or Completed Badge */}
                {mission.completed ? (
                  <span className="flex items-center text-emerald-400 text-[9px] font-orbitron font-bold tracking-wider">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 mr-0.5" />
                    <span>DONE</span>
                  </span>
                ) : (
                  <span className="font-mono text-[9px] text-white/50 tracking-tight">
                    {Math.floor(mission.current)}/{mission.target}{progressUnit}
                  </span>
                )}

                {/* Reward Badge */}
                <div className="flex items-center space-x-0.5 font-orbitron font-bold text-[9px] text-amber-400 bg-amber-400/10 px-1 py-0.5 rounded shrink-0">
                  <Zap className="w-2.5 h-2.5 fill-current" />
                  <span>+{mission.reward}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
