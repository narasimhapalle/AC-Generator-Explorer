import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData.js';

export default function QuizView() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelect = (questionId, optIdx) => {
    // Allow immediate feedback per question once selected; prevent changing after selection
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optIdx }));
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="page-container quiz-page">
      <div className="page-header">
        <div>
          <span className="panel-eyebrow">Class 10 Knowledge Check</span>
          <h1>AC Generator Quiz</h1>
          <p className="page-sub">
            Select one option for each question. Correct answers and simple explanations appear
            only after you choose an answer.
          </p>
        </div>

        <div className="quiz-score-box">
          <Award size={22} className="score-icon" />
          <div>
            <strong>
              {score} / {total}
            </strong>
            <small>{answeredCount} of {total} answered</small>
          </div>
          <button className="g-btn" onClick={handleRetake}>
            <RotateCcw size={14} /> Retake Quiz
          </button>
        </div>
      </div>

      <div className="quiz-list">
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isRight = picked === q.correctIndex;

          return (
            <div className={`quiz-card ${isAnswered ? (isRight ? 'correct' : 'wrong') : ''}`} key={q.id}>
              <div className="q-head">
                <span className="q-num">Q{qIdx + 1}</span>
                <h3>{q.question}</h3>
              </div>

              <div className="q-options">
                {q.options.map((opt, idx) => {
                  let cls = 'q-opt';
                  if (isAnswered) {
                    if (idx === q.correctIndex) cls += ' is-correct';
                    else if (idx === picked) cls += ' is-wrong';
                    else cls += ' is-dim';
                  }
                  return (
                    <button
                      key={idx}
                      className={cls}
                      onClick={() => handleSelect(q.id, idx)}
                      disabled={isAnswered}
                    >
                      <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                      <span className="opt-text">{opt}</span>
                      {isAnswered && idx === q.correctIndex && <CheckCircle2 size={17} />}
                      {isAnswered && idx === picked && idx !== q.correctIndex && <XCircle size={17} />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className={`q-feedback ${isRight ? 'ok' : 'bad'}`}>
                  <strong>{isRight ? 'Correct!' : 'Not quite right.'}</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {answeredCount === total && !submitted && (
        <div className="quiz-finish-bar">
          <div>
            <h3>Quiz Complete! You scored {score} out of {total} ({Math.round((score / total) * 100)}%).</h3>
            <p>
              {score >= 10
                ? 'Outstanding mastery of how an AC generator works!'
                : score >= 7
                  ? 'Great job! Review the highlighted explanations to aim for 100%.'
                  : 'Good try! Revisit the 3D Working Animation and try again.'}
            </p>
          </div>
          <button className="hero-btn primary" onClick={handleRetake}>
            <RotateCcw size={16} /> Retake Quiz
          </button>
        </div>
      )}
    </main>
  );
}
