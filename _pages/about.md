---
permalink: /
title:
excerpt: "LLM Post-Training Research Scientist focused on General Agents, Data-Centric Post-Training, and AI4Science."
layout: home
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<div class="home-profile">
  <section class="profile-hero">
    <div class="profile-hero__grid">
      <div class="profile-hero__content">
        <p class="section-kicker">General Agents · Data-Centric Post-Training · AI4Science</p>
        <h1 class="profile-hero__title">Wei Shen</h1>
        <p class="profile-hero__name-alt">沈蔚</p>
        <p class="profile-hero__subtitle">LLM Post-Training Research Scientist at Beipo · Qijizhifeng (NeoLab), working on AI4Science (Analog IC), Data-Centric Post-Training, and General Multimodal Agents.</p>
        <p class="profile-hero__affiliation">Beipo · NeoLab · ex-Skywork AI · ex-Baichuan · ex-ByteDance Seed / AI Lab · Fudan NLP · Beijing</p>
        <div class="profile-topics" aria-label="Research themes">
          <span class="profile-topic">General Agents</span>
          <span class="profile-topic">Data-Centric Post-Training</span>
          <span class="profile-topic">AI4Science</span>
        </div>
        <p class="profile-summary">
          My work centers on high-signal agentic trajectory synthesis (<code>pass@k &gt; 0</code>), verifiable RL environments such as circuit-level SPICE / EDA sign-off, and multi-capability SFT / RL integration &amp; model merging.
          Across frontier labs and Fudan NLP, I focus on post-training pipelines that turn domain verification into reliable real-world capability.
        </p>
        <div class="profile-links">
          <a class="profile-link profile-link--primary" href="/cv/">View CV</a>
          <a class="profile-link" href="https://scholar.google.com/citations?user=-DlGT8IAAAAJ&hl=en">Google Scholar</a>
          <a class="profile-link" href="https://github.com/fakerbaby">GitHub</a>
          <a class="profile-link" href="mailto:weyshioncn@gmail.com">Email</a>
        </div>
      </div>

      <aside class="profile-hero__sidebar" aria-label="Profile snapshot">
        <div class="hero-sidebar-card">
          <div class="hero-portrait">
            <img src="{{ '/images/IMG_3804.jpg' | relative_url }}" alt="Wei Shen portrait">
          </div>
          <p class="hero-sidebar__role">Beipo · NeoLab</p>
          <p class="hero-sidebar__meta">Beijing · Agents · AI4Science</p>
        </div>
      </aside>
    </div>

    <div class="hero-signal">
      <div class="hero-signal__item">
        <span class="hero-signal__label">Recognition</span>
        <strong>NeurIPS '23 Best Paper, ICLR '24 &amp; NeurIPS '24 Spotlights, ICML '24, and 2,800+ citations</strong>
      </div>
      <div class="hero-signal__item">
        <span class="hero-signal__label">Shipped Models</span>
        <strong>Nex-N2.5 &amp; N2.6, SkyClaw, Skywork-R1V3, Skywork-OR1, Skywork-Reward v2, Baichuan-o1/4, and MOSS-RLHF</strong>
      </div>
    </div>
  </section>

  <section class="profile-stats">
    <article class="stat-card">
      <span class="stat-card__value">{{ site.data.scholar_metrics.citations | default: "2800+" }}</span>
      <span class="stat-card__label">Google Scholar citations</span>
    </article>
    <article class="stat-card">
      <span class="stat-card__value">{{ site.data.scholar_metrics.h_index | default: "20" }}</span>
      <span class="stat-card__label">h-index</span>
    </article>
    <article class="stat-card">
      <span class="stat-card__value">5.5k+</span>
      <span class="stat-card__label">GitHub stars across open-source releases</span>
    </article>
    <article class="stat-card">
      <span class="stat-card__value">3</span>
      <span class="stat-card__label">top-venue distinctions: NeurIPS Best Paper &amp; 2× Spotlight</span>
    </article>
  </section>

  <section class="profile-section profile-section--split">
    <div class="panel-card narrative-card">
      <p class="section-kicker">Research Profile</p>
      <p>
        I work on post-training for frontier foundation models, at the intersection of <strong>Data-Centric Post-Training</strong>, <strong>General Multimodal Agents</strong>, and <strong>AI4Science</strong>.
        In long-horizon tasks, curated high-signal trajectory data anchored on solvable frontiers (<code>pass@k &gt; 0</code>) and faithful sign-off verifiers consistently outperform naive RL scaling alone.
      </p>
      <p>
        My engineering and research span verifiable RL environments (including Analog IC SPICE / EDA sign-off and sandboxed agent harnesses), multi-stage SFT / RL, multi-model merging, and reward modeling — turning research insights into dependable shipped models.
      </p>
    </div>

    <div class="panel-card">
      <p class="section-kicker">Research Interests</p>
      <ul class="interest-list">
        <li>Data-centric post-training &amp; high-signal agentic trajectory synthesis</li>
        <li>AI4Science: Analog IC netlist generation with SPICE / EDA sign-off verifiers</li>
        <li>General multimodal agents, CUA, and long-horizon tool use</li>
        <li>Multi-capability SFT/RL integration &amp; model merging</li>
        <li>RLHF / RLVF, reward modeling, and anti-reward-hacking (GRPO / PPO)</li>
      </ul>
    </div>
  </section>

  <section class="profile-section">
    <p class="section-kicker">Career Path</p>
    <div class="background-grid">
      <article class="background-card">
        <p class="background-card__meta">Beipo · Qijizhifeng (NeoLab) · Sep 2026–Present</p>
        <h2>Research Scientist</h2>
        <p>Built Analog IC netlist-generation RL environments &amp; circuit-level SPICE sign-off verifiers; led Analog Design Bench &amp; verified trajectory SFT (DeepSeek-Flash-V4.1 77 → 91, GLM-5.3-Flash 19 → 62); post-trained &amp; merged multimodal agents (Nex-N2.5 / N2.6, OSWorld 83.0, TB 2.1 84.1).</p>
      </article>
      <article class="background-card">
        <p class="background-card__meta">Skywork AI · Mar 2025–Sep 2026</p>
        <h2>Research Scientist</h2>
        <p>Led Agentic CoT synthesis, multi-capability SFT/RL integration, and anti-reward-hacking for SkyClaw (+5–10 pts on PinchBench, Claw-Eval, SWE-Bench Pro, Terminal-Bench 2.0); led 8+ team to open-source Skywork-R1V3 (+11.7 pts MMMU); shipped production browser &amp; multimodal GUI agent.</p>
      </article>
      <article class="background-card">
        <p class="background-card__meta">Baichuan Inc. · May 2024–Mar 2025</p>
        <h2>Research Scientist</h2>
        <p>Worked in the RL team led by <a href="https://scholar.google.com/citations?user=lvztRUkAAAAJ&hl=en">Dong Yan</a>: core contributor to Baichuan-o1 medical reasoning (+20 pts over base SFT, matching OpenAI o1 / DeepSeek-R1); delivered +5–10 pts on Baichuan-4 via Hybrid RL (RLHF + RLVF) plus +2–3 pts via multi-model merging.</p>
      </article>
      <article class="background-card">
        <p class="background-card__meta">ByteDance Seed / AI Lab · Aug 2023–Mar 2024</p>
        <h2>Research Intern</h2>
        <p>Worked with <a href="http://www.yliuu.com/">Yang Liu</a> and <a href="https://hangli-hl.github.io/">Hang Li</a> on Responsible AI: proposed contrastive-reward PPO (+15 pts, ICML '24; anticipating GRPO) and stabilized RLHF under noisy rewards.</p>
      </article>
    </div>
  </section>

  <section class="profile-section profile-section--split">
    <div class="panel-card">
      <p class="section-kicker">Selected Impact</p>
      <ul class="news-list">
        <li>Contributed to flagship open-weight agent releases including <strong>Nex-N2.5 &amp; N2.6</strong> and led post-training integration for <strong>SkyClaw</strong>.</li>
        <li>Led <strong>Skywork-R1V3</strong> and core-contributed to <strong>Skywork-OR1</strong>, <strong>Skywork-Reward v2</strong> (40k+/mo HF downloads), and <strong>MOSS-RLHF</strong> (5.5k+ total GitHub ★).</li>
        <li>Built Analog IC SPICE sign-off verifiers &amp; trajectory SFT pipelines delivering +14 pts on DeepSeek-Flash-V4.1 and +43 pts on GLM-5.3-Flash.</li>
        <li>Authored NeurIPS Best Paper, two Spotlight papers (ICLR '24 &amp; NeurIPS '24), and ICML '24 work on RLHF alignment.</li>
      </ul>
    </div>

    <div class="panel-card">
      <p class="section-kicker">Current Focus</p>
      <div class="compact-list">
        <div class="compact-list__item">
          <h2>AI4Science &amp; Analog IC</h2>
          <p>Building verifiable circuit-level SPICE / EDA sign-off RL environments and high-signal trajectory synthesis.</p>
        </div>
        <div class="compact-list__item">
          <h2>General Agents &amp; Data-Centric Post-Training</h2>
          <p>Scaling long-horizon CUA, coding, and tool-use agents with reduced reasoning loops and strict tool adherence.</p>
        </div>
        <div class="compact-list__item">
          <h2>Model Merging &amp; Reliable Alignment</h2>
          <p>Combining multi-capability SFT/RL, model merging, and anti-reward-hacking verifiers to raise post-training ceilings.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="profile-section">
    <p class="section-kicker">Selected Projects</p>
    <div class="project-grid">
      <article class="project-card">
        <p class="project-card__meta">Multimodal Agent · 321B · 2026</p>
        <h2><a href="https://huggingface.co/nex-agi/Nex-N2.5-Pro">Nex-N2.5</a> &amp; <a href="https://huggingface.co/nex-agi/Nex-N2.6">N2.6</a></h2>
        <p>Beipo / Nex-AGI open-weight agent family (N2.6 on GLM-5.3-Flash): OSWorld 83.0, Terminal-Bench 2.1 84.1, 90% loop reduction, and 100% tool adherence.</p>
      </article>
      <article class="project-card">
        <p class="project-card__meta">1M Context · Agent-Native · May 2026</p>
        <h2><a href="https://github.com/SkyworkAI/skyclaw">SkyClaw</a></h2>
        <p>Skywork 1M-context agent model built for OpenClaw &amp; Claude Code harnesses; scored 87.2 on PinchBench-v2 and 74.2 on Claw-Eval.</p>
      </article>
      <article class="project-card">
        <p class="project-card__meta">Multimodal Reasoner · 3.2k+ ★ · Jul 2025</p>
        <h2><a href="https://github.com/SkyworkAI/Skywork-R1V">Skywork-R1V3</a></h2>
        <p>Led 8+ team to open-source flagship multimodal reasoner, gaining +11.7 pts on MMMU via Long-CoT SFT + multi-stage RL (release-time open-source SOTA).</p>
      </article>
      <article class="project-card">
        <p class="project-card__meta">Math &amp; Code RL · 730+ ★ · 2025</p>
        <h2><a href="https://github.com/SkyworkAI/Skywork-OR1">Skywork-OR1</a></h2>
        <p>Core contributor to open-source math and code reasoning models trained with scalable Long-CoT SFT + RL pipelines (+15 pts average gains).</p>
      </article>
      <article class="project-card">
        <p class="project-card__meta">26M Pref Pairs · 40k+/mo HF · Jul 2025</p>
        <h2><a href="https://huggingface.co/collections/Skywork/skywork-reward-v2-685cc86ce5d9c9e4be500c84">Skywork-Reward v2</a></h2>
        <p>Universal reward model suite on 26M preference pairs: 8B set open-source RewardBench SOTA at release and 0.6B rivaled prior 27B models.</p>
      </article>
      <article class="project-card">
        <p class="project-card__meta">RLHF Infra · 1.4k+ ★ · 2023</p>
        <h2><a href="https://github.com/OpenLMLab/MOSS-RLHF">MOSS-RLHF</a></h2>
        <p>One of China's earliest production open-source RLHF frameworks with optimized PPO kernels, inspiring OpenRLHF and verl.</p>
      </article>
    </div>
  </section>

  <section class="profile-section">
    <p class="section-kicker">Selected Publications</p>
    <div class="publication-stack">
      <article class="publication-card">
        <p class="publication-card__meta">NeurIPS '23 Wkshp · Best Paper</p>
        <h2><a href="https://arxiv.org/abs/2307.04964">Secrets of RLHF in Large Language Models Part I: PPO</a></h2>
        <p>R. Zheng*, S. Dou*, …, <strong>Wei Shen</strong>, …, X. Huang</p>
      </article>
      <article class="publication-card">
        <p class="publication-card__meta">ICLR '24 · Spotlight</p>
        <h2><a href="https://arxiv.org/abs/2310.11971">Improving Generalization of Alignment with Human Preferences through Group Invariant Learning</a></h2>
        <p>R. Zheng*, <strong>Wei Shen*</strong>, …, X. Huang</p>
      </article>
      <article class="publication-card">
        <p class="publication-card__meta">NeurIPS '24 · Spotlight</p>
        <h2><a href="https://arxiv.org/abs/2403.05171">Overcoming Reward Overoptimization via Adversarial Policy Optimization with Lightweight Uncertainty Estimation</a></h2>
        <p>X. Zhang*, …, <strong>Wei Shen</strong>, …, Y. Liu</p>
      </article>
      <article class="publication-card">
        <p class="publication-card__meta">ICML '24</p>
        <h2><a href="https://arxiv.org/abs/2403.07708">Improving Reinforcement Learning from Human Feedback Using Contrastive Rewards</a></h2>
        <p><strong>Wei Shen*</strong>, X. Zhang*, …, Y. Liu</p>
      </article>
      <article class="publication-card">
        <p class="publication-card__meta">EMNLP '23</p>
        <h2><a href="https://arxiv.org/abs/2310.05199">Loose Lips Sink Ships: Mitigating Length Bias in Reinforcement Learning from Human Feedback</a></h2>
        <p><strong>Wei Shen*</strong>, R. Zheng*, …, X. Huang</p>
      </article>
      <article class="publication-card">
        <p class="publication-card__meta">arXiv '25</p>
        <h2><a href="https://arxiv.org/abs/2507.06167">Skywork-R1V3 Technical Report</a></h2>
        <p><strong>Wei Shen*</strong>, J. Pei, Y. Peng, …, Y. Zhou</p>
      </article>
    </div>
  </section>

  <section class="profile-section">
    <div class="panel-card">
      <p class="section-kicker">Education and Highlights</p>
      <div class="compact-list">
        <div class="compact-list__item">
          <h2>Fudan University</h2>
          <p>M.S. in Computer Science, September 2021 – January 2024 · Outstanding Graduate of Shanghai &amp; Fudan University (2024)</p>
          <p>Fudan NLP Lab. Advisors: <a href="https://xuanjing-huang.github.io/">Prof. Xuanjing Huang</a>, <a href="https://xpqiu.github.io/en.html">Prof. Xipeng Qiu</a>, and Prof. Qi Zhang.</p>
        </div>
        <div class="compact-list__item">
          <h2>Huazhong University of Science and Technology</h2>
          <p>B.S. in Computer Science, September 2016 – May 2020 · Outstanding Graduate of HUST (2020)</p>
        </div>
        <div class="compact-list__item">
          <h2>Recognition</h2>
          <p>NeurIPS '23 Workshop Best Paper, ICLR '24 Spotlight, NeurIPS '24 Spotlight, ICML '24, and 5.5k+ GitHub stars across open-source releases.</p>
        </div>
      </div>
    </div>
  </section>
</div>
