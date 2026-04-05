#!/usr/bin/env node
import { program } from 'commander';
import { createInitCommand } from './commands/init.js';
import { createAuditCommand } from './commands/audit.js';
import { createGenerateCommand } from './commands/generate.js';
import { createTrackCommand } from './commands/track.js';
program
    .name('claude-token-saver')
    .description('CLI tool to help save Claude tokens')
    .version('1.0.0');
program.addCommand(createInitCommand());
program.addCommand(createAuditCommand());
program.addCommand(createGenerateCommand());
program.addCommand(createTrackCommand());
program.parse();
