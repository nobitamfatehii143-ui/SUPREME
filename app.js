// ==========================================================================
// VVIP TOTAL APP ENGINE - CORE TRANSACTION & DISPATCH MANAGEMENT MATRIX
// ==========================================================================

// Global Cache State Threads & Memory Streams Pipeline
let globalOrderStreamRegistry = [];
let dropdownNode = null;

// CENTRAL CORE ENGINE INITIALIZATION LIFE CYCLE LIFECYCLE
document.addEventListener('DOMContentLoaded', () => {
    // Synchronize global variables pointers safely
    dropdownNode = document.getElementById('originNodeContainer');
    
    // Fire structural automation setup systems scripts
    generateDynamicDropdownOptions();
    initializeChipModifierListeners();
    initializeQRGeneratorSystem();
    parseUrlParametersForGuestSession();
});

// MODULE 1: INJECT SELECT OPTIONS LIST ARRAYS (TABLES 1-50 & ROOMS 101-120)
function generateDynamicDropdownOptions() {
    if (!dropdownNode) return;
    dropdownNode.innerHTML = "";
    
    for (let i = 1; i <= 50; i++) {
        let opt = document.createElement('option');
        opt.value = `Table_${i}`;
        opt.innerText = `🍽️ Table ${i}`;
        dropdownNode.appendChild(opt);
    }
    for (let i = 101; i <= 120; i++) {
        let opt = document.createElement('option');
        opt.value = `Room_${i}`;
        opt.innerText = `🏢 Room ${i} (VVIP Suite)`;
        dropdownNode.appendChild(opt);
    }
}

// MODULE 2: GUEST MODIFIER ACTIVE CHIPS STYLING TOGGLE
function initializeChipModifierListeners() {
    const structuralChips = document.querySelectorAll('.flat-chip');
    structuralChips.forEach(chip => {
        chip.addEventListener('click', function() {
            this.classList.toggle('active-chip');
        });
    });
}

// MODULE 3: PAYLOAD TRANSACTION PACKET CAPTURE & RECEPTION DATA STREAM ROUTE
function executeDataDispatch(itemName, category, price) {
    let originNode = "Table_1";
    if (dropdownNode && dropdownNode.value) {
        originNode = dropdownNode.value;
    }
    
    const customRemark = document.getElementById('customGuestRemark');
    const activeChips = Array.from(document.querySelectorAll('.active-chip')).map(chip => chip.innerText);
    
    let tagsBlock = activeChips.length > 0 ? `[Tags: ${activeChips.join(', ')}] ` : "";
    let descriptionPayload = `${tagsBlock}${customRemark ? customRemark.value.trim() : ""}`;
    
    if(!descriptionPayload.replace(tagsBlock, "").trim()) {
        descriptionPayload = "Standard Specifications Expected";
    }

    const orderPacket = {
        id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
        source: originNode,
        item: itemName,
        dept: category.toUpperCase(),
        price: price,
        details: descriptionPayload,
        timestamp: new Date().toLocaleTimeString(),
        status: "ROUTED"
    };

    globalOrderStreamRegistry.push(orderPacket);

    alert(`🚀 PIPELINE SUCCESSFUL!\nNode Context: ${originNode.replace('_', ' ')} verified.\nOrder [${itemName}] injected successfully into ${category} dispatch stream!`);
    
    renderSystemPipelines();

    if(customRemark) customRemark.value = "";
    document.querySelectorAll('.active-chip').forEach(chip => chip.classList.remove('active-chip'));
}

// MODULE 4: DYNAMIC FLOW RENDERING SYSTEM PIPELINES (RECEPTION & DEPT MULTI-SYNC)
function renderSystemPipelines() {
    const logsStreamBoard = document.getElementById('globalLogsStream');
    const kitchenBoard = document.getElementById('kitchenList');
    const barBoard = document.getElementById('barList');
    const hkBoard = document.getElementById('hkList');
    
    const recBadge = document.getElementById('receptionCountBadge');
    const kitBadge = document.getElementById('kitchenBadge');
    const barBadge = document.getElementById('barBadge');
    const hkBadge = document.getElementById('hkBadge');

    if(logsStreamBoard) logsStreamBoard.innerHTML = "";
    if(kitchenBoard) kitchenBoard.innerHTML = "";
    if(barBoard) barBoard.innerHTML = "";
    if(hkBoard) hkBoard.innerHTML = "";

    if (recBadge) recBadge.innerText = `${globalOrderStreamRegistry.length} ORDERS`;

    if (globalOrderStreamRegistry.length === 0) {
        if(logsStreamBoard) logsStreamBoard.innerHTML = `<div class="empty-dept" style="color: #8C8C96; text-align: center; padding: 30px 0; font-style: italic;">No live transactions passing through pipeline. Waiting for Guest QR scan...</div>`;
        if(kitchenBoard) kitchenBoard.innerHTML = '<div class="empty-dept">Waiting...</div>';
        if(barBoard) barBoard.innerHTML = '<div class="empty-dept">Waiting...</div>';
        if(hkBoard) hkBoard.innerHTML = '<div class="empty-dept">Waiting...</div>';
        if(kitBadge) kitBadge.innerText = '(0)';
        if(barBadge) barBadge.innerText = '(0)';
        if(hkBadge) hkBadge.innerText = '(0)';
        return;
    }

    let kitchenCount = 0, barCount = 0, housekeepingCount = 0;

    globalOrderStreamRegistry.forEach(order => {
        const humanSource = order.source.replace('_', ' ');
        
        const dynamicCardLayoutHtml = `
            <div style="background:#1A1A24; padding:14px; border-left:3px solid #FFB300; border-radius:3px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); margin-bottom:10px; width:100%; text-align:left; clear:both;">
                <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:800; letter-spacing:0.5px; margin-bottom:4px;">
                    <span style="color:#FFB300;">${order.id} - ${humanSource.toUpperCase()}</span>
                    <span style="color:#FFF; background:rgba(255,255,255,0.05); padding:2px 8px; border-radius:10px;">Rs. ${order.price}</span>
                </div>
                <div style="font-size:0.95rem; font-weight:700; color:#FFF; margin:6px 0;">${order.item}</div>
                <div style="font-size:0.75rem; color:#A4A4AF; background:#0F0F14; padding:6px 10px; border-radius:2px; font-style:italic;">${order.details}</div>
                <div style="text-align:right; font-size:0.65rem; color:#666; margin-top:6px; font-weight:bold;">🕒 RECEIVED: ${order.timestamp}</div>
            </div>
        `;

        if (logsStreamBoard) {
            logsStreamBoard.insertAdjacentHTML('beforeend', dynamicCardLayoutHtml);
        }

        if (order.dept === "KITCHEN" && kitchenBoard) {
            kitchenBoard.insertAdjacentHTML('beforeend', dynamicCardLayoutHtml);
            kitchenCount++;
        } else if (order.dept === "BAR" && barBoard) {
            barBoard.insertAdjacentHTML('beforeend', dynamicCardLayoutHtml);
            barCount++;
        } else if (order.dept === "HOUSEKEEPING" && hkBoard) {
            hkBoard.insertAdjacentHTML('beforeend', dynamicCardLayoutHtml);
            housekeepingCount++;
        }
    });

    if(kitchenBoard && kitchenCount === 0) kitchenBoard.innerHTML = '<div class="empty-dept">No active kitchen orders...</div>';
    if(barBoard && barCount === 0) barBoard.innerHTML = '<div class="empty-dept">No bar queues processing...</div>';
    if(hkBoard && housekeepingCount === 0) hkBoard.innerHTML = '<div class="empty-dept">No cleanup requests pending...</div>';

    if(kitBadge) kitBadge.innerText = `(${kitchenCount})`;
    if(barBadge) barBadge.innerText = `(${barCount})`;
    if(hkBadge) hkBadge.innerText = `(${housekeepingCount})`;
}

// MODULE 5: STICKER GENERATOR DRIVER LOOP CONTROL
function initializeQRGeneratorSystem() {
    const nodeSelect = document.getElementById('qrTargetNodeSelect');
    const qrDisplayContainer = document.getElementById('qrcode');
    
    if(!nodeSelect || !qrDisplayContainer) return;

    if(nodeSelect.options.length <= 1) {
        nodeSelect.innerHTML = `<option value="" disabled selected>-- Choose Target Table/Room --</option>`;
        for (let i = 1; i <= 50; i++) {
            nodeSelect.innerHTML += `<option value="Table_${i}">🍽️ Table ${i}</option>`;
        }
        for (let i = 101; i <= 120; i++) {
            nodeSelect.innerHTML += `<option value="Room_${i}">🏢 Room ${i} (VVIP Suite)</option>`;
        }
    }

    nodeSelect.addEventListener('change', function() {
        const selectedNode = this.value;
        if(!selectedNode) return;

        qrDisplayContainer.innerHTML = "";

        const protocolBase = window.location.origin === "null" || window.location.protocol === "file:" 
            ? window.location.href.split('?')[0] 
            : window.location.origin + window.location.pathname;
            
        const secureTargetURL = `${protocolBase}?role=guest&source=${selectedNode}`;

        try {
            new QRCode(qrDisplayContainer, {
                text: secureTargetURL,
                width: 180,
                height: 180,
                colorDark : "#000000",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
        } catch (err) {
            console.error("QR Module crashed: ", err);
            qrDisplayContainer.innerHTML = `<p style="color:#D32F2F; font-size:11px; font-weight:700; padding-top:70px;">Engine Crash: Restart Page</p>`;
        }
    });
}

// MODULE 6: SCAN AUTOLOAD PARSER URL SCANNER ROUTE
function parseUrlParametersForGuestSession() {
    const urlSearchContextParams = new URLSearchParams(window.location.search);
    const sessionRole = urlSearchContextParams.get('role');
    const networkSourceNode = urlSearchContextParams.get('source');

    if (sessionRole === 'guest' && networkSourceNode) {
        switchActiveView('guestViewSection');

        if (dropdownNode) {
            dropdownNode.value = networkSourceNode;
            dropdownNode.style.pointerEvents = 'none';
            dropdownNode.style.opacity = '0.7';
        }

        const warningLockoutStatusText = document.getElementById('manualBypassWarningText');
        const statusBarHeaderLayoutLine = document.querySelector('.node-routing-bar');

        if(warningLockoutStatusText) {
            warningLockoutStatusText.innerHTML = `🟢 SECURE DIGITAL ATTACHMENT: AUTHENTICATED ON [ ${networkSourceNode.toUpperCase().replace('_', ' ')} ]`;
            warningLockoutStatusText.style.color = "#2E7D32";
            if(statusBarHeaderLayoutLine) {
                statusBarHeaderLayoutLine.style.borderLeftColor = "#2E7D32";
            }
        }
    }
}

// MODULE 7: ACCURATE ROLE ROUTER MATRIX GATEWAY LOGIN (FIXED INTERFACE PASSWORDS)
function routeAccessProtocol(event) {
    event.preventDefault();
    const inputKey = document.getElementById('gateKey').value.trim();
    const systemLockState = localStorage.getItem('lockoutActiveByMrG') === 'true';

    // 1. ADVANCED SOVEREIGN MASTER OVERRIDE KEY (CRITICAL STRING MATCH FIX)
    if (inputKey === "MR.G777") {
        alert("⚙️ SYSTEM MATRIX OVERRIDE: Opening Mr. G's Sovereign Control Module Layer.");
        const godConsole = document.getElementById('mrgGodConsolePod');
        if(godConsole) godConsole.style.display = 'block';
        
        const dashTitle = document.getElementById('dashTitleText');
        if(dashTitle) dashTitle.innerText = "MR. G'S IMMUTABLE CORE MASTER TERMINAL";
        
        switchActiveView('ownerViewSection');
        
    // 2. MAIN ADMIN / OWNER LEVEL PASS-KEY MODULE
    } else if (inputKey === "admin") {
        if (systemLockState) {
            alert("🚨 SYSTEM HARD LOCKED! Operations suspended by Mr. G.");
        } else {
            const godConsole = document.getElementById('mrgGodConsolePod');
            if(godConsole) godConsole.style.display = 'none';
            
            const dashTitle = document.getElementById('dashTitleText');
            if(dashTitle) dashTitle.innerText = "Supreme Owner Control Panel";
            
            alert("💼 ACCESS GRANTED: Loading Owner Operational Control Hub.");
            switchActiveView('ownerViewSection');
        }
    } else {
        alert("❌ AUTHENTICATION FAIL: Invalid Access Key Code Configuration!");
    }
}

// MODULE 8: SCREEN VIEW DISPLAY LAYER CONTROLLER SWITCHER
function switchActiveView(viewId) {
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active-view');
    });
    const targetSection = document.getElementById(viewId);
    if(targetSection) {
        targetSection.classList.add('active-view');
    }
    window.scrollTo(0,0);
    
    if (viewId === 'ownerViewSection') {
        renderSystemPipelines();
    }
}

// MODULE 9: DIRECT GUEST BYPASS ENGINE (NO PASSWORD ROUTE EXECUTOR)
function directGuestBypassEngine() {
    const systemLockState = localStorage.getItem('lockoutActiveByMrG') === 'true';
    if (systemLockState) {
        alert("🚨 Service Temporarily Unavailable. Suspended by Mr. G.");
        return;
    }
    console.log("Direct bypass routing thread activated...");
    alert("📱 LOADING INTERACTIVE GUEST APP SCREEN: Fetching self-service dashboard interface.");
    switchActiveView('guestViewSection');
}

function bypassViewToGuest() {
    const modal = document.getElementById('qrGeneratorModal');
    if(modal) modal.style.display = 'flex';
}

// UI Modals Handlers Elements Control
function closeQRModal() {
    const modal = document.getElementById('qrGeneratorModal');
    if(modal) modal.style.display = 'none';
}

function resetToGateway() {
    if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    const gateKeyInput = document.getElementById('gateKey');
    if(gateKeyInput) gateKeyInput.value = "";
    switchActiveView('authViewSection');
}

function triggerSystemLockout(lockState) {
    localStorage.setItem('lockoutActiveByMrG', lockState.toString());
    if (lockState) {
        alert("🛑 OPERATIONAL HALT: System frozen successfully.");
        resetToGateway();
    } else {
        alert("✅ RENEWAL VALIDATED: System lease metrics restored.");
    }
}