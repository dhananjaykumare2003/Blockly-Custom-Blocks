// Main Application Logic

let workspace;
let results = [];

// Initialize the application
function init() {
    // Calculate appropriate scale based on screen size
    const scale = calculateWorkspaceScale();
    
    // Create Blockly workspace
    workspace = Blockly.inject('blocklyDiv', {
        toolbox: getToolbox(),
        grid: {
            spacing: scale < 0.8 ? 12 : 20,
            length: 3,
            colour: '#ccc',
            snap: true
        },
        zoom: {
            controls: true,
            wheel: true,
            startScale: scale,
            maxScale: 3,
            minScale: 0.2,
            scaleSpeed: 1.2
        },
        trashcan: true,
        media: 'https://unpkg.com/blockly/media/',
        theme: Blockly.Themes.Classic,
        horizontalLayout: false,
        toolboxPosition: 'start',
        renderer: 'geras',
        collapse: false,
        comments: false,
        disable: false,
        maxBlocks: Infinity,
        maxInstances: {},
        maxTrashcanContents: 32,
        oneBasedIndex: true,
        readOnly: false,
        rtl: false,
        scrollbars: true,
        sounds: true,
        css: true
    });

    // Set initial scale
    if (workspace) {
        workspace.setScale(scale);
    }

    // Setup event listeners
    document.getElementById('generateBtn').addEventListener('click', generateCode);
    document.getElementById('runBtn').addEventListener('click', runCode);
    document.getElementById('clearBtn').addEventListener('click', clearWorkspace);

    // Update code preview on workspace changes
    workspace.addChangeListener(function(event) {
        if (!event.isUiEvent) {
            generateCode();
        }
    });

    // Handle window resize to update workspace and scale
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            if (workspace) {
                // Calculate new scale based on current screen size
                const newScale = calculateWorkspaceScale();
                
                // Update workspace scale
                workspace.setScale(newScale);
                
                // Resize workspace
                Blockly.svgResize(workspace);
                workspace.resize();
            }
        }, 250);
    });
}

// Calculate appropriate workspace scale based on screen size
function calculateWorkspaceScale() {
    const width = window.innerWidth;
    
    // Scale down progressively as screen gets smaller
    if (width >= 1920) {
        return 1.0; // Full size on large screens
    } else if (width >= 1440) {
        return 0.9;
    } else if (width >= 1024) {
        return 0.8;
    } else if (width >= 768) {
        return 0.7;
    } else if (width >= 480) {
        return 0.6;
    } else {
        return 0.5; // Smallest scale for very small screens
    }

    // Initial code generation
    generateCode();

    // Let Blockly work normally on all screen sizes - no special handling needed
}

// No special functions needed - Blockly handles toolbox and flyout on all screen sizes

// Define custom toolbox
function getToolbox() {
    return {
        kind: 'categoryToolbox',
        contents: [
            {
                kind: 'category',
                name: '🏠 Smart Home',
                colour: '#5C81A6',
                contents: [
                    {
                        kind: 'block',
                        type: 'set_temperature'
                    },
                    {
                        kind: 'block',
                        type: 'control_light'
                    },
                    {
                        kind: 'block',
                        type: 'schedule_action'
                    },
                    {
                        kind: 'block',
                        type: 'calculate_energy'
                    }
                ]
            },
            {
                kind: 'category',
                name: '🔔 Notifications',
                colour: '#5BA55C',
                contents: [
                    {
                        kind: 'block',
                        type: 'send_notification'
                    }
                ]
            },
            {
                kind: 'category',
                name: '🔀 Logic',
                colour: '#5C68A6',
                contents: [
                    {
                        kind: 'block',
                        type: 'controls_if'
                    },
                    {
                        kind: 'block',
                        type: 'check_condition'
                    },
                    {
                        kind: 'block',
                        type: 'repeat_actions'
                    }
                ]
            },
            {
                kind: 'category',
                name: '⏱️ Time',
                colour: '#A65C81',
                contents: [
                    {
                        kind: 'block',
                        type: 'wait_delay'
                    },
                    {
                        kind: 'block',
                        type: 'get_current_time'
                    }
                ]
            },
            {
                kind: 'category',
                name: '📊 Sensors',
                colour: '#A67C5C',
                contents: [
                    {
                        kind: 'block',
                        type: 'get_temperature'
                    }
                ]
            },
            {
                kind: 'category',
                name: '🔢 Math',
                colour: '#5C68A6',
                contents: [
                    {
                        kind: 'block',
                        type: 'math_number'
                    },
                    {
                        kind: 'block',
                        type: 'math_arithmetic'
                    }
                ]
            },
            {
                kind: 'category',
                name: '📝 Text',
                colour: '#5BA55C',
                contents: [
                    {
                        kind: 'block',
                        type: 'text'
                    },
                    {
                        kind: 'block',
                        type: 'text_join'
                    }
                ]
            }
        ]
    };
}

// Generate JavaScript code from blocks
function generateCode() {
    try {
        const code = Blockly.JavaScript.workspaceToCode(workspace);
        document.getElementById('codePreview').textContent = code || '// No blocks in workspace';
    } catch (error) {
        document.getElementById('codePreview').textContent = 
            `// Error generating code:\n// ${error.message}`;
    }
}

// Run the generated code
async function runCode() {
    const codePreview = document.getElementById('codePreview').textContent;
    
    if (!codePreview || codePreview.trim() === '// No blocks in workspace') {
        showResult('No code to execute. Please add blocks to the workspace.', 'warning');
        return;
    }

    // Clear previous results
    results = [];
    updateResultsDisplay();

    try {
        // Wrap code in async function to support await
        const wrappedCode = `
            (async function() {
                ${codePreview}
            })();
        `;

        // Execute the code and await it
        await eval(wrappedCode);
        
        // Wait a bit for any remaining async operations
        await new Promise(resolve => setTimeout(resolve, 200));
        
        if (results.length === 0) {
            showResult('Code executed successfully, but no output was generated.', 'success');
        }
    } catch (error) {
        showResult(`Error: ${error.message}`, 'error');
        console.error('Execution error:', error);
    }
}

// Clear workspace
function clearWorkspace() {
    if (confirm('Are you sure you want to clear the entire workspace?')) {
        workspace.clear();
        document.getElementById('codePreview').textContent = '// No blocks in workspace';
        results = [];
        updateResultsDisplay();
    }
}

// Smart Home API Functions (simulated)
function setTemperature(temp) {
    const message = `🌡️ Temperature set to ${temp}°C`;
    showResult(message, 'success');
    return temp;
}

function controlLight(room, state, brightness) {
    const stateEmoji = state === 'ON' ? '💡' : '🌑';
    const message = `${stateEmoji} ${room} light turned ${state} at ${brightness}% brightness`;
    showResult(message, 'success');
    return { room, state, brightness };
}

function scheduleAction(hour, minute, callback) {
    const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    const message = `⏰ Action scheduled for ${timeStr}`;
    showResult(message, 'success');
    
    // Execute callback immediately for demo (in real app, would use actual scheduling)
    if (typeof callback === 'function') {
        setTimeout(() => {
            showResult(`⏰ Executing scheduled action for ${timeStr}`, 'success');
            try {
                callback();
            } catch (error) {
                showResult(`Error in scheduled action: ${error.message}`, 'error');
            }
        }, 500);
    }
    return { hour, minute };
}

function sendNotification(message, priority) {
    const priorityEmoji = {
        'LOW': '📢',
        'MEDIUM': '🔔',
        'HIGH': '🚨'
    };
    const emoji = priorityEmoji[priority] || '📢';
    const msg = `${emoji} [${priority}] ${message}`;
    showResult(msg, priority === 'HIGH' ? 'error' : 'success');
    return { message, priority };
}

function calculateEnergy(deviceType, hours) {
    const baseConsumption = {
        'ALL': 2.5,
        'LIGHTS': 0.5,
        'THERMOSTAT': 1.0,
        'APPLIANCES': 1.0
    };
    const consumption = (baseConsumption[deviceType] || 1.0) * hours;
    const cost = consumption * 0.12; // $0.12 per kWh
    const message = `⚡ Energy usage for ${deviceType}: ${consumption.toFixed(2)} kWh ($${cost.toFixed(2)}) over ${hours} hour(s)`;
    showResult(message, 'success');
    return { deviceType, hours, consumption, cost };
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function getCurrentTime(type) {
    const now = new Date();
    if (type === 'HOUR') {
        return now.getHours();
    } else if (type === 'MINUTE') {
        return now.getMinutes();
    } else if (type === 'FULL') {
        return `${now.getHours()}:${now.getMinutes()}`;
    }
    return now.getHours();
}

function getTemperature() {
    // Simulate temperature reading (20-25°C)
    const temp = 20 + Math.random() * 5;
    return Math.round(temp * 10) / 10;
}

function isLightOn(room) {
    // Simulate light state
    return Math.random() > 0.5;
}

function getEnergyUsage() {
    // Simulate current energy usage (0.5-3.0 kWh)
    return Math.round((0.5 + Math.random() * 2.5) * 100) / 100;
}

// Display results
function showResult(message, type = 'success') {
    const timestamp = new Date().toLocaleTimeString();
    results.push({
        message,
        type,
        timestamp
    });
    updateResultsDisplay();
}

function updateResultsDisplay() {
    const resultsDisplay = document.getElementById('resultsDisplay');
    
    if (results.length === 0) {
        resultsDisplay.innerHTML = '<p class="placeholder">Results will appear here after running code...</p>';
        return;
    }

    resultsDisplay.innerHTML = results.map(result => `
        <div class="result-item ${result.type}">
            <div class="timestamp">${result.timestamp}</div>
            <div class="message">${result.message}</div>
        </div>
    `).join('');

    // Scroll to bottom
    resultsDisplay.scrollTop = resultsDisplay.scrollHeight;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
