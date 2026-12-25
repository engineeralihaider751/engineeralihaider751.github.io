(async () => {
  const status = document.getElementById("paper-status");
  const list = document.getElementById("iaq-papers");
  const today = new Date().toISOString().slice(0, 10);
  const query = 'TITLE:"indoor air quality" AND OPEN_ACCESS:y AND SRC:MED AND FIRST_PDATE:[2025-01-01 TO ' + today + '] sort_date:y';
  const url = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=" + encodeURIComponent(query) + "&format=json&pageSize=12";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(url, { signal: controller.signal, referrerPolicy: "no-referrer" });
    if (!response.ok) throw new Error("Search unavailable");
    const { resultList } = await response.json();
    const seen = new Set();
    for (const paper of resultList.result) {
      const { pmcid, title, journalTitle, firstPublicationDate } = paper;
      if (!/^PMC[0-9]+$/.test(pmcid) || !title || seen.has(pmcid) || paper.isRetracted === "Y") continue;
      const date = new Date(firstPublicationDate);
      if (isNaN(date) || firstPublicationDate > today) continue;
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "https://pmc.ncbi.nlm.nih.gov/articles/" + pmcid + "/";
      link.textContent = title;
      const meta = document.createElement("small");
      meta.textContent = [journalTitle, date.toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" })].filter(Boolean).join(" · ");
      item.append(link, meta);
      list.append(item);
      seen.add(pmcid);
      if (seen.size === 5) break;
    }
    status.textContent = seen.size ? "Open access papers with “indoor air quality” in the title, listed by publication date. This list refreshes on each visit using Europe PMC." : "No matching papers were available.";
  } catch {
    status.textContent = "The paper list is temporarily unavailable. Use the search link below.";
  } finally {
    clearTimeout(timer);
  }
})();
