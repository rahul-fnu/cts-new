import { Command } from 'commander';
export function createInitCommand() {
    return new Command('init')
        .description('Initialize claude-token-saver in the current project')
        .action(() => {
        console.log('init command - not yet implemented');
    });
}
