/**
 * Yard Strategy Manager Logic
 */

// Initial Data Configuration
const INITIAL_DATA = [
    // Series 08
    { id: '08A', series: '08', rows: 6, bays: 27, teu: 810, allocations: [{ start: 1, end: 27, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '08B', series: '08', rows: 6, bays: 26, teu: 780, allocations: [{ start: 1, end: 26, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '08C', series: '08', rows: 6, bays: 25, teu: 750, allocations: [{ start: 1, end: 25, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '08D', series: '08', rows: 6, bays: 26, teu: 780, allocations: [{ start: 1, end: 26, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    {
        id: '08E', series: '08', rows: 6, bays: 27, teu: 810, allocations: [
            { start: 1, end: 18, type: 'EMPTY_MSC', label: 'EMPTY MSC', color: '#fef08a' },
            { start: 19, end: 27, type: 'EMPTY_CMA', label: 'EMPTY CMA/APL', color: '#c084fc' }
        ]
    },
    {
        id: '08F', series: '08', rows: 6, bays: 28, teu: 840, allocations: [
            { start: 1, end: 18, type: 'EMPTY_MSC', label: 'EMPTY MSC', color: '#fef08a' },
            { start: 19, end: 28, type: 'EMPTY_CMA', label: 'EMPTY CMA/APL', color: '#c084fc' }
        ]
    },
    {
        id: '08G', series: '08', rows: 6, bays: 29, teu: 870, allocations: [
            { start: 1, end: 19, type: 'EMPTY_MSC', label: 'EMPTY MSC', color: '#fef08a' },
            { start: 20, end: 29, type: 'EMPTY_CMA', label: 'EMPTY CMA/APL', color: '#c084fc' }
        ]
    },
    {
        id: '08H', series: '08', rows: 6, bays: 29, teu: 870, allocations: [
            { start: 1, end: 19, type: 'EMPTY_MSC', label: 'EMPTY MSC', color: '#fef08a' },
            { start: 20, end: 29, type: 'EMPTY_CMA', label: 'EMPTY CMA/APL', color: '#c084fc' }
        ]
    },
    { id: '08J', series: '08', rows: 6, bays: 29, teu: 870, allocations: [{ start: 1, end: 29, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },
    { id: '08K', series: '08', rows: 6, bays: 29, teu: 870, allocations: [{ start: 1, end: 29, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },
    {
        id: '08L', series: '08', rows: 6, bays: 47, teu: 576, allocations: [
            { start: 1, end: 8, type: 'SUBSTATION', label: 'SUBSTATION', color: '#c2410c' },
            { start: 9, end: 28, type: 'REEFER', label: '84 GS/168 plugs', color: '#fcd34d' },
            { start: 29, end: 47, type: 'RTG', label: 'RTG MAINTAINING', color: '#ef4444' }
        ]
    },
    { id: '08M', series: '08', rows: 6, bays: 29, teu: 870, allocations: [{ start: 1, end: 29, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },
    { id: '08N', series: '08', rows: 6, bays: 29, teu: 870, allocations: [{ start: 1, end: 29, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },

    // Series 07
    { id: '07A', series: '07', rows: 6, bays: 19, teu: 570, allocations: [{ start: 1, end: 19, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '07B', series: '07', rows: 6, bays: 19, teu: 570, allocations: [{ start: 1, end: 19, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '07C', series: '07', rows: 6, bays: 19, teu: 570, allocations: [{ start: 1, end: 19, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    { id: '07D', series: '07', rows: 6, bays: 19, teu: 570, allocations: [{ start: 1, end: 19, type: 'IMPORT', label: 'IMPORT', color: '#67e8f9' }] },
    {
        id: '07E', series: '07', rows: 6, bays: 19, teu: 570, allocations: [
            { start: 1, end: 10, type: 'EMPTY_PIL', label: 'EMPTY PIL', color: '#f472b6' },
            { start: 11, end: 19, type: 'SMALL_LINES', label: 'small lines', color: '#cbd5e1' }
        ]
    },
    {
        id: '07F', series: '07', rows: 6, bays: 19, teu: 570, allocations: [
            { start: 1, end: 10, type: 'EMPTY_PIL', label: 'EMPTY PIL', color: '#f472b6' },
            { start: 11, end: 19, type: 'SMALL_LINES', label: 'small lines', color: '#cbd5e1' }
        ]
    },
    {
        id: '07G', series: '07', rows: 6, bays: 31, teu: 930, allocations: [
            { start: 1, end: 15, type: 'EMPTY_PIL', label: 'EMPTY PIL', color: '#f472b6' },
            { start: 16, end: 31, type: 'SMALL_LINES', label: 'small lines', color: '#cbd5e1' }
        ]
    },
    {
        id: '07H', series: '07', rows: 6, bays: 31, teu: 930, allocations: [
            { start: 1, end: 15, type: 'EMPTY_PIL', label: 'EMPTY PIL', color: '#f472b6' },
            { start: 16, end: 31, type: 'SMALL_LINES', label: 'small lines', color: '#cbd5e1' }
        ]
    },
    { id: '07J', series: '07', rows: 6, bays: 31, teu: 930, allocations: [{ start: 1, end: 31, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },
    {
        id: '07K', series: '07', rows: 6, bays: 31, teu: 930, allocations: [
            { start: 1, end: 8, type: 'EMPTY_PIL', label: 'EMPTY PIL', color: '#f472b6' },
            { start: 9, end: 16, type: 'EMPTY_MSC', label: 'EMPTY MSC', color: '#fef08a' },
            { start: 17, end: 24, type: 'EMPTY_CMA', label: 'EMPTY CMA/APL', color: '#c084fc' },
            { start: 25, end: 31, type: 'EMPTY_UFC', label: 'EMPTY UFC', color: '#4ade80' }
        ]
    },
    {
        id: '07L', series: '07', rows: 6, bays: 31, teu: 930, allocations: [
            { start: 1, end: 16, type: 'RTG', label: 'RTG PARKING', color: '#ef4444' },
            { start: 17, end: 31, type: 'FULL_LONGSTAY', label: 'FULL LONGSTAY', color: '#67e8f9' }
        ]
    },
    {
        id: '07M', series: '07', rows: 6, bays: 31, teu: 930, allocations: [
            { start: 1, end: 8, type: 'DAMAGE_EMPTY', label: 'DAMAGE EMPTY', color: '#cbd5e1' },
            { start: 9, end: 16, type: 'DAMAGE_IMPORT', label: 'DAMAGE IMPORT', color: '#67e8f9' },
            { start: 17, end: 24, type: 'OOG_IMPORT', label: 'OOG IMPORT', color: '#67e8f9' },
            { start: 25, end: 31, type: 'IMDG_IMPORT', label: 'IMDG IMPORT', color: '#67e8f9' }
        ]
    },
    { id: '07N', series: '07', rows: 6, bays: 31, teu: 930, allocations: [{ start: 1, end: 31, type: 'RESERVE', label: 'RESERVE', color: '#4ade80' }] },
];

// State Management
let yardData = [];
let currentEditingId = null;

// DOM Elements
const grid08 = document.getElementById('grid-08');
const grid07 = document.getElementById('grid-07');
const modal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const saveBtn = document.getElementById('save-btn');
const resetBtn = document.getElementById('reset-btn');
const closeBtns = document.querySelectorAll('.close-btn');

// Initialization
function init() {
    loadData();
    renderMap();
    updateStats();
    setupEventListeners();
}

// Data Handling
function loadData() {
    const stored = localStorage.getItem('yardData_v2');
    if (stored) {
        yardData = JSON.parse(stored);
        document.getElementById('last-updated-time').textContent = new Date().toLocaleTimeString();
    } else {
        yardData = JSON.parse(JSON.stringify(INITIAL_DATA));
    }
}

function saveData() {
    localStorage.setItem('yardData_v2', JSON.stringify(yardData));
    document.getElementById('last-updated-time').textContent = new Date().toLocaleTimeString();
    renderMap();
    updateStats();
}

function resetData() {
    if (confirm('Are you sure you want to reset all changes to default?')) {
        localStorage.removeItem('yardData_v2');
        loadData();
        renderMap();
        updateStats();
    }
}

// Rendering
function renderMap() {
    grid08.innerHTML = '';
    grid07.innerHTML = '';

    yardData.forEach(block => {
        // Main Wrapper (Flex Row)
        const wrapper = document.createElement('div');
        wrapper.className = 'yard-block-wrapper';

        // 1. Left: Row Indicators (A-F)
        const rowInd = document.createElement('div');
        rowInd.className = 'row-indicators';
        ['F', 'E', 'D', 'C', 'B', 'A'].forEach(r => {
            const rEl = document.createElement('div');
            rEl.textContent = r;
            rowInd.appendChild(rEl);
        });
        wrapper.appendChild(rowInd);

        // 2. Middle: Content (Ruler + Block)
        const content = document.createElement('div');
        content.className = 'block-content';

        // Bay Ruler
        const ruler = document.createElement('div');
        ruler.className = 'bay-ruler';
        const maxBay = block.bays;

        // Generate ticks: Odd numbers (01, 03, 05...)
        for (let i = 1; i <= maxBay; i += 2) {
            const tick = document.createElement('div');
            tick.className = 'bay-tick';
            tick.textContent = i.toString().padStart(2, '0');

            const pct = ((i - 1) / maxBay) * 100;
            tick.style.left = `${pct}%`;

            ruler.appendChild(tick);
        }
        content.appendChild(ruler);

        // Block Strip
        const blockEl = document.createElement('div');
        blockEl.className = 'yard-block-horizontal';
        blockEl.dataset.id = block.id;
        blockEl.addEventListener('click', () => openEditModal(block.id));

        // Render Allocations
        block.allocations.forEach(alloc => {
            const segment = document.createElement('div');
            segment.className = 'allocation-segment';

            const totalBays = block.bays;
            const leftPct = ((alloc.start - 1) / totalBays) * 100;
            const widthPct = ((alloc.end - alloc.start + 1) / totalBays) * 100;

            segment.style.left = `${leftPct}%`;
            segment.style.width = `${widthPct}%`;
            segment.style.position = 'absolute';
            segment.style.backgroundColor = alloc.color;
            segment.title = `${alloc.label} (Bays ${alloc.start}-${alloc.end})`;

            segment.innerHTML = `<span>${alloc.label}</span>`;

            blockEl.appendChild(segment);
        });

        content.appendChild(blockEl);
        wrapper.appendChild(content);

        // 3. Right: Block ID
        const idLabel = document.createElement('div');
        idLabel.className = 'block-label-right';
        idLabel.textContent = block.id;
        idLabel.style.backgroundColor = '#fdba74';
        wrapper.appendChild(idLabel);

        if (block.series === '08') {
            grid08.appendChild(wrapper);
        } else {
            grid07.appendChild(wrapper);
        }
    });
}

// Stats
function updateStats() {
    const stats = {
        'IMPORT': 0,
        'EMPTY': 0,
        'REEFER': 0,
        'RESERVE': 0,
        'OTHER': 0
    };

    let totalCapacity = 0;

    yardData.forEach(block => {
        const teuPerBay = block.teu / block.bays;

        block.allocations.forEach(alloc => {
            const bays = alloc.end - alloc.start + 1;
            const capacity = Math.round(bays * teuPerBay);
            totalCapacity += capacity;

            if (alloc.type.includes('IMPORT')) stats['IMPORT'] += capacity;
            else if (alloc.type.includes('EMPTY')) stats['EMPTY'] += capacity;
            else if (alloc.type.includes('REEFER')) stats['REEFER'] += capacity;
            else if (alloc.type.includes('RESERVE')) stats['RESERVE'] += capacity;
            else stats['OTHER'] += capacity;
        });
    });

    document.getElementById('total-teu').textContent = totalCapacity.toLocaleString();

    const allocated = totalCapacity - stats['RESERVE'];
    const utilPercent = Math.round((allocated / totalCapacity) * 100);
    document.getElementById('utilization').innerHTML = `
        <div style="font-size: 1.5rem; font-weight: 700;">${utilPercent}%</div>
        <div style="font-size: 0.8rem; margin-top: 0.5rem;">
            Import: ${stats['IMPORT'].toLocaleString()}<br>
            Empty: ${stats['EMPTY'].toLocaleString()}<br>
            Reefer: ${stats['REEFER'].toLocaleString()}
        </div>
    `;
}

// Modal Logic
function openEditModal(id) {
    currentEditingId = id;
    const block = yardData.find(b => b.id === id);
    if (!block) return;

    document.getElementById('modal-title').textContent = `Edit Block ${block.id}`;

    const form = document.getElementById('edit-form');
    form.innerHTML = '';

    const list = document.createElement('div');
    list.className = 'allocations-list';

    block.allocations.forEach((alloc, index) => {
        const item = document.createElement('div');
        item.className = 'allocation-item';
        item.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                <label style="font-size: 0.7rem; color: #64748b;">Start Bay</label>
                <input type="number" class="edit-start" value="${alloc.start}" min="1" max="${block.bays}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                <label style="font-size: 0.7rem; color: #64748b;">End Bay</label>
                <input type="number" class="edit-end" value="${alloc.end}" min="1" max="${block.bays}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                <label style="font-size: 0.7rem; color: #64748b;">Label</label>
                <input type="text" class="edit-label" value="${alloc.label}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.25rem; align-items: center;">
                <label style="font-size: 0.7rem; color: #64748b;">Color</label>
                <input type="color" class="edit-color" value="${alloc.color}" style="width: 100%; height: 35px; cursor: pointer; border-radius: 4px;">
            </div>
        `;
        list.appendChild(item);
    });

    form.appendChild(list);

    const note = document.createElement('div');
    note.style.marginTop = '1rem';
    note.style.fontSize = '0.8rem';
    note.style.color = '#64748b';
    note.innerHTML = '<strong>Tip:</strong> Click on any allocation above to edit its bay range, label, and color.';
    form.appendChild(note);

    modal.classList.remove('hidden');
}

function closeEditModal() {
    modal.classList.add('hidden');
    currentEditingId = null;
}

function handleSave() {
    if (!currentEditingId) return;

    const blockIndex = yardData.findIndex(b => b.id === currentEditingId);
    if (blockIndex === -1) return;

    const inputs = document.querySelectorAll('.allocation-item');
    const newAllocations = [];

    inputs.forEach(item => {
        newAllocations.push({
            start: parseInt(item.querySelector('.edit-start').value),
            end: parseInt(item.querySelector('.edit-end').value),
            label: item.querySelector('.edit-label').value,
            color: item.querySelector('.edit-color').value,
            type: 'CUSTOM'
        });
    });

    newAllocations.sort((a, b) => a.start - b.start);

    yardData[blockIndex].allocations = newAllocations;

    saveData();
    closeEditModal();
}

function setupEventListeners() {
    saveBtn.addEventListener('click', handleSave);
    resetBtn.addEventListener('click', resetData);

    closeBtns.forEach(btn => btn.addEventListener('click', closeEditModal));

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeEditModal();
    });
}

init();
