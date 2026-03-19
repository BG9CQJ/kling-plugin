import { execSync } from 'child_process';

function main() {
  execSync('npm publish', { stdio: 'inherit' });
}

main();