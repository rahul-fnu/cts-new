import { Command } from 'commander';
export function createAuditCommand() {
    return new Command('audit')
        .description('Audit the current project for token usage')
        .action(() => {
        console.log('audit command - not yet implemented');
    });
}
