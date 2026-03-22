import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function CuteWebsite() {
  const [typedText, setTypedText] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState("");
  const [showStory, setShowStory] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const PASSWORD = "14122003";
  const QUESTION = "The day my world was born 💖";

  const fullLetter = `You’re my world 💖\nI love your eyes… I see my whole world in them 👀❤️\nYou’re my bestest person 🥺💕\nMoi tumak bhalpao 💞\nI love you Diya Gogoi so much… I can’t even express how much I do ❤️`;

  const showMessage = () => {
    setTypedText("");
    let i = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullLetter[i]);
      i++;
      if (i >= fullLetter.length) clearInterval(interval);
    }, 30);
  };

  useEffect(() => {
    if (unlocked) {
      setShowWelcome(true);
      setTimeout(() => setShowWelcome(false), 3500);

      const audio = new Audio("/music.mp3");
      audio.loop = true;
      audio.play().catch(() => {});
    }
  }, [unlocked]);

  // CLEAN HEART COMPONENT (FIXED)
  const Hearts = ({ burst = false }) => {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {Array.from({ length: 120 }).map((_, i) => {
          const size = Math.random() * 20 + 10;
          const startX = Math.random() * 100;
          const endX = Math.random() * 100;
          const endY = Math.random() * -100;

          return (
            <motion.div
              key={i}
              initial={{
                y: burst ? "50vh" : "100vh",
                x: `${startX}vw`,
                opacity: 0,
                scale: Math.random()
              }}
              animate={{
                y: burst ? `${endY}vh` : "-10vh",
                x: `${endX}vw`,
                opacity: [0, 1, 0.8],
                scale: [0.5, 1.2, 1]
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                ease: "easeOut",
                repeat: burst ? 0 : Infinity
              }}
              style={{ fontSize: size }}
              className="absolute text-pink-400"
            >
              💖
            </motion.div>
          );
        })}
      </div>
    );
  };

  // LOCK SCREEN
  if (!unlocked) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-pink-100 to-pink-300 text-center p-6 relative overflow-hidden">
        <Hearts />

        <div className="bg-white/70 backdrop-blur-md p-6 rounded-3xl shadow-xl z-10">
          <h1 className="text-2xl font-bold text-pink-600 mb-4">Unlock My Heart 🔒💖</h1>
          <p className="mb-4 text-gray-700">{QUESTION}</p>

          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Enter answer (DDMMYYYY)"
            className="p-2 rounded-lg border mb-4 text-center"
          />

          <button
            onClick={() => answer === PASSWORD && setUnlocked(true)}
            className="bg-pink-500 text-white px-4 py-2 rounded-xl"
          >
            Open 💌
          </button>

          {answer && answer !== PASSWORD && (
            <p className="text-red-400 mt-2">Try again 🥺</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-100 to-pink-200 text-center p-6 relative overflow-hidden">
      <Hearts burst />

      {showWelcome && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-pink-100 z-20"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-red-400 to-pink-600 text-transparent bg-clip-text animate-pulse">
            Diya Gogoi 💖
          </h1>
          <p className="mt-4 text-pink-500 text-xl">Welcome My Love ✨</p>
        </motion.div>
      )}

      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-4xl font-bold text-pink-600 mb-4 z-10"
      >
        For My Love 💖
      </motion.h1>

      <p className="text-gray-700 mb-6 z-10">A little world made just for you 🌸</p>

      <div className="flex gap-4 mb-6 z-10">
        <button
          onClick={showMessage}
          className="bg-pink-500 text-white px-4 py-2 rounded-xl"
        >
          Surprise 💌
        </button>

        <button
          onClick={() => setShowStory(true)}
          className="bg-white text-pink-600 px-4 py-2 rounded-xl shadow"
        >
          Our Story 📖
        </button>
      </div>

      {typedText && (
        <div className="mb-6 text-pink-700 whitespace-pre-line max-w-md z-10">
          {typedText}
        </div>
      )}

      {showStory && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 p-5 rounded-2xl shadow max-w-md text-left space-y-3 text-pink-600 font-medium z-10"
        >
          <p>💖 1. i first saw u in 11 class in one class with puffy eyes then in school the glamour and elegance u had was beyond my imagination 💕</p>
          <p>💖 2. then i tried contacting u on insta by trying to text u and wanted to crack a conversation i was so sure in myself that ur the one ur my soulmate 💞</p>
          <p>💖 3. we talked the day came we talked till 12 it was just the dream like night i dreamed about for the day i saw u .... then we talked and talked then we came close to each other 💓</p>
          <p>💖 4. jan 6 we meet first time it was official but this boy gave u my heart i saw u first time hehe jan 6 will be the day my prayers and patience gave me the sweet treat that i deserved 💗</p>
          <p>💖 5. since that day highs and lows we stick by us together and i love u everyday more than yesterday ❤️</p>

          <p className="text-center font-semibold text-pink-700 mt-4">
            i love u so much my diya darling my baby sona mona cutie pie my jaanu 💖💖💖
          </p>

          <div className="text-center text-6xl mt-4 animate-pulse">💖</div>
        </motion.div>
      )}

      <div className="mt-8 text-sm text-gray-500 z-10">Made with ❤️</div>
    </div>
  );
}
