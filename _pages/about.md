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
  <!-- HERO -->
  <section class="apple-hero">
    <div>
      <p class="apple-eyebrow">LLM Post-Training · General Agents · AI4Science</p>
      <h1 class="apple-hero__title">Wei Shen <span class="apple-hero__cn">沈蔚</span></h1>
      <p class="apple-hero__sub">Research Scientist at Beipo · Qijizhifeng (NeoLab · Frontier AI Lab), working on Data-Centric Post-Training, Analog IC, and General Multimodal Agents.</p>
      <p class="apple-hero__meta">ex-Skywork AI · ex-Baichuan · ex-ByteDance Seed · Fudan NLP · Beijing</p>
      <div class="apple-actions">
        <a class="apple-btn apple-btn--primary" href="/cv/">Resume / CV</a>
        <a class="apple-btn apple-btn--secondary" href="https://scholar.google.com/citations?user=-DlGT8IAAAAJ&hl=en">Google Scholar</a>
        <a class="apple-btn apple-btn--secondary" href="https://github.com/fakerbaby">GitHub</a>
        <a class="apple-btn apple-btn--secondary" href="mailto:weyshioncn@gmail.com">Email</a>
      </div>
    </div>

    <div class="apple-portrait">
      <img src="{{ '/images/IMG_3804.jpg' | relative_url }}" alt="Wei Shen">
    </div>
  </section>

  <!-- TELEMETRY STRIP -->
  <section class="apple-stats" aria-label="Highlights">
    <div class="apple-stat">
      <span class="apple-stat__val">{{ site.data.scholar_metrics.citations | default: "2,800+" }}</span>
      <span class="apple-stat__label">Citations · h-index {{ site.data.scholar_metrics.h_index | default: "20" }}</span>
    </div>
    <div class="apple-stat">
      <span class="apple-stat__val">5.5k+</span>
      <span class="apple-stat__label">GitHub ★ · 40k+/mo HF</span>
    </div>
    <div class="apple-stat">
      <span class="apple-stat__val">Best Paper</span>
      <span class="apple-stat__label">NeurIPS · 2× Spotlight</span>
    </div>
    <div class="apple-stat">
      <span class="apple-stat__val">AI4Science</span>
      <span class="apple-stat__label">Analog IC · General Agents</span>
    </div>
  </section>

  <!-- SELECTED RELEASES -->
  <section class="apple-sec">
    <div class="apple-sec-head">
      <h2>Selected Releases</h2>
      <a class="apple-sec-link" href="https://github.com/fakerbaby">GitHub ↗</a>
    </div>

    <div class="bento-2">
      <article class="bento-card">
        <div class="bento-card__top">
          <h3 class="bento-card__title"><a href="https://huggingface.co/nex-agi/Nex-N2.5-Pro">Nex-N2.5<span class="bento-ext">↗</span></a> &amp; <a href="https://huggingface.co/nex-agi/Nex-N2.6">N2.6<span class="bento-ext">↗</span></a></h3>
          <span class="bento-card__year">2026</span>
        </div>
        <div class="bento-pills">
          <span class="apple-pill apple-pill--blue">Multimodal Agent · 321B</span>
          <span class="apple-pill">OSWorld 83.0 · TB 84.1</span>
        </div>
        <p class="bento-card__desc">Beipo / Nex-AGI open-weight agent family (N2.6 on GLM-5.3-Flash); cut reasoning loops 90% with 100% tool adherence.</p>
      </article>

      <article class="bento-card">
        <div class="bento-card__top">
          <h3 class="bento-card__title"><a href="https://github.com/SkyworkAI/skyclaw">SkyClaw<span class="bento-ext">↗</span></a></h3>
          <span class="bento-card__year">May 2026</span>
        </div>
        <div class="bento-pills">
          <span class="apple-pill apple-pill--blue">1M Context · Agent-Native</span>
          <span class="apple-pill">PinchBench 87.2</span>
        </div>
        <p class="bento-card__desc">Skywork 1M-context agent model for OpenClaw &amp; Claude Code; scored 87.2 on PinchBench-v2 &amp; 74.2 on Claw-Eval.</p>
      </article>
    </div>

    <div class="bento-3">
      <article class="bento-card">
        <div class="bento-card__top">
          <h3 class="bento-card__title"><a href="https://github.com/SkyworkAI/Skywork-OR1">Skywork-OR1<span class="bento-ext">↗</span></a> &amp; <a href="https://github.com/SkyworkAI/Skywork-R1V">R1V3<span class="bento-ext">↗</span></a></h3>
          <span class="bento-card__year">2025</span>
        </div>
        <div class="bento-pills">
          <span class="apple-pill apple-pill--blue">Long-CoT SFT + RL</span>
          <span class="apple-pill">3.9k+ ★</span>
        </div>
        <p class="bento-card__desc">Contributed to OR1-32B &amp; led R1V3 (+11.7 pts MMMU, +15 pts avg gains).</p>
      </article>

      <article class="bento-card">
        <div class="bento-card__top">
          <h3 class="bento-card__title"><a href="https://huggingface.co/collections/Skywork/skywork-reward-v2-685cc86ce5d9c9e4be500c84">Skywork-Reward v2<span class="bento-ext">↗</span></a></h3>
          <span class="bento-card__year">Jul 2025</span>
        </div>
        <div class="bento-pills">
          <span class="apple-pill apple-pill--blue">26M Pref Pairs</span>
          <span class="apple-pill">RewardBench SOTA</span>
        </div>
        <p class="bento-card__desc">Universal RM suite (40k+/mo HF): 8B open-source SOTA; 0.6B rivaled 27B models.</p>
      </article>

      <article class="bento-card">
        <div class="bento-card__top">
          <h3 class="bento-card__title"><a href="https://github.com/OpenLMLab/MOSS-RLHF">MOSS-RLHF<span class="bento-ext">↗</span></a></h3>
          <span class="bento-card__year">2023</span>
        </div>
        <div class="bento-pills">
          <span class="apple-pill apple-pill--blue">RLHF Infra</span>
          <span class="apple-pill">1.4k+ ★</span>
        </div>
        <p class="bento-card__desc">Early China open-source RLHF framework with PPO kernels, inspiring OpenRLHF &amp; verl.</p>
      </article>
    </div>
  </section>

  <!-- EXPERIENCE & EDUCATION -->
  <section class="apple-sec">
    <div class="apple-sec-head">
      <h2>Experience &amp; Education</h2>
      <a class="apple-sec-link" href="/cv/">Full CV ↗</a>
    </div>

    <div class="apple-list">
      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">Beipo · Qijizhifeng Inc. (NeoLab · Frontier AI Lab) <span class="apple-row__role">Research Scientist</span></div>
          <p class="apple-row__sub">Analog IC SPICE sign-off RL &amp; trajectory SFT (77 → 91, 19 → 62); Nex-N2.5 / N2.6 agent post-training (OSWorld 83.0).</p>
        </div>
        <span class="apple-row__right">Sep 2026 – Present</span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">Skywork AI Inc. <span class="apple-row__role">Research Scientist</span></div>
          <p class="apple-row__sub">Post-training integration for SkyClaw (+5–10 pts across agent benches); led Skywork-R1V3 (+11.7 pts MMMU) &amp; GUI agent.</p>
        </div>
        <span class="apple-row__right">Mar 2025 – Sep 2026</span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">Baichuan Inc. <span class="apple-row__role">Research Scientist</span></div>
          <p class="apple-row__sub">Baichuan-o1 medical reasoning (+20 pts over base SFT); Baichuan-4 Hybrid RL (+5–10 pts) &amp; model merging (+2–3 pts).</p>
        </div>
        <span class="apple-row__right">May 2024 – Mar 2025</span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">ByteDance Seed / AI Lab <span class="apple-row__role">Research Intern</span></div>
          <p class="apple-row__sub">Contrastive-reward PPO (+15 pts, ICML '24; anticipating GRPO) and robust RLHF under noisy rewards.</p>
        </div>
        <span class="apple-row__right">Aug 2023 – Mar 2024</span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">Fudan University <span class="apple-row__role">M.S. in Computer Science · Fudan NLP Lab</span></div>
          <p class="apple-row__sub">Advisors: Prof. Xuanjing Huang, Prof. Xipeng Qiu, Prof. Qi Zhang · Outstanding Graduate of Shanghai &amp; Fudan (2024).</p>
        </div>
        <span class="apple-row__right">2021 – 2024</span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title">Huazhong University of Science and Technology <span class="apple-row__role">B.S. in Computer Science</span></div>
          <p class="apple-row__sub">Outstanding Graduate of HUST (2020).</p>
        </div>
        <span class="apple-row__right">2016 – 2020</span>
      </div>
    </div>
  </section>

  <!-- SELECTED PUBLICATIONS -->
  <section class="apple-sec">
    <div class="apple-sec-head">
      <h2>Selected Publications</h2>
      <a class="apple-sec-link" href="https://scholar.google.com/citations?user=-DlGT8IAAAAJ&hl=en">All on Scholar ↗</a>
    </div>

    <div class="apple-list">
      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2307.04964">Secrets of RLHF in Large Language Models Part I: PPO<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub">R. Zheng*, S. Dou*, …, <strong>Wei Shen</strong>, …, X. Huang</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill apple-pill--gold">NeurIPS '23 Wkshp · Best Paper</span></span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2310.11971">Improving Generalization of Alignment with Human Preferences through Group Invariant Learning<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub">R. Zheng*, <strong>Wei Shen*</strong>, …, X. Huang</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill apple-pill--gold">ICLR '24 · Spotlight</span></span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2403.05171">Overcoming Reward Overoptimization via Adversarial Policy Optimization with Lightweight Uncertainty Estimation<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub">X. Zhang*, …, <strong>Wei Shen</strong>, …, Y. Liu</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill apple-pill--gold">NeurIPS '24 · Spotlight</span></span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2403.07708">Improving Reinforcement Learning from Human Feedback Using Contrastive Rewards<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub"><strong>Wei Shen*</strong>, X. Zhang*, …, Y. Liu</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill">ICML '24</span></span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2310.05199">Loose Lips Sink Ships: Mitigating Length Bias in Reinforcement Learning from Human Feedback<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub"><strong>Wei Shen*</strong>, R. Zheng*, …, X. Huang</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill">EMNLP '23</span></span>
      </div>

      <div class="apple-row">
        <div class="apple-row__main">
          <div class="apple-row__title"><a href="https://arxiv.org/abs/2507.06167">Skywork-R1V3 Technical Report<span class="bento-ext">↗</span></a></div>
          <p class="apple-row__sub"><strong>Wei Shen*</strong>, J. Pei, Y. Peng, …, Y. Zhou</p>
        </div>
        <span class="apple-row__right"><span class="apple-pill">arXiv '25</span></span>
      </div>
    </div>
  </section>
</div>
