import { useState } from "react";
import FeedbackForm from "./components/FeedBackform.jsx";
import FeedbackList from "./components/FeedBackList.jsx";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-950 overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px]">
        <div className="absolute left-0 right-0 top-[-10%] -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-600 opacity-20 blur-[100px]"></div>
        <div className="absolute right-[-10%] bottom-[-10%] -z-10 h-[400px] w-[400px] rounded-full bg-indigo-600 opacity-20 blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-16 px-4">
        
        {/* Header Section */}
        <div className="text-center mb-12" style={{ animation: 'fadeIn 0.8s ease-out' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 text-sm text-fuchsia-300 font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></span>
            Customer Feedback
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 drop-shadow-lg">
            Share Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-indigo-400">Experience</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">
            Your insights help us craft better experiences. Let us know how we did and what we can improve.
          </p>
        </div>

        {/* Content Section */}
        <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-center">
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end" style={{ animation: 'fadeIn 0.8s ease-out 0.2s both' }}>
            <FeedbackForm onAdd={handleAddFeedback} />
          </div>
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start" style={{ animation: 'fadeIn 0.8s ease-out 0.4s both' }}>
            <FeedbackList feedbacks={feedbacks} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;