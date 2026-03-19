import { execSync } from 'child_process';

function main() {
  execSync('tsc -p tsconfig.json', { stdio: 'inherit' });
}

main();