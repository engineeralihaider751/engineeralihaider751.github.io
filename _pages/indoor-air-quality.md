---
layout: profile
title: Indoor Air Quality
heading: Indoor Air Quality
permalink: /indoor-air-quality/
---

<p>A selection of public resources for studying indoor pollutants, measuring exposure and improving ventilation.</p>

<section id="library">
  <h2>Indoor Air Quality Library</h2>
  <div>
    <h3>Open access books</h3>
    <article>
      <strong><a href="https://www.mdpi.com/books/reprint/3182"><img loading="lazy" src="{{ site.baseurl }}/images/books/iaq.jpg" alt="">Indoor Air Quality</a></strong>
      <p>Start here for studies of how people perceive indoor air and how researchers assess conditions in buildings.</p>
      <a href="https://mdpi-res.com/bookfiles/book/3182/Indoor_Air_Quality.pdf" target="_blank" rel="noopener">Open PDF in a new tab</a> <small>(MDPI, 2020, 26 MB)</small>
      <details hidden>
        <summary>Read on this page</summary>
        <template><iframe title="Indoor Air Quality PDF" src="https://mdpi-res.com/bookfiles/book/3182/Indoor_Air_Quality.pdf#view=FitH" referrerpolicy="no-referrer"></iframe></template>
      </details>
    </article>
    <article>
      <strong><a href="https://www.mdpi.com/books/reprint/6732"><img loading="lazy" src="{{ site.baseurl }}/images/books/ventilation.jpg" alt="">Ventilation and Indoor Air Quality</a></strong>
      <p>Explore ventilation in homes through field measurements, modelling and studies of ventilation technology.</p>
      <a href="https://mdpi-res.com/bookfiles/topic/6732/Ventilation_and_Indoor_Air_Quality.pdf" target="_blank" rel="noopener">Open PDF in a new tab</a> <small>(MDPI, 2023, 71 MB)</small>
      <details hidden>
        <summary>Read on this page</summary>
        <template><iframe title="Ventilation and Indoor Air Quality PDF" src="https://mdpi-res.com/bookfiles/topic/6732/Ventilation_and_Indoor_Air_Quality.pdf#view=FitH" referrerpolicy="no-referrer"></iframe></template>
      </details>
    </article>
    <h3>Recommended books for purchase</h3>
    <article>
      <strong><a href="https://www.routledge.com/Indoor-Air-Quality-The-Latest-Sampling-and-Analytical-Methods-Third-Edition/Hess-Kosa/p/book/9781315098180"><img loading="lazy" src="{{ site.baseurl }}/images/books/sampling.jpg" alt="">Indoor Air Quality: The Latest Sampling and Analytical Methods</a></strong>
      <p>Kathleen Hess-Kosa, 3rd edition. A practical reference for choosing sampling methods and interpreting laboratory results.</p>
    </article>
    <article>
      <strong><a href="https://www.routledge.com/Indoor-Air-Quality-A-Guide-for-Facility-Managers-2nd-Edition/Bas/p/book/9780824740092"><img loading="lazy" src="{{ site.baseurl }}/images/books/facilities.jpg" alt="">Indoor Air Quality: A Guide for Facility Managers</a></strong>
      <p>Ed Bas, 2nd edition. A guide to investigating occupant complaints and managing air quality in occupied buildings.</p>
    </article>
  </div>
</section>
<script>
  document.querySelectorAll("#library details").forEach(reader => {
    reader.hidden = false;
    reader.addEventListener("toggle", () => {
      if (reader.open && !reader.querySelector("iframe")) {
        reader.append(reader.querySelector("template").content.cloneNode(true));
      }
    });
  });
</script>

<section>
  <h2>Recent papers</h2>
  <div>
    <p id="paper-status" role="status">Checking Europe PMC for open access papers&hellip;</p>
    <ol id="iaq-papers"></ol>
    <a href="https://europepmc.org/search?query=TITLE%3A%22indoor%20air%20quality%22%20AND%20OPEN_ACCESS%3Ay%20sort_date%3Ay">Browse papers on Europe PMC</a>
    <noscript><style>#paper-status { display:none; }</style></noscript>
  </div>
</section>
<script src="{{ site.baseurl }}/assets/js/iaq-papers.js" defer></script>

<section>
  <h2>Guidelines</h2>
  <div class="guide-covers">
    <a href="https://www.who.int/publications/i/item/9789289002134"><img src="{{ site.baseurl }}/images/who-indoor.jpg" width="159" height="240" alt="">WHO guidelines for indoor air quality: selected pollutants (2010)</a>
    <a href="https://www.who.int/publications/i/item/9789240034228"><img src="{{ site.baseurl }}/images/who-global.jpg" width="160" height="240" alt="">WHO global air quality guidelines (2021)</a>
  </div>
</section>

<section>
  <h2>Standards and updates</h2>
  <div>
    <h3><a href="https://www.ashrae.org/Technical-Resources/Bookstore/Standards-62-1-62-2">ASHRAE ventilation standards</a></h3>
    <p>Review changes to Standards 62.1 and 62.2 and see which one applies to your building. The overview is public. Full editions may require purchase.</p>
    <h3><a href="https://www.nist.gov/services-resources/software/contam">CONTAM from NIST</a></h3>
    <p>Find software releases and documentation for modelling airflow and pollutant transport between rooms.</p>
  </div>
</section>

<section>
  <h2>Watch and listen</h2>
  <div>
    <h3><a href="https://www.epa.gov/iaq-schools/webinar-reducing-airborne-viruses-schools-optimizing-ventilation-and-energy-efficiency">Ventilation and energy efficiency in schools</a></h3>
    <p>In this EPA webinar, explore how schools can reduce airborne virus exposure while managing energy use. <a href="https://www.epa.gov/iaq-schools/ondemand-training-webinars">Browse more recorded webinars</a>.</p>
    <h3><a href="https://www.ashrae.org/news/ashraejournal/ashrae-journal-podcast-episode-23">ASHRAE Journal podcast, episode 23</a></h3>
    <p>Why might measured ventilation rates differ from design expectations? Listen to the discussion or read the transcript.</p>
  </div>
</section>
