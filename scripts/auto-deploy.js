#!/usr/bin/env node

/**
 * Auto Deploy Script - Triggered after npm run build
 * Commits dist/ and pushes to GitLab for automatic deployment
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { resolve } from 'path';

const Colors = {
    reset: '\x1b[0m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    gray: '\x1b[90m'
};

function log(message, color = Colors.reset) {
    console.log(color + message + Colors.reset);
}

function exec(command, options = {}) {
    try {
        return execSync(command, {
            stdio: 'inherit',
            encoding: 'utf-8',
            ...options
        });
    } catch (error) {
        log(`❌ Command failed: ${command}`, Colors.red);
        throw error;
    }
}

async function main() {
    log('\n🚀 UAV Platform - Auto Deploy\n', Colors.cyan);

    // Check if dist/ exists
    const distPath = resolve(process.cwd(), 'dist');
    if (!existsSync(distPath)) {
        log('❌ dist/ folder not found! Build failed?', Colors.red);
        process.exit(1);
    }

    log('✅ dist/ folder found', Colors.green);

    // Git status
    log('\n📊 Checking git status...', Colors.yellow);
    exec('git status --short', { stdio: 'pipe' });

    // Add files
    log('\n➕ Adding files to git...', Colors.yellow);
    exec('git add dist/ .gitignore package.json');

    // Check if there are changes
    try {
        exec('git diff --cached --quiet');
        log('⚠️  No changes to commit', Colors.yellow);

        // Ask if want to push anyway
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });

        const answer = await new Promise(resolve => {
            readline.question('Push anyway? (y/N): ', answer => {
                readline.close();
                resolve(answer);
            });
        });

        if (answer.toLowerCase() !== 'y') {
            log('❌ Deployment cancelled', Colors.red);
            process.exit(0);
        }
    } catch {
        // Has changes, continue
    }

    // Commit
    log('\n💾 Committing changes...', Colors.yellow);
    const timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const commitMsg = `build: deploy frontend - ${timestamp}`;

    try {
        exec(`git commit -m "${commitMsg}"`);
        log(`✅ Committed: ${commitMsg}`, Colors.green);
    } catch {
        log('⚠️  Commit failed or no changes', Colors.yellow);
    }

    // Push
    log('\n🚀 Pushing to GitLab...', Colors.yellow);
    exec('git push origin main');

    log('\n✅ Push successful!', Colors.green);
    log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', Colors.cyan);
    log('🎉 DEPLOYMENT STARTED!', Colors.cyan);
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', Colors.cyan);
    log('', Colors.reset);
    log('📋 GitLab CI/CD will now:', Colors.reset);
    log('   1. 🐳 Build Docker image', Colors.gray);
    log('   2. 📤 Push to registry', Colors.gray);
    log('   3. 🚀 Deploy to 192.168.2.10', Colors.gray);
    log('', Colors.reset);
    log('⏱️  Estimated time: ~1-2 minutes', Colors.yellow);
    log('', Colors.reset);
    log('🔗 Pipeline: https://gitlab.com/duytu178204/uav/-/pipelines', Colors.cyan);
    log('🌐 Website:  http://192.168.2.10:80', Colors.cyan);
    log('', Colors.reset);
    log('✅ Done! Your changes will be live soon.\n', Colors.green);
}

main().catch(error => {
    log('\n❌ Deployment failed!', Colors.red);
    console.error(error);
    process.exit(1);
});
