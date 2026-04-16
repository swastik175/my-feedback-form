import { useState } from "react";
import { submitFeedback } from "../actions/feedback";

export default function FeedbackForm({ onAdd }) {
    const [form, setForm] = useState({
        name: "",
        message: "",
        rating: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.message || !form.rating) {
            setError("Please fill in all fields.");
            setSuccess(false);
            return;
        }

        setLoading(true);
        setError("");
        setSuccess(false);

        const res = await submitFeedback(form);

        if (res.success) {
            setSuccess(true);
            setForm({ name: "", message: "", rating: "" });
            onAdd(res.feedback);
            setTimeout(() => setSuccess(false), 3000);
        } else {
            setError(res.error);
        }

        setLoading(false);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-md relative p-8 rounded-3xl bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]"
        >
            {/* Ambient glows */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-fuchsia-500 opacity-20 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-purple-500 opacity-20 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="relative z-10 space-y-6">
                <div>
                    <h2 className="text-2xl font-semibold text-white tracking-tight mb-1">
                        Drop a Feedback
                    </h2>
                    <p className="text-slate-400 text-sm font-medium">How was your experience?</p>
                </div>

                <div className="space-y-4">
                    {/* Name Input */}
                    <div className="relative group">
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="w-full bg-slate-800/50 text-white placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-700/50 outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-all duration-300"
                        />
                    </div>

                    {/* Message Input */}
                    <div className="relative group">
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Tell us what you think..."
                            rows="4"
                            className="w-full bg-slate-800/50 text-white placeholder-slate-400 px-4 py-3 rounded-xl border border-slate-700/50 outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-all duration-300 resize-none shadow-inner"
                        />
                    </div>

                    {/* Rating Input */}
                    <div className="pt-2">
                        <p className="text-sm font-medium text-slate-300 mb-3">Rate your experience</p>
                        <div className="flex gap-2 sm:gap-4 items-center justify-between bg-slate-800/30 p-2 rounded-xl border border-slate-700/30">
                            {[1, 2, 3, 4, 5].map((r) => {
                                const isSelected = Number(form.rating) === r;
                                return (
                                    <label
                                        key={r}
                                        className={`cursor-pointer flex flex-col items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-full transition-all duration-300 ${
                                            isSelected 
                                            ? 'bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 scale-110' 
                                            : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="rating"
                                            value={r}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <span className="font-semibold">{r}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 py-3.5 text-white font-semibold shadow-lg shadow-purple-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 mt-2"
                >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center gap-2">
                        {loading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Sending...
                            </>
                        ) : (
                            "Submit Feedback"
                        )}
                    </span>
                </button>

                {/* Feedback Messages */}
                <div className="min-h-[24px]">
                    {success && (
                        <p className="text-emerald-400 text-sm font-medium text-center animate-pulse">
                            🎉 Thank you for your feedback!
                        </p>
                    )}
                    {error && (
                        <p className="text-rose-400 text-sm font-medium text-center">
                            {error}
                        </p>
                    )}
                </div>
            </div>
        </form>
    );
}