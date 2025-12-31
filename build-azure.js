const fs = require('fs');
const path = require('path');

// Helper to copy directory recursive
function copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

const rootDist = path.join(__dirname, 'dist');
const cleanDist = () => {
    if (fs.existsSync(rootDist)) {
        fs.rmSync(rootDist, { recursive: true, force: true });
    }
    fs.mkdirSync(rootDist);
};

const apps = [
    { name: 'host', src: 'apps/host/dist', dest: '' }, // Root
    { name: 'calendar-remote', src: 'apps/calendar-remote/dist', dest: 'calendar-remote' },
    { name: 'details-remote', src: 'apps/details-remote/dist', dest: 'details-remote' },
    { name: 'workflow-remote', src: 'apps/workflow-remote/dist', dest: 'workflow-remote' },
];

console.log('Starting unified build assembly...');
cleanDist();

apps.forEach(app => {
    const srcPath = path.join(__dirname, app.src);
    const destPath = path.join(rootDist, app.dest);

    if (fs.existsSync(srcPath)) {
        console.log(`Copying ${app.name} to ${app.dest === '' ? 'root' : app.dest}...`);
        copyDir(srcPath, destPath);
    } else {
        console.error(`Error: Build output for ${app.name} not found at ${srcPath}. Did you run "npm run build"?`);
        process.exit(1);
    }
});

console.log('Build assembly complete. Ready for deployment!');
