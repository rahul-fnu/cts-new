import { Command } from 'commander';
export function createGenerateCommand() {
    return new Command('generate')
        .description('Generate token-saving configuration files')
        .action(() => {
        console.log('generate command - not yet implemented');
    });
}
