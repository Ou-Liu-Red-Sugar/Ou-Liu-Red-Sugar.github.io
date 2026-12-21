# Webfonts for The Anima of Geometry and the mathematics Wiki

These local WOFF2 files are derived from the fonts below. All four fonts are
distributed under the SIL Open Font License 1.1. The matching license and
copyright notices are included alongside each file.

| Web family | Original font and build | Input | License |
| --- | --- | --- | --- |
| Anima Sans | [Noto Sans SC 2.004-H2](https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf) | `sans-g.ttf` | [OFL](OFL-sans.txt) |
| Anima Song | [Noto Serif SC 2.003-H1](https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf) | `serif-g.ttf` | [OFL](OFL-song.txt) |
| Anima Kai | [LXGW WenKai Medium 1.530](https://github.com/lxgw/LxgwWenKai/releases/latest/download/LXGWWenKai-Medium.ttf) | `wenkai-g.ttf` | [OFL](OFL-kai.txt) |
| Anima Math | [STIX Two Math 2.12 b168a](https://fonts.gstatic.com/s/stixtwomath/v12/pONg1hwwL_6M9EkZySr_yteUi1o.ttf) | `stix-g.ttf` | [OFL](OFL-math.txt) |

Noto Serif SC also includes copyright © 2017–2024 Adobe (http://www.adobe.com/).

`tools/anima/typefaces.py` verifies the SHA-256 of each source before conversion.
If upstream updates a file, use the matching release or review its license,
metrics and coverage before updating the digest. The CJK fonts retain the
characters used in the reader and Wiki. The variable families have weights 400
through 650. STIX retains its full MATH table and mathematical alphabets.
All derivatives use new family names. The CJK subsets and the math font are
served locally by the site and require no external font service.
