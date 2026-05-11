# Assignment 5 - Regression and Performance Testing

This repository contains the scripts, commands, reports, and evidence used for Assignment 5.

## Contents

```text
exercise2/
  loadtest.js
  spiketest.js
  results/
  screenshots/
exercise3/
  run_lighthouse.sh
  extract_lighthouse_metrics.js
  reports/
  results/
  screenshots/
```

The written answers for Exercises 1-3 are submitted separately to Canvas as one PDF. This repository is for the test scripts, reports, screenshots, and commands needed to reproduce the performance testing work.

## Exercise 2 - Server-Side Performance Testing

### Tool

I used Grafana k6.

Install k6 on macOS:

```bash
brew install k6
```

Check the installation:

```bash
k6 version
```

### Application Under Test

Application: QuickPizza

Base URL:

```text
https://quickpizza.grafana.com
```

Feature / endpoint:

```text
POST /api/pizza
```

The script logs in with the demo credentials shown on the QuickPizza login page:

```text
username: default
password: 12345678
```

### Commands

Run the load test:

```bash
cd exercise2
k6 run --summary-export=results/loadtest-summary.json loadtest.js 2>&1 | tee results/loadtest-output.txt
```

Run the spike test:

```bash
cd exercise2
k6 run --summary-export=results/spiketest-summary.json spiketest.js 2>&1 | tee results/spiketest-output.txt
```

### Output

Raw terminal output and JSON summaries are in:

```text
exercise2/results/
```

Screenshots for setup, execution, and results are in:

```text
exercise2/screenshots/
```

## Exercise 3 - Client-Side Performance Testing

### Tool

I used Google Lighthouse through the Lighthouse CLI.

### Application Under Test

Application: QuickPizza

Page:

```text
https://quickpizza.grafana.com/
```

Feature/page tested:

```text
QuickPizza homepage
```

Metrics tracked:

- FCP: First Contentful Paint
- LCP: Largest Contentful Paint
- CLS: Cumulative Layout Shift
- TBT: Total Blocking Time

### Commands

Run both mobile and desktop Lighthouse tests:

```bash
cd exercise3
chmod +x run_lighthouse.sh
./run_lighthouse.sh
```

Extract the metric table:

```bash
cd exercise3
node extract_lighthouse_metrics.js | tee results/lighthouse-metrics.txt
```

### Output

Lighthouse HTML and JSON reports are in:

```text
exercise3/reports/
```

Terminal output and extracted metrics are in:

```text
exercise3/results/
```

Screenshots for setup, execution, and results are in:

```text
exercise3/screenshots/
```

## References

- Grafana k6 Documentation: `https://grafana.com/docs/k6/latest/`
- QuickPizza GitHub Repository: `https://github.com/grafana/quickpizza`
- QuickPizza Demo Site: `https://quickpizza.grafana.com`
- Google Search Central, Core Web Vitals: `https://developers.google.com/search/docs/appearance/core-web-vitals`
- web.dev, Web Vitals: `https://web.dev/articles/vitals`
- Chrome for Developers, Lighthouse Performance Audits: `https://developer.chrome.com/docs/lighthouse/performance/`
- AI tool used: ChatGPT / Codex for formatting the final PDF.
