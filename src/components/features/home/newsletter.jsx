import React, { useState } from "react";

export default function Newsletter({ onSubscribe, title = "Join our newsletter", subtitle = "Get the latest updates, tutorials, and freebies — delivered to your inbox." }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (e) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      let res;
      if (onSubscribe && typeof onSubscribe === "function") {
        res = await onSubscribe({ name: name.trim(), email: email.trim() });
      } else {
        // simulate network request
        await new Promise((r) => setTimeout(r, 900));
        res = { success: true, message: "Subscribed (demo)" };
      }

      if (res && res.success) {
        setSuccess(res.message || "Thanks — you're subscribed!");
        setName("");
        setEmail("");
      } else {
        setError(res && res.message ? res.message : "Subscription failed. Please try again.");
      }
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl mx-auto my-8 px-6">
      <div className="bg-base-200 shadow-lg rounded-2xl p-6 md:p-10 grid gap-6 md:grid-cols-2 items-center">
        {/* Left: text */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
          <p className="text-sm md:text-base text-muted mt-2">{subtitle}</p>

          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-3">
              <span className="badge badge-primary badge-outline">✓</span>
              <span className="text-muted">Weekly tutorials & walkthroughs</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="badge badge-primary badge-outline">✓</span>
              <span className="text-muted">Early access to templates & freebies</span>
            </li>
          </ul>
        </div>

        {/* Right: form */}
        <form className="space-y-4" onSubmit={handleSubmit} aria-labelledby="newsletter-heading">
          <label className="sr-only" id="newsletter-heading">Subscribe to newsletter</label>

          <div className="form-control">
            <label className="input-group">
              <span className="w-24 hidden md:inline">Name</span>
              <input
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full"
                aria-label="Name"
              />
            </label>
          </div>

          <div className="form-control">
            <label className="input-group">
              <span className="w-24">Email</span>
              <input
                type="email"
                placeholder="email@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full"
                aria-required="true"
                aria-label="Email"
              />
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className={`btn btn-primary ${loading ? "loading" : ""}`}
              aria-disabled={loading}
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => { setName(""); setEmail(""); setError(""); setSuccess(""); }}
            >
              Clear
            </button>
          </div>

          {/* messages */}
          <div aria-live="polite" className="min-h-[2rem]">
            {error && (
              <div className="alert alert-error shadow-lg">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728"/></svg>
                  <span>{error}</span>
                </div>
              </div>
            )}

            {success && (
              <div className="alert alert-success shadow-lg">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                  <span>{success}</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-xs text-muted">We respect your privacy. Unsubscribe anytime.</p>
        </form>
      </div>
    </section>
  );
}
