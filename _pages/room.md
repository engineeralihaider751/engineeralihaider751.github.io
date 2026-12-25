---
layout: profile
title: Indoor air quality calculators
heading: Indoor air quality calculators
permalink: /indoor-air-quality/calculators/
---

<p><a href="{{ site.baseurl }}/indoor-air-quality/">&larr; Indoor Air Quality</a></p>
<p>Enter the dimensions of one room. The example values and targets illustrate the calculations only. Choose targets appropriate to your building and use.</p>

<form id="room" hidden>
  <fieldset>
    <legend>Room and airflow</legend>
    <div class="room-grid">
      <label>Units<select name="units"><option value="metric">Metres and m³/h</option><option value="litres">Metres and L/s</option><option value="feet">Feet and CFM</option></select></label>
      <label>Length (<span data-length>m</span>)<input name="roomLength" type="number" step="any" min="0" required value="5"></label>
      <label>Width (<span data-length>m</span>)<input name="width" type="number" step="any" min="0" required value="4"></label>
      <label>Height (<span data-length>m</span>)<input name="height" type="number" step="any" min="0" required value="3"></label>
      <label>Outdoor airflow (<span data-flow>m³/h</span>)<input name="outdoor" type="number" step="any" min="0" required value="120"></label>
      <label>Air cleaner CADR (<span data-flow>m³/h</span>)<input name="cleaner" type="number" step="any" min="0" required value="180"></label>
    </div>
    <p>Use the outdoor portion of the supply only. Do not add exhaust or recirculated air. For a portable cleaner, enter its particle clean air delivery rate (CADR) at the chosen speed, or zero if absent.</p>
    <div class="room-grid">
      <label>Outdoor air target (ACH)<input name="vent" type="number" step="any" min="0" required value="3"></label>
      <label>Filtration target (eACH)<input name="filterTarget" type="number" step="any" min="0" required value="4"></label>
    </div>
    <button type="reset">Reset example</button>
  </fieldset>
  <div id="room-results" role="status" aria-atomic="true"></div>
</form>
<noscript>Enable JavaScript to calculate results or use the formulas below.</noscript>

<section>
  <h2>How to read the results</h2>
  <div>
    <p><strong>Air changes per hour (ACH).</strong> Multiply length, width and height for room volume. Divide hourly outdoor airflow by volume. Multiply CFM by 60 for ft³/h or L/s by 3.6 for m³/h.</p>
    <p><strong>Ventilation.</strong> Multiply the outdoor ACH target by room volume for the total outdoor airflow needed per hour.</p>
    <p><strong>Particle filtration.</strong> Divide hourly CADR by volume for equivalent air changes per hour (eACH). Multiply the filtration target by volume for the required hourly CADR. The two targets are independent.</p>
    <p>These estimates assume steady airflow and a well mixed room. Particle filters do not supply outdoor air or remove CO₂. The results cannot establish safety or building code compliance.</p>
    <p><a href="https://www.cdc.gov/niosh/ventilation/prevention/Aim-for-5.html">CDC ventilation calculations</a> &middot; <a href="https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home">EPA guide to air cleaners</a></p>
  </div>
</section>
<script defer src="{{ site.baseurl }}/assets/js/room.js"></script>
