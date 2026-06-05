// --- GLOBAL STATE & UTILS ---
        let logCounter = 0;
        function addLog(message, type = 'info') {
            const logsContainer = document.getElementById('system-logs');
            const time = new Date().toLocaleTimeString();
            logCounter++;
            
            let colorClass = 'text-cyan-400';
            if (type === 'success') colorClass = 'text-emerald-400';
            if (type === 'error') colorClass = 'text-rose-400';

            const logEntry = document.createElement('div');
            logEntry.className = 'flex gap-1.5 leading-snug';
            logEntry.innerHTML = `<span class="text-slate-600 shrink-0">[${time}]</span><span class="${colorClass}">${message}</span>`;
            
            logsContainer.appendChild(logEntry);
            logsContainer.scrollTop = logsContainer.scrollHeight;
            
            // Keep only last 50 logs to prevent DOM bloat
            if (logsContainer.children.length > 50) {
                logsContainer.removeChild(logsContainer.firstChild);
            }
        }

        function switchTab(tabId) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            // Reset all nav buttons styling
            document.querySelectorAll('.nav-btn').forEach(el => {
                el.classList.remove('bg-rose-950/40', 'border-rose-800/60', 'text-rose-300', 'shadow-md');
                el.classList.add('hover:bg-slate-900/60', 'text-slate-400', 'border-transparent');
            });

            // Show active tab
            document.getElementById(`tab-${tabId}`).classList.add('active');
            
            // Highlight active nav
            const activeBtn = document.getElementById(`nav-${tabId}`);
            activeBtn.classList.remove('hover:bg-slate-900/60', 'text-slate-400', 'border-transparent');
            activeBtn.classList.add('bg-rose-950/40', 'border-rose-800/60', 'text-rose-300', 'shadow-md');
        }

        // --- MODULE 1: TERMINAL LAB ---
        const terminalState = {
            dir: '/home/celrigella',
            isEscalated: false,
            flags: { recon: false, user: false, root: false },
            history: [
                { type: 'system', text: 'APEX RED interactive bash shell environment initialized for user: celrigella.' },
                { type: 'info', text: 'Senior Dev Mission: Discover the misconfigured SUID binary, perform command injection, and retrieve the hidden research flags in /root.' },
                { type: 'info', text: 'Type "help" or "tasks" to see available commands.' }
            ]
        };

        function renderTerminalFlags() {
            const container = document.getElementById('terminal-flags');
            container.innerHTML = `
                <span class="px-2.5 py-1 text-xs font-mono rounded border ${terminalState.flags.recon ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-500'}">Recon: ${terminalState.flags.recon ? 'COMPLETED' : 'PENDING'}</span>
                <span class="px-2.5 py-1 text-xs font-mono rounded border ${terminalState.flags.user ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-500'}">User Flag: ${terminalState.flags.user ? 'SECURED' : 'PENDING'}</span>
                <span class="px-2.5 py-1 text-xs font-mono rounded border ${terminalState.flags.root ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-500'}">Root Flag: ${terminalState.flags.root ? 'HIJACKED' : 'PENDING'}</span>
            `;
        }

        function renderTerminalHistory() {
            const output = document.getElementById('terminal-output');
            output.innerHTML = '';
            
            terminalState.history.forEach(h => {
                const div = document.createElement('div');
                div.className = 'whitespace-pre-wrap leading-relaxed';
                
                if (h.type === 'input') div.innerHTML = `<div class="text-slate-200">${h.text}</div>`;
                else if (h.type === 'system') div.innerHTML = `<div class="text-indigo-400 font-bold border-b border-indigo-950/50 pb-1">${h.text}</div>`;
                else if (h.type === 'info') div.innerHTML = `<div class="text-amber-400/90 italic flex items-start gap-1.5"><svg class="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><span>${h.text}</span></div>`;
                else if (h.type === 'response') div.innerHTML = `<div class="text-slate-300 font-light bg-slate-900/30 p-2.5 rounded border border-slate-900">${h.text}</div>`;
                else if (h.type === 'error') div.innerHTML = `<div class="text-rose-400 font-semibold bg-rose-950/10 p-2 border border-rose-900/30 rounded">${h.text}</div>`;
                else if (h.type === 'success') div.innerHTML = `<div class="text-emerald-400 font-semibold bg-emerald-950/10 p-3 border border-emerald-900/40 rounded shadow-sm">${h.text}</div>`;
                
                output.appendChild(div);
            });
            output.scrollTop = output.scrollHeight;
        }

        document.getElementById('terminal-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const inputEl = document.getElementById('terminal-input');
            const commandLine = inputEl.value.trim();
            if (!commandLine) return;

            const promptStr = terminalState.isEscalated ? 'root@apex-target:#' : 'celrigella@apex-target:$';
            terminalState.history.push({ type: 'input', text: `${promptStr} ${commandLine}` });
            
            const parts = commandLine.split(' ');
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);

            switch(cmd) {
                case 'clear':
                    terminalState.history = [];
                    break;
                case 'help':
                    terminalState.history.push({ type: 'response', text: `Commands:\n  help\n  tasks\n  ls\n  cat [file]\n  whoami\n  nmap [target]\n  find [path] -perm -4000\n  ./vulnerable_backup\n  clear` });
                    break;
                case 'tasks':
                    terminalState.history.push({ type: 'response', text: `🎯 CHALLENGE LOG:\n  [${terminalState.flags.recon ? '✔' : ' '}] 1. Target Recon: Run nmap against 10.10.10.15\n  [${terminalState.flags.user ? '✔' : ' '}] 2. Locate and read 'notes.txt'\n  [${terminalState.flags.root ? '✔' : ' '}] 3. Exploit SUID binary to gain root and read /root/flag.txt` });
                    break;
                case 'ls':
                    if (terminalState.dir === '/home/celrigella') {
                        terminalState.history.push({ type: 'response', text: `drwxr-xr-x  2 celrigella celrigella 4096 Jun  5 12:00 .\ndrwxr-xr-x  3 root       root       4096 Jun  5 12:00 ..\n-rw-r--r--  1 celrigella celrigella  342 Jun  5 12:10 notes.txt\n-rwsr-xr-x  1 root       root      18432 Jun  5 12:15 vulnerable_backup` });
                    } else if (terminalState.dir === '/root') {
                        if (terminalState.isEscalated) {
                            terminalState.history.push({ type: 'response', text: `-rw-r--r--  1 root root  128 Jun  5 12:20 flag.txt\n-rw-r--r--  1 root root 2048 Jun  5 12:20 shadow_backup.enc` });
                        } else {
                            terminalState.history.push({ type: 'error', text: 'ls: cannot open directory \'/root\': Permission denied' });
                        }
                    }
                    break;
                case 'cat':
                    if (!args[0]) terminalState.history.push({ type: 'error', text: 'cat: missing operand' });
                    else if (args[0] === 'notes.txt' && terminalState.dir === '/home/celrigella') {
                        terminalState.flags.user = true;
                        addLog("Found User Flag!", "success");
                        terminalState.history.push({ type: 'success', text: `=== CELRIGELLA NOTEBOOK ===\nResearching vulnerability on local system backup scripts.\nThe sysadmin compiled a custom binary 'vulnerable_backup' to compress config files.\nThere's an environment parameter vulnerability in how it calls 'tar' via system().\nFLAG_1{LOCAL_FILESYSTEM_ENUMERATED_SUCCESSFULLY}` });
                    } else if (args[0] === 'flag.txt' && terminalState.dir === '/root' && terminalState.isEscalated) {
                        terminalState.flags.root = true;
                        addLog("Acquired Root Flag!", "success");
                        terminalState.history.push({ type: 'success', text: `👑 ROOT ACCESS CONFIRMED! 👑\nFLAG_2{SUID_EXPLOITATION_MASTER_OBTAINED}\nYou leveraged an unquoted executable call path to hijack Execution context. Welcome to Offensive Research.` });
                    } else {
                        terminalState.history.push({ type: 'error', text: `cat: ${args[0]}: Permission denied or file not found` });
                    }
                    break;
                case 'whoami':
                    terminalState.history.push({ type: 'response', text: terminalState.isEscalated ? 'root' : 'celrigella' });
                    break;
                case 'nmap':
                    if (args[0] === '10.10.10.15') {
                        terminalState.flags.recon = true;
                        addLog("Target Recon Scans Finished!", "success");
                        terminalState.history.push({ type: 'success', text: `Nmap scan report for 10.10.10.15\nPORT     STATE SERVICE    VERSION\n22/tcp   open  ssh        OpenSSH 8.2p1\n8080/tcp open  http-alt   Apache Struts v2.5.12 (VULNERABLE)\nFLAG_3{RECON_DISCOVERED_STRUTS_EXPLOIT}` });
                    } else {
                        terminalState.history.push({ type: 'error', text: `Scanning ${args[0] || 'network'}... Host unresponsive. Try 'nmap 10.10.10.15'` });
                    }
                    break;
                case 'find':
                    if (commandLine.includes('-perm -4000')) {
                        terminalState.history.push({ type: 'response', text: `/usr/bin/sudo\n/usr/bin/passwd\n/home/celrigella/vulnerable_backup  <-- [VULNERABLE OWNER: ROOT]` });
                    } else {
                        terminalState.history.push({ type: 'info', text: 'Usage suggestion: use "find / -perm -4000 2>/dev/null" to spot SUID binaries' });
                    }
                    break;
                case './vulnerable_backup':
                    if (terminalState.dir === '/home/celrigella') {
                        if (args.includes(';bin/sh') || args.includes(';/bin/sh') || args.includes('&&') || commandLine.includes('; /bin/sh')) {
                            terminalState.isEscalated = true;
                            terminalState.dir = '/root';
                            document.getElementById('terminal-prompt').textContent = 'root@apex-target:#';
                            addLog("SUID Exploited: Shell Spawned via Command Injection!", "success");
                            terminalState.history.push({ type: 'success', text: `[+] Backing up target directory...\n[+] System command executed via unsanitized command injection string!\n[+] Spawning interactive root shell...\nWelcome to ROOT shell. Current working directory changed to: /root` });
                        } else {
                            terminalState.history.push({ type: 'response', text: `[!] Backup script executed safely. No flags hijacked.\nHINT: The C code runs \`system("tar -czf " + argv[1])\`. Can you inject a terminal operator like semicolon (;) into the argument to execute "/bin/sh"?\nTry: ./vulnerable_backup "backup.tar; /bin/sh"` });
                        }
                    } else {
                        terminalState.history.push({ type: 'error', text: 'bash: ./vulnerable_backup: command not found' });
                    }
                    break;
                default:
                    terminalState.history.push({ type: 'error', text: `bash: ${cmd}: command not found. Need a hint? Type 'help'` });
            }

            inputEl.value = '';
            renderTerminalHistory();
            renderTerminalFlags();
        });

        // --- MODULE 2: ATTACK CHAIN ARCHITECT ---
        const chainOptions = {
            recon: [
                { id: 'r1', name: 'LinkedIn OSINT', text: 'Gather public domains and employee email schemas.', success: 0.9, threat: 'Low' },
                { id: 'r2', name: 'Aggressive Port Scan', text: 'Nmap active queries. Noisy.', success: 0.7, threat: 'High' }
            ],
            access: [
                { id: 'a1', name: 'Macro Phishing', req: 'r1', text: 'Email Excel with VBA payloads based on OSINT.', success: 0.65, threat: 'High' },
                { id: 'a2', name: 'Struts CVE Exploit', req: 'r2', text: 'Exploit known RCE discovered in port scan.', success: 0.8, threat: 'High' }
            ],
            evasion: [
                { id: 'e1', name: 'AMSI Bypass Patch', text: 'Patch target memory space to trick Windows Defender.', success: 0.75, threat: 'Low' },
                { id: 'e2', name: 'LOLBAS', text: 'Use native pre-installed binaries (certutil).', success: 0.85, threat: 'Medium' }
            ],
            lateral: [
                { id: 'l1', name: 'BloodHound Map', text: 'Collect AD relationships.', success: 0.8, threat: 'Medium' },
                { id: 'l2', name: 'Pass-the-Hash', text: 'Auth across machines using NTLM hashes.', success: 0.9, threat: 'Low' }
            ]
        };

        let chainState = { recon: null, access: null, evasion: null, lateral: null };
        let simStatus = 'idle'; // idle, running

        function selectChainStage(stage, optionId) {
            if(simStatus === 'running') return;
            const option = chainOptions[stage].find(o => o.id === optionId);
            chainState[stage] = option;
            addLog(`Configured Phase [${stage.toUpperCase()}] -> ${option.name}`, "info");
            
            // Auto reset access if recon changes to incompatible
            if (stage === 'recon' && chainState.access && chainState.access.req !== option.id) {
                chainState.access = null;
            }
            renderAttackArchitect();
        }

        function renderAttackArchitect() {
            const container = document.getElementById('architect-options');
            container.innerHTML = '';
            const stages = [
                { id: 'recon', title: '1. Reconnaissance & OSINT' },
                { id: 'access', title: '2. Initial Access & Delivery' },
                { id: 'evasion', title: '3. Defense Evasion / Bypass' },
                { id: 'lateral', title: '4. Post-Exploitation & Lateral' }
            ];

            stages.forEach(stage => {
                const section = document.createElement('div');
                section.className = 'bg-slate-900/40 border border-slate-900 rounded-xl p-4';
                
                let html = `<div class="flex items-center gap-2 mb-3 border-b border-slate-800 pb-2"><h3 class="text-sm font-bold font-mono text-slate-200">${stage.title}</h3></div><div class="grid grid-cols-1 md:grid-cols-2 gap-3">`;
                
                chainOptions[stage.id].forEach(opt => {
                    const isSelected = chainState[stage.id] && chainState[stage.id].id === opt.id;
                    const isCompatible = stage.id !== 'access' || !chainState.recon || opt.req === chainState.recon.id;
                    
                    const bgClass = isSelected ? 'bg-rose-950/20 border-rose-600/70 shadow-md' : (isCompatible ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700' : 'bg-slate-950 border-slate-900 opacity-40 cursor-not-allowed');
                    
                    html += `<button onclick="selectChainStage('${stage.id}', '${opt.id}')" ${!isCompatible ? 'disabled' : ''} class="p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${bgClass}">
                        <div><h4 class="text-xs font-bold text-slate-100 font-mono mb-1">${opt.name}</h4><p class="text-[11px] text-slate-400 leading-normal">${opt.text}</p></div>
                        <div class="mt-3 flex items-center justify-between text-[10px] font-mono border-t border-slate-800/40 pt-1.5 w-full text-slate-500">
                            <span>Threat: ${opt.threat}</span><span class="text-emerald-400">Success: ${opt.success * 100}%</span>
                        </div>
                    </button>`;
                });
                
                html += `</div>`;
                section.innerHTML = html;
                container.appendChild(section);
            });

            // Update Summary
            document.getElementById('chain-summary').innerHTML = `
                <div class="flex justify-between border-b border-slate-850 pb-1"><span class="text-slate-500">1. OSINT:</span><span class="text-rose-400 font-bold">${chainState.recon ? chainState.recon.name : 'Not Configured'}</span></div>
                <div class="flex justify-between border-b border-slate-850 pb-1"><span class="text-slate-500">2. ACCESS:</span><span class="text-rose-400 font-bold">${chainState.access ? chainState.access.name : 'Not Configured'}</span></div>
                <div class="flex justify-between border-b border-slate-850 pb-1"><span class="text-slate-500">3. BYPASS:</span><span class="text-rose-400 font-bold">${chainState.evasion ? chainState.evasion.name : 'Not Configured'}</span></div>
                <div class="flex justify-between border-b border-slate-850 pb-1"><span class="text-slate-500">4. LATERAL:</span><span class="text-rose-400 font-bold">${chainState.lateral ? chainState.lateral.name : 'Not Configured'}</span></div>
            `;
        }

        function resetChain() {
            if(simStatus === 'running') return;
            chainState = { recon: null, access: null, evasion: null, lateral: null };
            document.getElementById('sim-output').innerHTML = '<div class="text-slate-600 flex flex-col items-center justify-center h-full text-center p-4"><span>Configure all 4 phases, then press RUN EXPLOIT.</span></div>';
            renderAttackArchitect();
        }

        async function runSimulation() {
            if (!chainState.recon || !chainState.access || !chainState.evasion || !chainState.lateral) {
                addLog("Failed: Complete all 4 chain parameters first.", "error");
                return;
            }

            simStatus = 'running';
            document.getElementById('btn-run-sim').disabled = true;
            document.getElementById('btn-run-sim').textContent = "FIRING PAYLOADS...";
            const out = document.getElementById('sim-output');
            out.innerHTML = '';
            
            const appendOut = (text, type = 'normal') => {
                const d = document.createElement('div');
                d.textContent = text;
                d.className = type === 'success' ? 'text-emerald-400 font-semibold' : (type === 'error' ? 'text-rose-400 font-semibold' : 'text-slate-300');
                out.appendChild(d);
                out.scrollTop = out.scrollHeight;
            };

            appendOut("Initializing threat execution engine...");
            await new Promise(r => setTimeout(r, 800));
            appendOut(`[Recon] Executing ${chainState.recon.name}...`);
            
            await new Promise(r => setTimeout(r, 1000));
            if (Math.random() > chainState.recon.success) {
                appendOut("[!] Recon failed or triggered defensive alarm. Incident Response booted attacker.", "error");
                addLog("Attack chain broken at Recon phase.", "error");
                simStatus = 'idle';
                document.getElementById('btn-run-sim').disabled = false;
                document.getElementById('btn-run-sim').textContent = "RUN EXPLOIT";
                return;
            }
            appendOut("[Recon Success] Harvested vector intel.", "success");
            
            await new Promise(r => setTimeout(r, 1000));
            appendOut(`[Initial Access] Deploying exploit via ${chainState.access.name}...`);
            await new Promise(r => setTimeout(r, 1000));
            if (Math.random() > chainState.access.success) {
                appendOut("[!] Exploit payload failed to achieve initial command execution.", "error");
                addLog("Initial Access attempt failed.", "error");
                simStatus = 'idle';
                document.getElementById('btn-run-sim').disabled = false;
                document.getElementById('btn-run-sim').textContent = "RUN EXPLOIT";
                return;
            }
            appendOut("[Access Granted] Local system session established.", "success");

            await new Promise(r => setTimeout(r, 1000));
            appendOut(`[Defense Evasion] Running evasion payload: ${chainState.evasion.name}...`);
            await new Promise(r => setTimeout(r, 1000));
            if (Math.random() > chainState.evasion.success) {
                appendOut("[!] Payload intercepted by Endpoint Detection & Response (EDR). Target alerted.", "error");
                addLog("Evasion failed. EDR isolated the host.", "error");
                simStatus = 'idle';
                document.getElementById('btn-run-sim').disabled = false;
                document.getElementById('btn-run-sim').textContent = "RUN EXPLOIT";
                return;
            }
            appendOut("[Defense Bypassed] Payload injected into memory. Host unmonitored.", "success");

            await new Promise(r => setTimeout(r, 1000));
            appendOut(`[Lateral Movement] Executing lateral vector: ${chainState.lateral.name}...`);
            await new Promise(r => setTimeout(r, 1000));
            if (Math.random() > chainState.lateral.success) {
                appendOut("[!] Credential extraction blocked.", "error");
                addLog("Lateral Movement failure.", "error");
            } else {
                appendOut(`[SUCCESS] Domain Controller Compromised!`, "success");
                appendOut(`🏁 FLAG ACQUIRED: DOMAIN_ROOT_ACCESS`, "success");
                addLog("Full network takeover completed successfully!", "success");
            }
            
            simStatus = 'idle';
            document.getElementById('btn-run-sim').disabled = false;
            document.getElementById('btn-run-sim').textContent = "RUN EXPLOIT";
        }

        // --- MODULE 3: AI COACH (GEMINI) ---
        const apiKey = ""; 
        const modelName = "gemini-2.5-flash-preview-09-2025";
        let chatHistory = [
            { role: 'system', text: "Greetings Senior Dev celrigella. I am your offensive research AI. I bridge software engineering to cyber exploitation. Ask me to break down an attack vector (e.g., 'How does a memory pointer overwrite work in C?') and I will provide code snippets and architectural analysis." }
        ];

        function renderChat() {
            const out = document.getElementById('chat-output');
            out.innerHTML = '';
            chatHistory.forEach(msg => {
                const div = document.createElement('div');
                div.className = `flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`;
                
                const avatar = document.createElement('div');
                avatar.className = `w-8 h-8 rounded-lg shrink-0 flex items-center justify-center border font-bold text-xs font-mono ${msg.role === 'user' ? 'bg-rose-950 border-rose-800 text-rose-300' : 'bg-slate-900 border-slate-800 text-cyan-400'}`;
                avatar.textContent = msg.role === 'user' ? 'CEL' : 'OP';
                
                const bubble = document.createElement('div');
                bubble.className = `rounded-xl px-4 py-3 text-xs leading-relaxed font-sans shadow ${msg.role === 'user' ? 'bg-rose-950/20 border border-rose-900/40 text-slate-100' : 'bg-slate-900/40 border border-slate-900 text-slate-300'}`;
                // Basic markdown to HTML handling for line breaks
                bubble.innerHTML = `<div class="whitespace-pre-wrap space-y-2 font-mono">${msg.text}</div>`;
                
                div.appendChild(avatar);
                div.appendChild(bubble);
                out.appendChild(div);
            });
            out.scrollTop = out.scrollHeight;
        }

        document.getElementById('chat-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputEl = document.getElementById('chat-input');
            const submitBtn = document.getElementById('chat-submit');
            const userText = inputEl.value.trim();
            if(!userText) return;

            chatHistory.push({ role: 'user', text: userText });
            inputEl.value = '';
            inputEl.disabled = true;
            submitBtn.disabled = true;
            renderChat();
            addLog("Consulting Cyber AI advisor...", "info");

            const systemPrompt = "You are an elite Red Team Operator mentoring 'celrigella', a Senior Developer pivoting into offensive security. Explain exploits using software architecture analogies (memory space, APIs, routing, syscalls). Use clean Markdown. Be concise, lethal, and practical.";

            let attempt = 0;
            const maxAttempts = 5;
            let success = false;
            let resultText = "";

            while (attempt < maxAttempts && !success) {
                try {
                    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            contents: [{ parts: [{ text: userText }] }],
                            systemInstruction: { parts: [{ text: systemPrompt }] }
                        })
                    });
                    if (!response.ok) throw new Error(`API error: ${response.status}`);
                    const data = await response.json();
                    resultText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received.";
                    success = true;
                } catch (error) {
                    attempt++;
                    await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 500));
                }
            }

            if (success) {
                chatHistory.push({ role: 'assistant', text: resultText });
                addLog("AI guidance retrieved successfully.", "success");
            } else {
                chatHistory.push({ role: 'assistant', text: "⚠️ Error contacting AI endpoint." });
                addLog("AI consult failed.", "error");
            }

            inputEl.disabled = false;
            submitBtn.disabled = false;
            renderChat();
        });

        // --- MODULE 4: ROADMAP ---
        const roadmapTasks = [
            { id: 1, text: 'Translate Web Dev concepts to Web Exploitation (e.g., ORM misuse to SQLi)', completed: true },
            { id: 2, text: 'Understand Linux kernel-space memory boundaries and Process isolation', completed: false },
            { id: 3, text: 'Exploit a misconfigured SUID binary via POSIX standard wrappers', completed: true },
            { id: 4, text: 'Map Active Directory trusts like a Graph Database (BloodHound)', completed: false },
            { id: 5, text: 'Analyze EDR/Antivirus Userland API hooking in Windows architecture', completed: false }
        ];

        function toggleTask(id) {
            const task = roadmapTasks.find(t => t.id === id);
            if(task) {
                task.completed = !task.completed;
                addLog(`Roadmap updated: ${task.text.substring(0,20)}... (${task.completed ? 'COMPLETED' : 'PENDING'})`, task.completed ? 'success' : 'info');
                renderRoadmap();
            }
        }

        function renderRoadmap() {
            const container = document.getElementById('roadmap-container');
            container.innerHTML = '';
            
            const completedCount = roadmapTasks.filter(t => t.completed).length;
            const progress = Math.round((completedCount / roadmapTasks.length) * 100);
            
            document.getElementById('roadmap-percent').textContent = `${progress}%`;
            document.getElementById('roadmap-bar').style.width = `${progress}%`;
            document.getElementById('roadmap-count').textContent = `${completedCount}/${roadmapTasks.length} Modules Controlled`;

            // Simple single list for HTML version
            const section = document.createElement('div');
            section.className = 'bg-slate-900/40 border border-slate-900 rounded-xl p-5 md:col-span-2';
            let html = '<div class="space-y-3">';
            
            roadmapTasks.forEach(task => {
                const bgClass = task.completed ? 'bg-rose-950/10 border-rose-900/30 text-rose-100' : 'bg-slate-950/60 border-slate-800 text-slate-300';
                const boxClass = task.completed ? 'bg-rose-600 border-rose-500 text-slate-950' : 'border-slate-700';
                
                html += `<button onclick="toggleTask(${task.id})" class="w-full text-left p-3 rounded-lg border transition-all flex items-start gap-3 hover:bg-slate-900/40 ${bgClass}">
                    <div class="w-5 h-5 rounded border shrink-0 flex items-center justify-center transition-all ${boxClass}">
                        ${task.completed ? '<svg class="w-4 h-4 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' : ''}
                    </div>
                    <span class="text-xs font-mono ${task.completed ? 'line-through text-slate-500' : ''}">${task.text}</span>
                </button>`;
            });
            
            html += '</div>';
            section.innerHTML = html;
            container.appendChild(section);
        }

        // --- INITIALIZATION ---
        window.onload = () => {
            addLog("Apex Red OS Initialized for Senior Dev celrigella.", "success");
            addLog("Offensive training modules loaded.", "info");
            renderTerminalFlags();
            renderTerminalHistory();
            renderAttackArchitect();
            renderChat();
            renderRoadmap();
        };
