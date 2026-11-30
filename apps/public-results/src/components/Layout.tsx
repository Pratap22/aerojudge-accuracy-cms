import type { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { CompetitionSeo } from './Seo';
import { officialDisplayNumber } from '@aero-judge/utils';
import { useRoundsStatus } from '../hooks/useCompetition';

interface LayoutProps {
  children: ReactNode;
  /**
   * `competition` sets the competition document tags.
   * `page` keeps the round-paused banner and lets the page set its own canonical.
   * `none` skips both.
   */
  seo?: 'competition' | 'page' | 'none';
}

export function Layout({ children, seo = 'competition' }: LayoutProps) {
  const { pausedRound, data: roundsStatus } = useRoundsStatus();
  const pausedRounds = roundsStatus?.rounds ?? [];
  const showPause = seo !== 'none' && pausedRound;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {seo === 'competition' ? <CompetitionSeo /> : null}
      <Navigation />
      <main className="flex-1 pt-20">
        {showPause ? (
          <div className="border-b border-amber-400/30 bg-amber-500/15 px-6 py-2.5 text-center text-amber-950 dark:text-amber-100">
            <p className="text-sm font-medium">
              {pausedRound.type === 'PRACTICE'
                ? 'Practice round'
                : `Round ${
                    officialDisplayNumber(
                      pausedRounds,
                      pausedRound.number,
                    ) ?? pausedRound.number
                  }`}{' '}
              is paused
            </p>
            {pausedRound.pauseReason ? (
              <p className="mt-1 whitespace-pre-wrap text-base text-foreground">{pausedRound.pauseReason}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </main>
      <footer className="flex justify-center border-t border-border px-4 py-8">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AeroJudge. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
