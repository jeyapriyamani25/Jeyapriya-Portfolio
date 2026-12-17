import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { codingProfiles, personalInfo } from '../../data/portfolio';

export function Footer({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <footer className="border-t border-violet-500/15 py-12 px-6 text-center bg-[#070714]/95 relative z-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex gap-4 justify-center mb-6">
          {codingProfiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.94 }}
                aria-label={profile.name}
                title={profile.name}
                className="w-11 h-11 rounded-xl bg-[#0e0e24]/80 border border-violet-500/25 flex items-center justify-center hover:border-sky-400/60 transition-colors"
              >
                <Icon size={20} color={profile.color} />
              </motion.a>
            );
          })}
          <motion.button
            whileHover={{ scale: 1.12, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={onOpenResume}
            aria-label="View ATS Resume"
            title="View ATS Resume"
            className="w-11 h-11 rounded-xl bg-[#0e0e24]/80 border border-sky-400/35 flex items-center justify-center text-sky-400 cursor-pointer hover:border-sky-300 transition-colors"
          >
            <FileText size={20} />
          </motion.button>
        </div>

        <p className="text-slate-300 text-sm mb-1.5">
          Designed &amp; built by{' '}
          <strong className="text-violet-300">{personalInfo.name}</strong> • {personalInfo.title}
        </p>
        <p className="text-slate-500 text-xs">
          {personalInfo.location} | {personalInfo.email} | {personalInfo.phone}
        </p>
      </div>
    </footer>
  );
}
