import React, { useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Debug: Log Supabase credentials (remove in production)
  console.log("Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  console.log(
    "Supabase Key exists:",
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  // Initialize Supabase INSIDE the component or use useEffect
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Check if credentials exist
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Missing Supabase credentials!");
  }

  const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage({ text: "Please enter a valid email address", type: "error" });
      setLoading(false);
      return;
    }

    try {
      console.log("Attempting to insert email:", email);

      const { data, error } = await supabase.from("waitlist_emails").insert([
        {
          email: email,
          user_data: {
            source: "website",
            timestamp: new Date().toISOString(),
          },
        },
      ]);

      console.log("Supabase response:", { data, error });

      if (error) {
        console.log("Error details:", error);
        if (error.code === "23505") {
          setMessage({
            text: "You're already on the waitlist! We'll notify you when we launch.",
            type: "success",
          });
        } else {
          throw error;
        }
      } else {
        setMessage({
          text: "Success! You're now on the waitlist. We'll notify you when we launch.",
          type: "success",
        });
        setEmail("");
      }
    } catch (error) {
      console.error("Full error object:", error);
      console.error("Error message:", error.message);
      console.error("Error code:", error.code);
      console.error("Error details:", error.details);

      setMessage({
        text: error.message || "Something went wrong. Please try again later.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-6 bg-secondary" id="early-access">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Ready to Join the Arena?</h2>
        <p className="text-xl mb-8 dark:text-gray-300 text-black">
          Be among the first to experience next-generation competitive gaming
        </p>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-grow px-6 py-3 rounded-lg bg-primary border border-gray-700 focus:border-accent focus:outline-none dark:text-white placeholder:text-gray-500"
              required
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !email}
              className={`text-white dark:text-black bg-black dark:bg-white px-8 py-3 rounded-lg font-bold transition-colors whitespace-nowrap ${
                loading
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-accent/90 dark:hover:bg-accent/90"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 mr-2"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </span>
              ) : (
                "Early Access"
              )}
            </button>
          </div>

          {/* Message display */}
          {message.text && (
            <div
              className={`mt-4 p-3 rounded-lg text-sm ${
                message.type === "success"
                  ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                  : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
              }`}
            >
              {message.text}
            </div>
          )}

          <p className="text-sm text-gray-400 dark:text-gray-500 mt-4">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </form>
      </div>
    </section>
  );
}
