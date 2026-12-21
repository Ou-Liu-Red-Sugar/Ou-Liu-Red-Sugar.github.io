/* Build native MathML ahead of time. Keep portable TeX for Copy for Agent. */
const fs = require("node:fs")
const katex = require(process.env.KATEX || "katex")
const entries = JSON.parse(fs.readFileSync(0, "utf8"))
const out = entries.map(([expr, displayMode]) => {
  try {
    const result = katex.renderToString(expr, {
      displayMode, output:"mathml", throwOnError:true, strict:"ignore", trust:false
    })
    return result.slice(result.indexOf("<math"),result.indexOf("</math>")+7)
  } catch(e) {
    return {error:e.message}
  }
})
process.stdout.write(JSON.stringify(out))
