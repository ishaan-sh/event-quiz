'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { questions } from '@/data/questions';

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showJustification, setShowJustification] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionClick = (option: string) => {
    if (selectedOption) return; // Prevent changing answer

    setSelectedOption(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowJustification(true);

    if (correct) {
      setScore(score + 1);
      triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const random = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowJustification(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setShowJustification(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 text-gray-800">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <h2 className="text-3xl font-bold mb-4 text-indigo-600">Quiz Completed!</h2>
          <p className="text-xl mb-6">Your Score: {score} / {questions.length}</p>
          <button
            onClick={restartQuiz}
            className="w-full py-4 bg-indigo-600 text-white rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors touch-manipulation"
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 text-gray-800">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2">
          <div 
            className="bg-indigo-600 h-2 transition-all duration-300 ease-out"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-medium text-gray-500">Question {currentQuestionIndex + 1}/{questions.length}</span>
            <span className="text-sm font-medium text-indigo-600">Score: {score}</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900 leading-tight">
            {currentQuestion.question}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = "w-full p-4 text-left text-lg font-medium rounded-xl border-2 transition-all duration-200 touch-manipulation ";
              
              if (selectedOption) {
                if (option === currentQuestion.correctAnswer) {
                  buttonClass += "bg-green-100 border-green-500 text-green-800";
                } else if (option === selectedOption) {
                  buttonClass += "bg-red-100 border-red-500 text-red-800";
                } else {
                  buttonClass += "bg-gray-50 border-gray-200 text-gray-400";
                }
              } else {
                buttonClass += "bg-white border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 text-gray-700 active:scale-[0.98]";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  disabled={!!selectedOption}
                  className={buttonClass}
                >
                  <div className="flex items-center">
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 mr-4 text-sm font-bold shrink-0">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </div>
                </button>
              );
            })}
          </div>

          {showJustification && (
            <div className="mt-8 animate-fade-in">
              <div className={`p-6 rounded-xl ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'}`}>
                <h3 className={`text-lg font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-blue-800'}`}>
                  {isCorrect ? 'Correct! 🎉' : 'Did you know?'}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {currentQuestion.justification}
                </p>
              </div>
              
              <button
                onClick={handleNextQuestion}
                className="w-full mt-6 py-4 bg-indigo-600 text-white rounded-xl text-xl font-bold shadow-lg hover:bg-indigo-700 active:scale-[0.98] transition-all touch-manipulation flex items-center justify-center gap-2"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
