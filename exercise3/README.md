# Exercise 3 - Client-Side Performance Testing

## Tool

This exercise uses Google Lighthouse through the Lighthouse CLI.

Run the tests:

```bash
chmod +x run_lighthouse.sh
./run_lighthouse.sh
```

The default target is:

```text
https://quickpizza.grafana.com/
```

To test another URL:

```bash
./run_lighthouse.sh https://example.com/
```

## Metrics

The selected metrics are:

- FCP: First Contentful Paint
- LCP: Largest Contentful Paint
- CLS: Cumulative Layout Shift
- TBT: Total Blocking Time

Extract the metrics after the Lighthouse runs:

```bash
node extract_lighthouse_metrics.js | tee results/lighthouse-metrics.txt
```

## Output Files

Reports:

- `reports/quickpizza-mobile.report.html`
- `reports/quickpizza-mobile.report.json`
- `reports/quickpizza-desktop.report.html`
- `reports/quickpizza-desktop.report.json`

Terminal output:

- `results/mobile-lighthouse-output.txt`
- `results/desktop-lighthouse-output.txt`
- `results/lighthouse-metrics.txt`
