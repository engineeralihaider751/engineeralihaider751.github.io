---
layout: profile
title: "Projects"
permalink: /projects/
heading: Projects
---

<section id="aeris-studio">
  <h2>Current project</h2>
  <div>
    <h3>AERIS Studio</h3>
    <p class="project-meta">Independent project &middot; In development &middot; No external funding</p>
    <p>I'm developing a Windows application to study how air and pollutants move through buildings. The goal is to let researchers compare simulated concentrations with readings from sensors in the same rooms.</p>
    <p>My first milestone is a desktop prototype with a 3D building viewer and a baseline airflow simulation. I use Claude and OpenAI Codex to assist with development.</p>
    <figure class="aeris-map">
      <figcaption>AERIS Studio &middot; Planned workflow</figcaption>
      <ul>
        <li><strong>Building and weather</strong>Define rooms, openings and outdoor conditions.</li>
        <li><strong>DataLab</strong>Import sensor readings and map their locations.</li>
        <li><strong>Building airflow</strong>Use CONTAM to model air exchange and average concentrations across zones.</li>
        <li><strong>Room airflow</strong>Use OpenFOAM to model local airflow and particle concentrations within a room.</li>
        <li><strong>Visualization</strong>Explore 3D airflow vectors, concentration maps and changes over time.</li>
        <li><strong>Validation</strong>Compare model predictions with measurements at matching locations and times.</li>
      </ul>
    </figure>
  </div>
</section>

<section>
  <h2>Research &amp; Field Projects</h2>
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

<div class="project-card" id="hotel-air-quality">
  <h3>Indoor Air Quality in High-Rise Hotels in Bangkok</h3>
  <p>We measured airborne particles and formaldehyde in five-star hotels to assess potential exposure among guests and staff.</p>
  <a href="{{ site.baseurl }}/publications/#hotels">View the study accepted by <em>Scientific Reports</em></a>
</div>
  </div>
</section>

<section>
  <h2>Industrial Environmental Engineering Project</h2>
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
