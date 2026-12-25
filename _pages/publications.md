---
layout: profile
title: Publications
permalink: /publications/
---

<div class="research">
<h1>Theses and publications</h1>
<nav aria-label="Research sections"><a href="#theses">Theses</a><a href="#publications">Publications</a></nav>
<section id="theses">
  <h2>Theses</h2>
  <div>
    <article id="masters">
      <small>Master's thesis &middot; 2025</small>
      <h3>Rapid prediction of indoor air quality index using artificial neural network (ANN) in educational spaces: a case study of university in Thailand.</h3>
      <p>M.Sc. in Occupational and Environmental Health<br>Thammasat University, Thailand</p>
      <p>This study formed the basis of my <a href="#classrooms">EnvironmentAsia article</a>.</p>
      <ul class="pub-highlights">
      <li>Built a deep multilayer perceptron neural network (MLP-ANN) to predict the indoor air quality index (IAQI) from outdoor pollutant measurements.</li>
      <li>Collected 960 data points in four university classrooms using calibrated Aeroqual AQM 64 and GASMET GT5000 instruments.</li>
      <li>Trained and validated the model in WEKA. Mean absolute percentage error (MAPE) ranged from 0.21% to 0.64%.</li>
      <li>Used Pearson correlation analysis to identify significant correlations between outdoor concentrations of PM<sub>2.5</sub>, CO and NO<sub>x</sub> and the IAQI.</li>
    </ul>

      <h4>Fieldwork and methods</h4>
      <div class="study-figures">
        <figure><a href="{{ site.baseurl }}/images/iaqi/instruments.png"><img src="{{ site.baseurl }}/images/iaqi/instruments.png" alt="Indoor monitoring instruments on laboratory carts, including a GrayWolf particle counter." loading="lazy"></a><figcaption>Instruments used for indoor air monitoring.</figcaption></figure>
        <figure><a href="{{ site.baseurl }}/images/iaqi/monitor.png"><img src="{{ site.baseurl }}/images/iaqi/monitor.png" alt="Diagram locating the outdoor monitor on the fifth floor of the Piyachart 1 building." loading="lazy"></a><figcaption>Outdoor monitoring location at Piyachart 1.</figcaption></figure>
        <figure><a href="{{ site.baseurl }}/images/iaqi/rooms.png"><img src="{{ site.baseurl }}/images/iaqi/rooms.png" alt="Four cutaway views showing desks, equipment and ventilation in the study rooms." loading="lazy"></a><figcaption>Layouts of the four university rooms.</figcaption></figure>
        <figure><a href="{{ site.baseurl }}/images/iaqi/workflow.png"><img src="{{ site.baseurl }}/images/iaqi/workflow.png" alt="Data collection, statistical analysis, index calculation, WEKA training and model evaluation." loading="lazy"></a><figcaption>From air measurements to an IAQI prediction.</figcaption></figure>
      </div>
    </article>
    <article>
      <small>Bachelor's thesis &middot; 2021</small>
      <h3>Production of 50 Ton/Day Phthalic Anhydride From Ortho Xylene.</h3>
      <p>B.Sc. in Chemical Engineering<br>University of Engineering and Technology, Lahore, Pakistan</p>
    </article>
  </div>
</section>
<section id="publications">
  <h2>Publications</h2>
  <div>
    <article id="classrooms">
      <small>Journal article &middot; 2025</small>
      <h3>Using Deep Artificial Neural Network to Predict Indoor Air Quality Index in Education Building</h3>
      <p>Muhammad Ali Haider and Arroon Ketsakorn</p>
      <p><em>EnvironmentAsia</em> 18(3), 2025, pp. 146&ndash;157<br>
      <a href="https://doi.org/10.14456/ea.2025.58">DOI 10.14456/ea.2025.58</a><br>
      Print ISSN 1906-1714 &middot; Online ISSN 2586-8861</p>
      <figure style="max-width:524px; margin: 1.25em auto;">
        <a href="{{ site.baseurl }}/images/iaqi/environmentasia-18-3.png"><img src="{{ site.baseurl }}/images/iaqi/environmentasia-18-3.png" width="524" height="350" alt="Front and back covers of EnvironmentAsia, volume 18, issue 3, featuring a globe centred on Asia" loading="lazy"></a>
        <figcaption><small><em>EnvironmentAsia</em>, volume 18, issue 3 &middot; September 2025</small></figcaption>
      </figure>
      <p>Based on my <a href="#masters">master's thesis at Thammasat University</a>, this paper examines how well outdoor measurements predict indoor air quality in four classrooms.</p>
      <h4>Results and neural networks</h4>
      <div class="study-figures">
        <figure><a href="{{ site.baseurl }}/images/iaqi/pollutants.png"><img src="{{ site.baseurl }}/images/iaqi/pollutants.png" alt="Box plots comparing indoor and outdoor PM1, PM2.5, PM10, carbon monoxide, ozone and nitrogen oxides." loading="lazy"></a><figcaption>Indoor and outdoor concentrations of six pollutants.</figcaption></figure>
        <figure><a href="{{ site.baseurl }}/images/iaqi/networks.png"><img src="{{ site.baseurl }}/images/iaqi/networks.png" alt="Four neural networks with different environmental inputs and hidden layers, each predicting IAQI." loading="lazy"></a><figcaption>Four neural network architectures evaluated for IAQI prediction.</figcaption></figure>
      </div>
    </article>
    <article id="hotels">
      <small>Accepted 17 October 2026</small>
      <h3>Probabilistic Assessment of Indoor PM<sub>2.5</sub>, PM<sub>10</sub>, and Formaldehyde Exposure and Air Quality Index Classification in Thai Hotels Using Monte Carlo Simulation</h3>
      <p>Arroon Ketsakorn (Corresponding Author), <span class="pub-me">Muhammad Ali Haider</span>, Rujipun Phangchandha, Ratchapong Chaiyadej, Jirataya Roemmontri</p>
      <p><em>Scientific Reports</em> &middot; Springer Nature</p>
      <p>We assessed indoor air pollution in five-star hotels in Bangkok, Thailand.</p>
      <ul>
        <li><strong>Methods.</strong> We measured PM<sub>2.5</sub>, PM<sub>10</sub> and formaldehyde at 190 locations and used Monte Carlo simulation to estimate exposure.</li>
        <li><strong>Findings.</strong> 84.7% of PM<sub>2.5</sub> measurements and 51% of PM<sub>10</sub> measurements exceeded WHO guideline values.</li>
        <li><strong>Health risks.</strong> Formaldehyde was the main indoor air quality concern, although the estimated cancer risk was low.</li>
        <li><strong>Recommendations.</strong> Improve ventilation, control pollution sources and monitor indoor air quality regularly.</li>
      </ul>
      <figure class="hotel-study">
        <a class="hotel-photo" href="{{ site.baseurl }}/images/iaqi/hotels.png"><img src="{{ site.baseurl }}/images/iaqi/hotels.png" alt="Field measurements in Bangkok and the portable particle counter used in the study"></a>
        <figcaption>Air quality monitoring and equipment at the study sites.</figcaption>
        <a class="hotel-chart" href="{{ site.baseurl }}/images/iaqi/hotels.png"><img src="{{ site.baseurl }}/images/iaqi/hotels.png" alt="Relative influence of concentration, exposure time, exposure frequency and reference parameters in the two models"></a>
        <figcaption>Concentration had the greatest relative influence in both models, at 66.9% and 73.9%. <a href="{{ site.baseurl }}/images/iaqi/hotels.png">View full study figure</a></figcaption>
      </figure>
    </article>
  </div>
</section>
</div>
