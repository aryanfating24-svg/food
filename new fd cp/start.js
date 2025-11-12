/**
 * Smart startup script that handles port conflicts
 * Kills processes on ports 3000 and 5000 before starting
 */

import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function killPort(port) {
  try {
    if (process.platform === 'win32') {
      // Windows
      const { stdout } = await execAsync(`netstat -ano | findstr :${port}`);
      const lines = stdout.split('\n').filter(line => line.includes('LISTENING'));
      
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        const pid = parts[parts.length - 1];
        if (pid && !isNaN(pid)) {
          try {
            await execAsync(`taskkill /PID ${pid} /F`);
            console.log(`✓ Killed process ${pid} on port ${port}`);
          } catch (e) {
            // Process might already be dead
          }
        }
      }
    } else {
      // macOS/Linux
      try {
        await execAsync(`lsof -ti:${port} | xargs kill -9`);
        console.log(`✓ Killed process on port ${port}`);
      } catch (e) {
        // Port might already be free
      }
    }
  } catch (error) {
    // Port is likely free
    console.log(`✓ Port ${port} is free`);
  }
}

async function start() {
  console.log('🔧 Cleaning up ports...\n');
  
  await killPort(3000);
  await killPort(5000);
  
  console.log('\n🚀 Starting servers...\n');
  
  // Start the dev servers
  const devProcess = exec('npm run dev');
  
  devProcess.stdout.pipe(process.stdout);
  devProcess.stderr.pipe(process.stderr);
  
  devProcess.on('exit', (code) => {
    process.exit(code);
  });
}

start().catch(console.error);
