export default function FeedbackList({ feedbacks }) {
    if (feedbacks.length === 0) {
        return (
            <div className="w-full max-w-md h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900/20 backdrop-blur-sm rounded-3xl border border-slate-800/50 border-dashed min-h-[300px]">
                <div className="w-16 h-16 mb-4 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-500 shadow-inner">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                <p className="text-slate-400 font-medium">No feedback yet.</p>
                <p className="text-slate-500 text-sm mt-1">Be the first to share your thoughts!</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md space-y-4 pr-2 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            {feedbacks.map((fb, index) => (
                <div
                    key={fb.id || index}
                    className="group relative bg-slate-900/40 backdrop-blur-md p-5 rounded-2xl border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1"
                    style={{ animation: `fadeIn 0.5s ease-out ${index * 0.1}s both` }}
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
                    </div>

                    <div className="flex items-start justify-between relative z-10 mb-3">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md">
                                {fb.name ? fb.name.charAt(0).toUpperCase() : "A"}
                            </div>
                            <div>
                                <h3 className="font-semibold text-white text-base">{fb.name}</h3>
                                <div className="flex items-center gap-0.5 mt-0.5">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg
                                            key={star}
                                            className={`w-3.5 h-3.5 ${star <= fb.rating ? "text-amber-400" : "text-slate-600"}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed relative z-10 pl-13">
                        {fb.message}
                    </p>
                </div>
            ))}
        </div>
    );
}