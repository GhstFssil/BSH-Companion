// Runs every test file and prints one line each. Usage: node run-all.js [--slow] [--jobs N] [file ...]
// Naming files runs only those.
// Files run N at a time (default: the CPU count, 2 to 4), in the same Node that runs this script.
// gifts.js and spawn.js take ~100 s each and can time out, so they only run with --slow.
// et2.js uses real dice and is occasionally flaky; rerun it before assuming a regression.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const skip = new Set(['h.js', 'mock.js', 'perf.js', 'run-all.js']);
const slow = new Set(['gifts.js', 'spawn.js']);
const withSlow = process.argv.includes('--slow');
const ji = process.argv.indexOf('--jobs');
const jobs = Math.max(1, parseInt(ji >= 0 ? process.argv[ji + 1] : '', 10) || Math.min(4, Math.max(2, os.cpus().length)));
const named = process.argv.slice(2).filter((a, i, A) => !a.startsWith('--') && A[i - 1] !== '--jobs');
const files = named.length ? named : fs.readdirSync(__dirname).filter((f) => /\.(js|mjs)$/.test(f) && !skip.has(f) && (withSlow || !slow.has(f))).sort();

function run(f) {
  return new Promise((resolve) => {
    let out = '';
    const p = spawn(process.execPath, [f], { cwd: __dirname });
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { out += d; });
    const t = setTimeout(() => { out += '\ntimed out after 180 s'; p.kill('SIGKILL'); }, 180000);
    p.on('close', () => {
      clearTimeout(t);
      const lines = out.split('\n');
      const fails = lines.filter((l) => /^FAIL/.test(l));
      const all = lines.find((l) => /^ALL \d+ PASSED/.test(l));
      const ok = !!all && !fails.length;
      console.log((ok ? 'ok   ' : 'FAIL ') + f + '  ' + (all || (fails[0] || out.trim().split('\n').pop() || 'no output').slice(0, 120)));
      resolve(ok);
    });
  });
}

(async () => {
  let next = 0, bad = 0;
  const worker = async () => { while (next < files.length) if (!(await run(files[next++]))) bad++; };
  await Promise.all(Array.from({ length: Math.min(jobs, files.length) }, worker));
  console.log(bad ? bad + ' file(s) FAILED' : 'all test files passed');
  process.exit(bad ? 1 : 0);
})();
