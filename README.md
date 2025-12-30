# PR Size Warning Labeler

Keep your code reviews manageable by automatically labeling Pull Requests based on their size (lines changed). Smaller PRs get reviewed faster!

## Features

-   **Size Classification**: Labels PRs as `size/XS`, `size/S`, `size/M`, `size/L`, `size/XL`.
-   **Configurable Thresholds**: Define what "large" means for your team.
-   **Ignore Files**: Exclude lockfiles or generated files from the count.

## Usage

Create a workflow file (e.g., `.github/workflows/size-label.yml`):

```yaml
name: Size Label
on: [pull_request]

jobs:
  label:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: PR Size Labeler
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          xs_max_lines: '10'
          s_max_lines: '50'
          m_max_lines: '200'
          l_max_lines: '500'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `xs_max_lines` | Max lines for XS label | `10` |
| `s_max_lines` | Max lines for S label | `100` |
| `m_max_lines` | Max lines for M label | `500` |
| `l_max_lines` | Max lines for L label | `1000` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
