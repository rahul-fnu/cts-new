import { Command } from 'commander';
export function createTrackCommand() {
    return new Command('track')
        .description('Track token usage over time')
        .action(() => {
        console.log('track command - not yet implemented');
    });
}
