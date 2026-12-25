---
layout: profile
title: "Projects"
permalink: /projects/
heading: Projects
---

<div class="project-list">
<section id="aeris-studio">
  <h2><span>Project 01</span>Current project</h2>
  <div>
    <h3>AERIS Studio &mdash; Indoor Air Quality and Ventilation Simulation</h3>
    <p>I'm building a Windows application to help researchers identify where indoor pollutants accumulate and test how changes to ventilation could reduce exposure.</p>
    <p>The goal is to bring building models, weather data and sensor readings into one workspace. Researchers will be able to compare simulated airflow and pollutant levels across rooms, then check the predictions against measurements taken at the same places and times.</p>
    <p class="project-meta"><strong>In development</strong> &middot; Six months of solo development &middot; No external funding</p>
    <figure class="ant-example">
      <a href="{{ site.baseurl }}/images/iaqi/aeris-rooms.png"><img src="{{ site.baseurl }}/images/iaqi/aeris-rooms.png" width="1672" height="941" alt="Cutaway of two offices with illustrative airflow paths from ceiling vents and particles moving between rooms." loading="lazy"></a>
      <figcaption>Concept illustration of how AERIS Studio could show airflow and pollutant movement between rooms.</figcaption>
    </figure>
    <table class="aeris-plan">
      <caption>Development plan</caption>
      <tbody>
        <tr><th scope="row">Current work</th><td>Develop a desktop prototype with a 3D building viewer and a baseline airflow simulation. I use Claude and OpenAI Codex for coding assistance.</td></tr>
        <tr><th scope="row">Planned inputs</th><td>Combine building geometry and weather data with sensor readings mapped to rooms.</td></tr>
        <tr><th scope="row">Planned modelling</th><td>Use CONTAM to model airflow between zones and OpenFOAM to study how air and pollutants move within each room.</td></tr>
        <tr><th scope="row">Validation goal</th><td>Visualize airflow and pollutant concentrations in 3D, then compare predictions with measurements at matching locations and times.</td></tr>
      </tbody>
    </table>
    <figure class="ant-example">
      <a href="{{ site.baseurl }}/images/iaqi/aeris-workflow.png"><img src="{{ site.baseurl }}/images/iaqi/aeris-workflow.png" width="2100" height="1220" alt="Planned workflow from 3D models, weather and sensor logs through CONTAM and OpenFOAM to visualization and sensor validation." loading="lazy"></a>
      <figcaption>Planned workflow for comparing simulated carbon dioxide and particle concentrations with sensor measurements.</figcaption>
    </figure>
  </div>
</section>

<section>
  <h2><span>Project 02</span>Building simulation</h2>
  <div>
<div class="project-card" id="grasshopper-ant">
  <h3>Indoor Air Quality Simulation of 50 Buildings Using Grasshopper and ANT</h3>
  <p>The project aims to identify buildings and individual zones where ventilation changes could reduce exposure to indoor pollutants.</p>
  <h4>Simulation approach</h4>
  <ul>
    <li>Combine meteorological data with building geometry, openings, occupancy and ventilation settings for 50 buildings.</li>
    <li>Use ANT for Grasshopper to simulate airflow and indoor pollutant concentrations across zones in CONTAM.</li>
    <li>Compare buildings and zones using time-series graphs, contour maps and animations to identify potential air quality problems and guide ventilation improvements.</li>
  </ul>
  <figure class="ant-example">
    <a href="{{ site.baseurl }}/images/iaqi/ant-workflow.png"><img src="{{ site.baseurl }}/images/iaqi/ant-workflow.png" alt="Rhino geometry, zones, ventilation, pollutants and weather inputs feed a CONTAM simulation through ANT." width="1048" height="619" loading="lazy"></a>
    <figcaption>ANT workflow linking Rhino building geometry to CONTAM simulations and Grasshopper visualizations.</figcaption>
  </figure>
  <figure class="ant-example">
    <a href="{{ site.baseurl }}/images/iaqi/ant-zones.png"><img src="{{ site.baseurl }}/images/iaqi/ant-zones.png" alt="Seven stacked line graphs of simulated PM2.5 concentrations over January, one for each building zone." width="925" height="733" loading="lazy"></a>
    <figcaption>Example of a seven-zone comparison. Each line shows how PM<sub>2.5</sub> concentrations change over time in one zone.</figcaption>
  </figure>
  <p>Method and illustration reference &mdash; <a href="https://www.jialeishen.com/projects/1_project/">Jialei Shen, <em>CONTAM in ANT</em></a>.</p>
</div>

  </div>
</section>

<section>
  <h2><span>Project 03</span>Field research</h2>
  <div>
<div class="project-card" id="hotel-air-quality">
  <h3>Indoor Air Quality in High-Rise Hotels in Bangkok</h3>
  <p>We measured airborne particles and formaldehyde in five-star hotels to assess potential exposure among guests and staff.</p>
  <a href="{{ site.baseurl }}/publications/#hotels">View the study accepted by <em>Scientific Reports</em></a>
</div>
  </div>
</section>

<section>
  <h2><span>Project 04</span>Industrial engineering</h2>
  <div>
<div class="project-card">
  <h3>Environmental Compliance &amp; Risk Assessment — Production of Hydrogen Peroxide (H<sub>2</sub>O<sub>2</sub>)</h3>
  <p class="project-meta">
    <span class="project-badge industry">Industrial Project</span> Etimaad Engineering Ltd (Client: Engro Polymer &amp; Chemical Limited) &nbsp;|&nbsp; Karachi, Pakistan &nbsp;|&nbsp; Jan 2021 – Sep 2022
  </p>
  <div class="project-content">
    <ul>
      <li>Managed air quality and environmental monitoring to verify regulatory compliance and assess operational impact.</li>
      <li>Performed integrated risk assessments focused on identifying and controlling environmental hazards.</li>
      <li>Directed environmental audits, chemical spill/release emergency drills, and HSE training on pollution control and emergency preparedness.</li>
    </ul>
    <div class="skill-tags">
      <span class="skill-tag">Air quality monitoring</span>
      <span class="skill-tag">Environmental compliance</span>
      <span class="skill-tag">Risk assessment</span>
      <span class="skill-tag">HSE training</span>
    </div>
  </div>
</div>
  </div>
</section>
</div>
