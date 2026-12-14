---
layout: home
title: "CV"
permalink: /cv/
author_profile: false
redirect_from:
  - /resume
---

{% include base_path %}

<div class="cv-shell">
  <div class="cv-header">
    <div>
      <h1 class="cv-header__title" data-en="Curriculum Vitae" data-zh="个人简历">Curriculum Vitae</h1>
      <p class="cv-header__sub" data-en="Wei Shen · December 2026" data-zh="沈蔚 · 2026 年 12 月">Wei Shen · December 2026</p>
    </div>

    <div class="cv-toolbar">
      <div class="cv-segmented" role="tablist" aria-label="Resume language">
        <button id="cv-tab-en" class="cv-seg-btn is-active" type="button">English</button>
        <button id="cv-tab-zh" class="cv-seg-btn" type="button">中文</button>
      </div>
      <a id="cv-download-primary" class="apple-btn apple-btn--primary" href="{{ base_path }}/cv.pdf" download data-en="Download PDF" data-zh="下载 PDF">Download PDF</a>
      <a id="cv-open-tab" class="apple-btn apple-btn--secondary" href="{{ base_path }}/cv.pdf" target="_blank" rel="noopener" data-en="Open Tab ↗" data-zh="新窗口打开 ↗">Open Tab ↗</a>
    </div>
  </div>

  <div class="cv-frame-wrap">
    <iframe id="cv-frame" class="cv-frame" data-base="{{ base_path }}" src="{{ base_path }}/cv.pdf#view=FitH" title="Wei Shen Resume PDF"></iframe>
  </div>

  <div class="apple-actions">
    <a class="apple-btn apple-btn--secondary" href="{{ base_path }}/cv.pdf" download data-en="English PDF (Letter)" data-zh="英文简历 PDF">English PDF (Letter)</a>
    <a class="apple-btn apple-btn--secondary" href="{{ base_path }}/cv_zh.pdf" download data-en="Chinese PDF (A4)" data-zh="中文简历 PDF (A4)">Chinese PDF (A4)</a>
  </div>
</div>
