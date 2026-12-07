import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { NicknameEntry } from '../components/challenge/NicknameEntry';
import { ResultsView } from '../components/challenge/ResultsView';
import { ScenarioRunner } from '../components/challenge/ScenarioRunner';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useSettings } from '../context/SettingsContext';
import { getScenario, pickScenarios } from '../data/scenarios';
import { buildVisitorResult } from '../services/scoring';
import { addActivity, addResult, clearActiveChallenge, getActiveChallenge, saveActiveChallenge } from '../services/storage';
import type { ActiveChallenge, ScenarioAnswer, VisitorResult } from '../types';

export default function ChallengePage() {
  const { settings } = useSettings();
  const location = useLocation();
  const [challenge, setChallenge] = useState<ActiveChallenge | null>(() => getActiveChallenge());
  const [result, setResult] = useState<VisitorResult | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // "New Visitor" from the top bar navigates here with fresh state.
  useEffect(() => {
    if ((location.state as { fresh?: number } | null)?.fresh) {
      setChallenge(getActiveChallenge());
      setResult(null);
    }
  }, [location.state]);

  const start = (nickname: string) => {
    const c: ActiveChallenge = { nickname, scenarioIds: pickScenarios(settings.scenariosPerVisitor), index: 0, answers: [], startedAt: Date.now() };
    saveActiveChallenge(c);
    setChallenge(c);
    setResult(null);
  };

  const onAnswer = useCallback((a: ScenarioAnswer) => {
    setChallenge((prev) => {
      if (!prev) return prev;
      const next = { ...prev, answers: [...prev.answers.slice(0, prev.index), a] };
      saveActiveChallenge(next);
      return next;
    });
  }, []);

  const onNext = () => {
    if (!challenge) return;
    if (challenge.index + 1 >= challenge.scenarioIds.length) {
      const r = buildVisitorResult(challenge);
      addResult(r);
      addActivity({ type: 'challenge', text: `${r.nickname} completed the challenge — ${r.score} pts, ${r.accuracy}% accuracy` });
      clearActiveChallenge();
      setChallenge(null);
      setResult(r);
      window.scrollTo({ top: 0 });
      return;
    }
    const next = { ...challenge, index: challenge.index + 1 };
    saveActiveChallenge(next);
    setChallenge(next);
  };

  const newVisitor = () => {
    clearActiveChallenge();
    setChallenge(null);
    setResult(null);
  };

  if (result) return <ResultsView result={result} onNewVisitor={newVisitor} />;

  if (!challenge) return <NicknameEntry count={Math.min(settings.scenariosPerVisitor, 16)} onStart={start} />;

  // If a refresh happened after answering the last question but before "Next", finish cleanly.
  const scenario = getScenario(challenge.scenarioIds[challenge.index]);
  if (!scenario) {
    newVisitor();
    return null;
  }

  return (
    <>
      <ScenarioRunner
        key={`${challenge.startedAt}-${challenge.index}`}
        challenge={challenge}
        scenario={scenario}
        onAnswer={onAnswer}
        onNext={onNext}
        onReset={() => setConfirmReset(true)}
      />
      <ConfirmDialog
        open={confirmReset}
        title="Reset current session?"
        message="This visitor's progress will be discarded and the challenge will restart from the nickname screen."
        confirmLabel="Reset session"
        danger
        onConfirm={() => {
          setConfirmReset(false);
          newVisitor();
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </>
  );
}
