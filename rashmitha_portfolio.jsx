// README (top of file)
// Project: Rashmitha Reddy Kallam — Personal Portfolio
// File: App.jsx (single-file React component ready to paste into a Create React App / Vite project)
// Notes:
// - This single-file component uses Tailwind CSS utility classes.
// - It includes linear gradients, tasteful animations (framer-motion), and sections built from your uploaded resume.
// - To deploy to GitHub Pages, follow the instructions in the "Deploy" section at the bottom of this file.
// - Resume (source file provided by user): /mnt/data/rashmitha reddy kallam_Data analyst (2).pdf

import React from 'react'
import { motion } from 'framer-motion'

export default function App(){
  const gradientBg = 'bg-gradient-to-br from-[#0ea5a4] via-[#06b6d4] to-[#60a5fa]'
  const cardGradient = 'bg-gradient-to-br from-white/70 to-white/40 backdrop-blur-md'

  return (
    <div className={`min-h-screen ${gradientBg} text-slate-900 antialiased`}> 
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white font-semibold" style={{background: 'linear-gradient(135deg,#06b6d4,#0ea5a4)'}}>
            RR
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">Rashmitha Reddy Kallam</h1>
            <p className="text-sm opacity-80">Data Analyst · Pharm.D · M.S. Health Data Analytics</p>
          </div>
        </div>
        <nav className="flex gap-3">
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#projects" className="text-sm hover:underline">Projects</a>
          <a href="#experience" className="text-sm hover:underline">Experience</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-8">
        <section id="hero" className="grid md:grid-cols-2 gap-6 items-center">
          <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.6 }} className="p-6 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold mb-2">I turn healthcare & operational data into decisions.</h2>
            <p className="text-base opacity-90 mb-4">Analytical Data Analyst with clinical training (Pharm.D) and an M.S. in Health Data Analytics. I build dashboards, ETL pipelines, and ML models to reduce costs, catch anomalies, and improve patient outcomes.</p>
            <div className="flex gap-3">
              <a className="inline-block px-4 py-2 rounded-lg font-medium shadow" href="/resume.pdf" onClick={(e)=>{/* placeholder */}} style={{background:'linear-gradient(90deg,#06b6d4,#60a5fa)', color:'white'}}>Download Resume</a>
              <a className="inline-block px-4 py-2 rounded-lg font-medium border shadow" href="#projects">See Projects</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }} className={`p-6 rounded-2xl ${cardGradient} shadow-xl`}> 
            <h3 className="text-lg font-semibold">Quick facts</h3>
            <ul className="mt-3 grid gap-2 text-sm">
              <li><strong>Location:</strong> Denton, TX</li>
              <li><strong>Email:</strong> Rashureddy20@gmail.com</li>
              <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/rashmitha-reddy" className="underline">linkedin.com/in/rashmitha-reddy</a></li>
              <li><strong>Top tools:</strong> Python, SQL, Power BI, Domo, AWS</li>
            </ul>
          </motion.div>
        </section>

        <section id="projects">
          <h3 className="text-2xl font-bold mb-4">Selected projects</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {projectCard('AI-Driven Shipping Analytics', 'Jan 2025 – Apr 2025', 'Predicted shipping time fluctuations with CatBoost + automated retraining. Reduced transit error by 18%.')}
            {projectCard('Clinical ML for AE Monitoring', 'Aug 2024 – Nov 2024', 'Anomaly detection in clinical datasets; data quality dashboards improved reporting accuracy by 25%.')}
            {projectCard('Border Crossing Traffic Trends', 'Aug 2023 – Dec 2023', 'Standardized messy datasets using OpenRefine & BigQuery; built operational dashboards.')}
            {projectCard('Maximizing Rental ROI — Denton', 'Jan 2024 – May 2024', 'Applied CRISP-DM, ANOVA, and regression to boost forecasting accuracy by 20%.')}
          </div>
        </section>

        <section id="experience">
          <h3 className="text-2xl font-bold mb-4">Experience</h3>
          <div className="grid gap-3">
            {expCard('Data Visualization Virtual Internship', 'Feb 2025 – Mar 2025', ['Built KPI dashboards in Domo & Power BI', 'Optimized Redshift SQL for parcel datasets', 'Automated processes, improving turnaround by 30%'])}
            {expCard('Clinical Research Intern — Malla Reddy Narayana', 'Jan 2023 – May 2024', ['Built predictive classification models in Python', 'Integrated multi-source datasets into Redshift', 'Reduced manual validation workload via automation'])}
          </div>
        </section>

        <section id="skills" className="p-6 rounded-2xl ${cardGradient}">
          <h3 className="text-2xl font-bold mb-3">Skills & Tools</h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <h4 className="font-semibold">Data & Visualization</h4>
              <p className="opacity-90">SQL · Python (Pandas, NumPy, Scikit-learn) · Power BI · Tableau · Domo · Excel</p>
            </div>
            <div>
              <h4 className="font-semibold">Cloud & Engineering</h4>
              <p className="opacity-90">AWS Redshift · BigQuery · ETL · Data Modeling · Git</p>
            </div>
            <div>
              <h4 className="font-semibold">ML & AI</h4>
              <p className="opacity-90">Predictive Modeling · CatBoost · Anomaly Detection · OpenAI API integration</p>
            </div>
            <div>
              <h4 className="font-semibold">Business</h4>
              <p className="opacity-90">KPI Dashboarding · Reporting Automation · Stakeholder Communication</p>
            </div>
          </div>
        </section>

        <section id="contact" className="p-6 rounded-2xl ${cardGradient} flex flex-col gap-4">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="text-sm">Email: <a href="mailto:Rashureddy20@gmail.com" className="underline">Rashureddy20@gmail.com</a></p>
          <p className="text-sm">Resume (source file included in repo): <a href="/files/rashmitha-reddy-resume.pdf" className="underline">Download PDF</a></p>

          <div className="flex gap-3 mt-2">
            <a href="mailto:Rashureddy20@gmail.com" className="px-4 py-2 rounded-lg border">Email me</a>
            <a href="https://www.linkedin.com/in/rashmitha-reddy" className="px-4 py-2 rounded-lg border">LinkedIn</a>
          </div>
        </section>

      </main>

      <footer className="py-8 text-center text-sm opacity-80">
        © {new Date().getFullYear()} Rashmitha Reddy Kallam — Built with ♥
      </footer>
    </div>
  )
}


// Helper components
function projectCard(title, period, summary){
  return (
    <motion.div initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{once:true}} transition={{ duration:0.5 }} className="p-5 rounded-xl shadow-lg bg-white/60 backdrop-blur">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-xs opacity-80">{period}</p>
      <p className="mt-2 text-sm">{summary}</p>
    </motion.div>
  )
}

function expCard(role, period, bullets){
  return (
    <motion.div initial={{ opacity:0, x:10 }} whileInView={{ opacity:1, x:0 }} viewport={{once:true}} transition={{ duration:0.45 }} className="p-4 rounded-xl shadow-md bg-white/60 backdrop-blur">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold">{role}</h4>
          <p className="text-xs opacity-80">{period}</p>
        </div>
      </div>
      <ul className="mt-2 text-sm list-disc ml-5 opacity-90">
        {bullets.map((b,i)=> <li key={i}>{b}</li>)}
      </ul>
    </motion.div>
  )
}

/*
DEPLOY (how to add to your GitHub repo `rashmitha-portfolio` and publish as GitHub Pages)

1) Create a repo locally:

   git init
   git branch -M main
   git remote add origin https://github.com/Rashureddy20/rashmitha-portfolio.git

2) Add files to the repo. Minimal structure:
   - package.json (if using Vite/CRA)
   - src/App.jsx (this file)
   - src/main.jsx
   - index.html
   - tailwind config + postcss (if using Tailwind)
   - public/files/rashmitha-reddy-resume.pdf  <- copy your resume from: /mnt/data/rashmitha reddy kallam_Data analyst (2).pdf

3) Commit & push:
   git add .
   git commit -m "Initial portfolio"
   git push -u origin main

4) Publish with GitHub Pages (project page):
   - Go to repository Settings → Pages → Build and deployment → Deploy from a branch → choose branch `main` and folder `/ (root)` or `gh-pages` depending on build.
   - If your site is a static build, you can use GitHub Actions to build and deploy.

Expected public URL once deployed (project pages):
https://Rashureddy20.github.io/rashmitha-portfolio/

If you want, I can:
- generate the full project ZIP for you to upload to GitHub, or
- provide the exact package.json + Vite template and GitHub Actions workflow to auto-deploy on push.

*/
