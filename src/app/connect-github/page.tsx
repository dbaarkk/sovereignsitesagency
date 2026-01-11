"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Github, Copy, Check, Terminal, ExternalLink, GitBranch, Upload, RefreshCw } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    num: 1,
    title: "Create a New Repository",
    description: "Go to GitHub and create a new empty repository (don't initialize with README).",
    code: null,
    link: "https://github.com/new",
  },
  {
    num: 2,
    title: "Initialize Git Locally",
    description: "Open your terminal in the project directory and run:",
    code: "git init",
  },
  {
    num: 3,
    title: "Add All Files",
    description: "Stage all your project files for commit:",
    code: "git add .",
  },
  {
    num: 4,
    title: "Create Initial Commit",
    description: "Commit your files with a message:",
    code: 'git commit -m "Initial commit"',
  },
  {
    num: 5,
    title: "Add Remote Origin",
    description: "Connect your local repo to GitHub (replace with your repo URL):",
    code: "git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git",
    editable: true,
  },
  {
    num: 6,
    title: "Push to GitHub",
    description: "Push your code to the main branch:",
    code: "git push -u origin main",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-[#c9ff00]" />
      ) : (
        <Copy className="w-4 h-4 text-white/50" />
      )}
    </button>
  );
}

export default function ConnectGitHubPage() {
  const [repoUrl, setRepoUrl] = useState("https://github.com/YOUR_USERNAME/YOUR_REPO.git");
  const [activeStep, setActiveStep] = useState(1);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#c9ff00]/5 via-transparent to-transparent" />
      
      <div className="relative z-10 px-6 py-8 md:px-12">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Github className="w-7 h-7 text-[#c9ff00]" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold">Connect to GitHub</h1>
                <p className="text-white/50">Push your code and deploy with Vercel</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 p-6 rounded-2xl border border-[#c9ff00]/20 bg-[#c9ff00]/5"
          >
            <h2 className="text-lg font-semibold text-[#c9ff00] mb-2 flex items-center gap-2">
              <GitBranch className="w-5 h-5" />
              Your Repository URL
            </h2>
            <p className="text-white/60 text-sm mb-4">
              Enter your GitHub repository URL to customize the commands below:
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repo.git"
                className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c9ff00] transition-colors font-mono text-sm"
              />
            </div>
          </motion.div>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
                onClick={() => setActiveStep(step.num)}
                className={`group p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  activeStep === step.num
                    ? "border-[#c9ff00]/50 bg-[#c9ff00]/5"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-colors ${
                      activeStep === step.num
                        ? "bg-[#c9ff00] text-black"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    {step.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      {step.title}
                      {step.link && (
                        <a
                          href={step.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#c9ff00] hover:underline inline-flex items-center gap-1 text-sm font-normal"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Open GitHub <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </h3>
                    <p className="text-white/60 text-sm mb-4">{step.description}</p>
                    {step.code && (
                      <div className="flex items-center gap-2 bg-black/50 rounded-xl border border-white/10 overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-3 border-r border-white/10">
                          <Terminal className="w-4 h-4 text-[#c9ff00]" />
                        </div>
                        <code className="flex-1 px-4 py-3 font-mono text-sm text-white/90 overflow-x-auto">
                          {step.editable
                            ? `git remote add origin ${repoUrl}`
                            : step.code}
                        </code>
                        <CopyButton
                          text={
                            step.editable
                              ? `git remote add origin ${repoUrl}`
                              : step.code
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Upload className="w-6 h-6 text-[#c9ff00]" />
              Quick Commands
            </h2>
            <p className="text-white/60 mb-6">
              Copy and paste these commands in your terminal to push everything at once:
            </p>
            <div className="bg-black/50 rounded-xl border border-white/10 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/40 font-mono">Terminal</span>
                <CopyButton
                  text={`git init && git add . && git commit -m "Initial commit" && git remote add origin ${repoUrl} && git push -u origin main`}
                />
              </div>
              <pre className="font-mono text-sm text-[#c9ff00]/90 whitespace-pre-wrap break-all">
{`git init && git add . && git commit -m "Initial commit" && git remote add origin ${repoUrl} && git push -u origin main`}
              </pre>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 p-8 rounded-2xl border border-[#c9ff00]/20 bg-gradient-to-br from-[#c9ff00]/10 to-transparent"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <RefreshCw className="w-6 h-6 text-[#c9ff00]" />
              Deploy to Vercel
            </h2>
            <p className="text-white/60 mb-6">
              Once your code is on GitHub, deploy it to Vercel with one click:
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://vercel.com/new"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-semibold hover:bg-white/90 transition-colors"
              >
                <svg viewBox="0 0 76 65" className="w-5 h-5" fill="currentColor">
                  <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
                </svg>
                Deploy on Vercel
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://vercel.com/docs/concepts/deployments/git"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/5 transition-colors"
              >
                Read Documentation
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 text-center text-white/40 text-sm"
          >
            <p>Need help? Contact us at{" "}
              <a href="mailto:sovereign.webdevs@gmail.com" className="text-[#c9ff00] hover:underline">
                sovereign.webdevs@gmail.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
