const titleScreen = document.getElementById('titleScreen');
const menuPanel = document.getElementById('menu');
const topClock = document.getElementById('topClock');
const modeTag = document.getElementById('modeTag');
const statusBox = document.getElementById('status');
const moneyBox = document.getElementById('moneyBox');
const depotBtn = document.getElementById('depotBtn');
const depotStatus = document.getElementById('depotStatus');

const openFleetBtn = document.getElementById('openFleetBtn');
const closeFleetBtn = document.getElementById('closeFleetBtn');
const fleetModal = document.getElementById('fleetModal');
const tabOwnedBtn = document.getElementById('tabOwnedBtn');
const tabBuyBtn = document.getElementById('tabBuyBtn');
const tabUsedBtn = document.getElementById('tabUsedBtn');
const tabRivalLeaseBtn = document.getElementById('tabRivalLeaseBtn');

const tabOwnedPanel = document.getElementById('tabOwnedPanel');
const tabBuyPanel = document.getElementById('tabBuyPanel');
const tabUsedPanel = document.getElementById('tabUsedPanel');
const tabRivalLeasePanel = document.getElementById('tabRivalLeasePanel');

const ownedFleetGrid = document.getElementById('ownedFleetGrid');
const dealerGrid = document.getElementById('dealerGrid');
const usedGrid = document.getElementById('usedGrid');
const rivalLeaseGrid = document.getElementById('rivalLeaseGrid');
const ownedCountTab = document.getElementById('ownedCountTab');
const ownedBadge = document.getElementById('ownedBadge');

const toggleHeatBtn = document.getElementById('toggleHeatBtn');
const togglePoiBtn = document.getElementById('togglePoiBtn');

const openStatsBtn = document.getElementById('openStatsBtn');
const closeStatsBtn = document.getElementById('closeStatsBtn');
const statsModal = document.getElementById('statsModal');
const statsTableBody = document.getElementById('statsTableBody');

const rivalModal = document.getElementById('rivalModal');
const closeRivalBtn = document.getElementById('closeRivalBtn');
const rivalModalTitle = document.getElementById('rivalModalTitle');
const rivalModalBody = document.getElementById('rivalModalBody');

const newBtn = document.getElementById('newBtn');
const undoBtn = document.getElementById('undoBtn');
const finBtn = document.getElementById('finBtn');
const rList = document.getElementById('rList');
const fareSlider = document.getElementById('fareSlider');
const routeTypeSelect = document.getElementById('routeType');
const routeShapeSelect = document.getElementById('routeShape');
const routeHeadwaySelect = document.getElementById('routeHeadway');
const clockTime = document.getElementById('clockTime');
const clockPeriod = document.getElementById('clockPeriod');

const ROUTE_SETUP_COST = 2000;
const DEPOT_COST = 10000;

const ROUTE_TYPES = {
  local:   { label: 'Local',   speed: 1, fareMult: 1.0, dash: null },
  express: { label: 'Express', speed: 2, fareMult: 1.5, dash: new Array(2, 2) },
  night:   { label: 'Night',   speed: 1, fareMult: 2.0, dash: new Array(4, 2) }
};

const BUS_CATALOG = [
  { key: 'mb1', mfg: 'Mercedes-Benz', cat: 'mini',   name: 'Sprinter City 45',     cap: 16, cost: 2600,  runCost: 0.16, size: 22, fareBonus: 1.02 },
  { key: 'mb2', mfg: 'Mercedes-Benz', cat: 'small',  name: 'Sprinter City 75',     cap: 22, cost: 4100,  runCost: 0.24, size: 24, fareBonus: 1.04 },
  { key: 'mb3', mfg: 'Mercedes-Benz', cat: 'medium', name: 'Citaro K Compact',     cap: 40, cost: 6800,  runCost: 0.38, size: 26, fareBonus: 1.08 },
  { key: 'mb4', mfg: 'Mercedes-Benz', cat: 'medium', name: 'eCitaro Electric',     cap: 40, cost: 8500,  runCost: 0.26, size: 26, fareBonus: 1.14 },
  { key: 'mb5', mfg: 'Mercedes-Benz', cat: 'dd',     name: 'OC500LE Double-Deck',  cap: 80, cost: 10200, runCost: 0.62, size: 30, fareBonus: 1.18 },
  { key: 'wb1', mfg: 'Wrightbus',     cat: 'mini',   name: 'StreetAir Micro',      cap: 16, cost: 2400,  runCost: 0.14, size: 22, fareBonus: 1.00 },
  { key: 'wb2', mfg: 'Wrightbus',     cat: 'small',  name: 'StreetLite WF',        cap: 22, cost: 3900,  runCost: 0.22, size: 24, fareBonus: 1.02 },
  { key: 'wb3', mfg: 'Wrightbus',     cat: 'medium', name: 'StreetLite Max',       cap: 40, cost: 6300,  runCost: 0.36, size: 26, fareBonus: 1.05 },
  { key: 'wb4', mfg: 'Wrightbus',     cat: 'dd',     name: 'StreetDeck Ultroliner',cap: 80, cost: 9600,  runCost: 0.58, size: 30, fareBonus: 1.15 },
  { key: 'wb5', mfg: 'Wrightbus',     cat: 'dd',     name: 'StreetDeck Hydroliner',cap: 80, cost: 11800, runCost: 0.52, size: 30, fareBonus: 1.25 },
  { key: 'sc1', mfg: 'Scania',        cat: 'mini',   name: 'Citywide LF Mini',     cap: 16, cost: 2500,  runCost: 0.15, size: 22, fareBonus: 1.00 },
  { key: 'sc2', mfg: 'Scania',        cat: 'small',  name: 'OmniLink Short',       cap: 22, cost: 4000,  runCost: 0.25, size: 24, fareBonus: 1.03 },
  { key: 'sc3', mfg: 'Scania',        cat: 'medium', name: 'Citywide LE 12m',      cap: 40, cost: 6600,  runCost: 0.40, size: 26, fareBonus: 1.06 },
  { key: 'sc4', mfg: 'Scania',        cat: 'dd',     name: 'OmniCity DD',          cap: 80, cost: 9400,  runCost: 0.60, size: 30, fareBonus: 1.14 },
  { key: 'sc5', mfg: 'Scania',        cat: 'dd',     name: 'N250UD Enviro400CBG',  cap: 80, cost: 11000, runCost: 0.56, size: 30, fareBonus: 1.22 },
  { key: 'vo1', mfg: 'Volvo',         cat: 'mini',   name: '7900 Compact Mini',    cap: 16, cost: 2550,  runCost: 0.15, size: 22, fareBonus: 1.01 },
  { key: 'vo2', mfg: 'Volvo',         cat: 'small',  name: 'B5LH Short Hybrid',    cap: 22, cost: 4200,  runCost: 0.23, size: 24, fareBonus: 1.05 },
  { key: 'vo3', mfg: 'Volvo',         cat: 'medium', name: '7900 Electric',        cap: 40, cost: 8000,  runCost: 0.28, size: 26, fareBonus: 1.12 },
  { key: 'vo4', mfg: 'Volvo',         cat: 'dd',     name: 'B9TL Double-Decker',   cap: 80, cost: 9200,  runCost: 0.62, size: 30, fareBonus: 1.12 },
  { key: 'vo5', mfg: 'Volvo',         cat: 'dd',     name: 'BZL Electric DD',      cap: 80, cost: 12000, runCost: 0.50, size: 30, fareBonus: 1.26 }
];
const cdn = ['https:/', 'unpkg.com', 'maplibre-gl@4.7.1', 'dist'].join('/');
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = cdn + '/maplibre-gl.css';
document.head.appendChild(css);

const js = document.createElement('script');
js.src = cdn + '/maplibre-gl.js';
document.head.appendChild(js);

const peerScript = document.createElement('script');
peerScript.src = ['https:/', 'unpkg.com', 'peerjs@1.5.4', 'dist', 'peerjs.min.js'].join('/');
document.head.appendChild(peerScript);

let gameMode = 'career';
let netPeer = null, netConn = null, isHost = false;

const multiModal = document.getElementById('multiModal');
const multiStatus = document.getElementById('multiStatus');
const myRoomCode = document.getElementById('myRoomCode');
const joinCodeInput = document.getElementById('joinCodeInput');

document.getElementById('startCareerBtn').onclick = () => launchGame('career');
document.getElementById('startSandboxBtn').onclick = () => launchGame('sandbox');
document.getElementById('startMultiBtn').onclick = () => { multiModal.style.display = 'flex'; };
document.getElementById('closeMultiBtn').onclick = () => { multiModal.style.display = 'none'; };

document.getElementById('hostRoomBtn').onclick = () => {
  if (typeof Peer === 'undefined') return alert('Multiplayer library still loading, try again in 2 seconds!');
  const code = 'TYNE-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  myRoomCode.textContent = code;
  multiStatus.textContent = 'Waiting for rival player to join...';
  isHost = true;

  netPeer = new Peer(code);
  netPeer.on('connection', (conn) => {
    netConn = conn;
    multiStatus.textContent = 'Rival connected! Starting match...';
    setTimeout(() => {
      multiModal.style.display = 'none';
      launchGame('multiplayer');
    }, 800);
  });
};

document.getElementById('joinRoomBtn').onclick = () => {
  if (typeof Peer === 'undefined') return alert('Multiplayer library still loading, try again in 2 seconds!');
  const targetCode = joinCodeInput.value.trim().toUpperCase();
  if (!targetCode) return alert('Enter the host Room Code first!');
  multiStatus.textContent = 'Connecting to host...';
  isHost = false;

  netPeer = new Peer();
  netPeer.on('open', () => {
    netConn = netPeer.connect(targetCode);
    netConn.on('open', () => {
      multiStatus.textContent = 'Connected! Launching Tyneside map...';
      setTimeout(() => {
        multiModal.style.display = 'none';
        launchGame('multiplayer');
      }, 800);
    });
  });
};

function launchGame(selectedMode) {
  gameMode = selectedMode;
  titleScreen.style.display = 'none';
  menuPanel.style.display = 'block';
  topClock.style.display = 'block';
  modeTag.textContent = gameMode === 'sandbox' ? 'SANDBOX ∞' : (gameMode === 'multiplayer' ? 'PVP LIVE 🌐' : 'CAREER');
  if (typeof maplibregl !== 'undefined') initGame();
  else js.onload = initGame;
}

function generateUKPlate(isUsed) {
  const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const rLet = () => letters.at(Math.floor(Math.random() * letters.length));
  const pool = isUsed ? new Array('14', '65', '17', '68', '19') : new Array('23', '73', '24', '74', '25');
  const yr = pool.at(Math.floor(Math.random() * pool.length));
  return `N${rLet()}${yr} ${rLet()}${rLet()}${rLet()}`;
}
function initGame() {
  const map = new maplibregl.Map({
    container: 'map',
    style: ['https:/', 'tiles.openfreemap.org', 'styles', 'liberty'].join('/'),
    center: [-1.515, 54.974],
    zoom: 13.5
  });

  const colors = new Array('#2563eb', '#16a34a', '#9333ea', '#0891b2', '#db2777');
  let money = 50000, fare = 2.5, creating = false, placingDepot = false;
  let gameMinutes = 480, gameSpeed = 1, activeMfg = 'Mercedes-Benz', activeCat = 'all';
  let heatmapOn = false, poisOn = true;
  let depot = null, draft = new Array(), markers = new Array(), routes = new Array(), ownedBuses = new Array();
  let rivals = new Array(), poiList = new Array(), poiMarkers = new Array(), usedMarket = new Array();
  let rNum = 1, busNum = 1, stops = new Array();
  let peerDepotMarker = null, peerBusMarkers = new Map();

  if (gameMode === 'multiplayer' && netConn) {
    netConn.on('data', (msg) => {
      if (msg.type === 'depot') {
        if (peerDepotMarker) peerDepotMarker.remove();
        const el = document.createElement('div');
        el.className = 'pvp-depot';
        el.textContent = '🌐 RIVAL DEPOT';
        peerDepotMarker = new maplibregl.Marker({ element: el }).setLngLat([msg.lng, msg.lat]).addTo(map);
      } else if (msg.type === 'route_add') {
        const pid = 'pvp-' + msg.id;
        if (!map.getSource(pid)) {
          map.addSource(pid, { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: msg.path } } });
          map.addLayer({ id: pid + '-l', type: 'line', source: pid, paint: { 'line-color': '#7c3aed', 'line-width': 4, 'line-opacity': 0.75 } });
        }
      } else if (msg.type === 'route_del') {
        const pid = 'pvp-' + msg.id;
        if (map.getLayer(pid + '-l')) map.removeLayer(pid + '-l');
        if (map.getSource(pid)) map.removeSource(pid);
      } else if (msg.type === 'buses') {
        const seen = new Set();
        msg.list.forEach(pb => {
          seen.add(pb.id);
          let pm = peerBusMarkers.get(pb.id);
          if (!pm) {
            const el = document.createElement('div');
            el.className = 'badge';
            el.style.width = el.style.height = '24px';
            el.style.background = '#7c3aed';
            pm = new maplibregl.Marker({ element: el }).setLngLat(pb.pos).addTo(map);
            peerBusMarkers.set(pb.id, pm);
          }
          pm.setLngLat(pb.pos);
          pm.getElement().textContent = pb.txt;
        });
        peerBusMarkers.forEach((pm, id) => {
          if (!seen.has(id)) {
            pm.remove();
            peerBusMarkers.delete(id);
          }
        });
      }
    });
  }

  const updateMoneyDisplay = () => {
    if (gameMode === 'sandbox') {
      moneyBox.textContent = '£∞ (Unlimited)';
      moneyBox.style.color = '#059669';
    } else {
      moneyBox.textContent = '£' + Math.round(money).toLocaleString();
      moneyBox.style.color = money < 0 ? '#dc2626' : '#16a34a';
    }
  };
  updateMoneyDisplay();

  const canAfford = (cost) => gameMode === 'sandbox' || money >= cost;
  const spendOrEarn = (amount) => {
    if (gameMode === 'sandbox') return;
    money += amount;
    updateMoneyDisplay();
  };

  function generateUsedMarket() {
    usedMarket = new Array();
    for (let i = 0; i < 6; i++) {
      const base = BUS_CATALOG.at(Math.floor(Math.random() * BUS_CATALOG.length));
      const discount = 0.45 + (Math.random() * 0.12);
      usedMarket.push({
        uid: 'used-' + i,
        base,
        reg: generateUKPlate(true),
        cost: Math.round(base.cost * discount),
        runCost: +(base.runCost * 1.45).toFixed(2),
        condition: Math.floor(55 + Math.random() * 25)
      });
    }
  }
  generateUsedMarket();
  document.querySelectorAll('.spd-btn').forEach(btn => {
    btn.onclick = () => {
      gameSpeed = parseInt(btn.dataset.spd, 10);
      document.querySelectorAll('.spd-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
  });

  setInterval(() => {
    if (gameSpeed === 0) return;
    const prevMin = gameMinutes;
    gameMinutes = (gameMinutes + (5 * gameSpeed)) % 1440;

    if (gameMinutes < prevMin) {
      ownedBuses.forEach(b => {
        if (b.leaseType === 'leased_in') spendOrEarn(-b.dailyLease);
        if (b.leaseType === 'leased_out') spendOrEarn(b.dailyLease);
      });
    }

    const hrs = String(Math.floor(gameMinutes / 60)).padStart(2, '0');
    const mins = String(gameMinutes % 60).padStart(2, '0');
    const isNight = gameMinutes >= 1320 || gameMinutes < 360;

    clockTime.textContent = `${hrs}:${mins}`;
    clockPeriod.textContent = isNight ? 'NIGHT SHIFT 🌙' : 'DAY SHIFT ☀️';
    document.body.classList.toggle('night-mode', isNight);
  }, 1000);

  toggleHeatBtn.onclick = () => {
    heatmapOn = !heatmapOn;
    toggleHeatBtn.textContent = heatmapOn ? '🔥 Heatmap: ON' : '🔥 Heatmap: OFF';
    toggleHeatBtn.classList.toggle('active', heatmapOn);
    if (map.getLayer('demand-heat')) {
      map.setLayoutProperty('demand-heat', 'visibility', heatmapOn ? 'visible' : 'none');
    }
  };

  togglePoiBtn.onclick = () => {
    poisOn = !poisOn;
    togglePoiBtn.textContent = poisOn ? '🚉 POIs: ON' : '🚉 POIs: OFF';
    togglePoiBtn.classList.toggle('active', poisOn);
    poiMarkers.forEach(m => { m.getElement().style.display = poisOn ? 'block' : 'none'; });
  };

  function switchFleetTab(activeBtn, activePanel) {
    [tabOwnedBtn, tabBuyBtn, tabUsedBtn, tabRivalLeaseBtn].forEach(b => b.classList.remove('active'));
    [tabOwnedPanel, tabBuyPanel, tabUsedPanel, tabRivalLeasePanel].forEach(p => p.style.display = 'none');
    activeBtn.classList.add('active');
    activePanel.style.display = 'block';
    renderFleetModal();
  }

  openFleetBtn.onclick = () => { fleetModal.style.display = 'flex'; renderFleetModal(); };
  closeFleetBtn.onclick = () => { fleetModal.style.display = 'none'; };
  openStatsBtn.onclick = () => { statsModal.style.display = 'flex'; renderStatsModal(); };
  closeStatsBtn.onclick = () => { statsModal.style.display = 'none'; };
  closeRivalBtn.onclick = () => { rivalModal.style.display = 'none'; };

  tabOwnedBtn.onclick = () => switchFleetTab(tabOwnedBtn, tabOwnedPanel);
  tabBuyBtn.onclick = () => switchFleetTab(tabBuyBtn, tabBuyPanel);
  tabUsedBtn.onclick = () => switchFleetTab(tabUsedBtn, tabUsedPanel);
  tabRivalLeaseBtn.onclick = () => switchFleetTab(tabRivalLeaseBtn, tabRivalLeasePanel);

  document.querySelectorAll('.mfg-btn').forEach(btn => {
    btn.onclick = () => {
      activeMfg = btn.dataset.mfg;
      document.querySelectorAll('.mfg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDealer();
    };
  });

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.onclick = () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDealer();
    };
  });

  fareSlider.oninput = () => {
    fare = parseFloat(fareSlider.value);
    document.getElementById('fareVal').textContent = fare.toFixed(2);
    const dl = document.getElementById('demandLbl');
    dl.textContent = fare <= 2.5 ? 'High Demand' : fare <= 4 ? 'Normal Demand' : 'Low Demand';
    dl.style.color = fare <= 2.5 ? '#16a34a' : fare <= 4 ? '#d97706' : '#dc2626';
  };

  async function fetchOsrmPath(pointList) {
    const coords = pointList.map(x => x.at(0) + ',' + x.at(1)).join(';');
    const url = ['https:/', 'router.project-osrm.org', 'route', 'v1', 'driving', coords].join('/');
    const res = await fetch(url + '?overview=full&geometries=geojson');
    const data = await res.json();
    return data.routes.at(0).geometry.coordinates;
  }

  async function updateDraftPreview() {
    const src = map.getSource('draft-preview');
    if (!src) return;
    if (draft.length < 2) {
      src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: new Array() } });
      return;
    }
    const isCircular = routeShapeSelect.value === 'circular';
    const previewPts = isCircular && draft.length >= 3 ? [...draft, draft.at(0)] : draft;
    const rawCoords = previewPts.map(x => [x.lng, x.lat]);

    try {
      const roadPath = await fetchOsrmPath(rawCoords);
      src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: roadPath } });
    } catch (e) {
      src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: rawCoords } });
    }
  }

  routeShapeSelect.onchange = () => {
    if (creating) updateDraftPreview();
  };
  map.on('load', async () => {
    map.addSource('draft-preview', {
      type: 'geojson',
      data: { type: 'Feature', geometry: { type: 'LineString', coordinates: new Array() } }
    });
    map.addLayer({
      id: 'draft-preview-line',
      type: 'line',
      source: 'draft-preview',
      paint: { 'line-color': '#2563eb', 'line-width': 4, 'line-dasharray': new Array(2, 2), 'line-opacity': 0.85 }
    });

    const q = '[out:json][timeout:18];(node["highway"="bus_stop"](54.955,-1.560,54.995,-1.470);node["railway"="station"](54.955,-1.560,54.995,-1.470);node["amenity"~"school|hospital"](54.955,-1.560,54.995,-1.470);node["shop"="supermarket"](54.955,-1.560,54.995,-1.470););out body;';
    try {
      const url = ['https:/', 'overpass-api.de', 'api', 'interpreter'].join('/');
      const res = await fetch(url, { method: 'POST', body: q });
      const data = await res.json();

      data.elements.forEach((e, i) => {
        const tags = e.tags || {};
        if (tags.highway === 'bus_stop') {
          stops.push({
            id: e.id,
            name: tags.name || 'Stop #' + (i + 1),
            lng: e.lon,
            lat: e.lat,
            wait: Math.floor(Math.random() * 8) + 3,
            poiBoost: 1
          });
        } else {
          const icon = tags.railway === 'station' ? '🚉' : (tags.amenity === 'hospital' ? '🏥' : (tags.amenity === 'school' ? '🎓' : '🛒'));
          const label = tags.name ? `${icon} ${tags.name}` : `${icon} Hub`;
          poiList.push({ lng: e.lon, lat: e.lat, label });

          const pEl = document.createElement('div');
          pEl.className = 'poi-pin';
          pEl.textContent = label;
          poiMarkers.push(new maplibregl.Marker({ element: pEl }).setLngLat([e.lon, e.lat]).addTo(map));
        }
      });

      stops.forEach(st => {
        const nearPoi = poiList.some(p => Math.hypot(st.lng - p.lng, st.lat - p.lat) < 0.0022);
        if (nearPoi) {
          st.poiBoost = 2.5;
          st.wait += 8;
        }
      });

      drawStops();
      statusBox.textContent = `Loaded ${stops.length} stops & ${poiList.length} Stations/POIs! Build your Depot (£10k).`;
    } catch (e) {
      statusBox.textContent = 'Map ready! Place your Bus Depot (£10k) first.';
    }
    spawnAICompetitors();
  });

  function drawStops() {
    const gj = {
      type: 'FeatureCollection',
      features: stops.map(x => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [x.lng, x.lat] },
        properties: { w: String(x.wait), weight: Math.min(1, x.wait / 35) }
      }))
    };
    if (map.getSource('stops')) {
      map.getSource('stops').setData(gj);
      return;
    }
    map.addSource('stops', { type: 'geojson', data: gj });

    map.addLayer({
      id: 'demand-heat',
      type: 'heatmap',
      source: 'stops',
      layout: { visibility: heatmapOn ? 'visible' : 'none' },
      paint: {
        'heatmap-weight': ['get', 'weight'],
        'heatmap-intensity': 1.4,
        'heatmap-radius': 28,
        'heatmap-opacity': 0.72
      }
    });

    map.addLayer({
      id: 's-circ', type: 'circle', source: 'stops',
      paint: { 'circle-radius': 8, 'circle-color': '#f59e0b', 'circle-stroke-width': 2, 'circle-stroke-color': '#111' }
    });
    map.addLayer({
      id: 's-lbl', type: 'symbol', source: 'stops',
      layout: { 'text-field': ['get', 'w'], 'text-size': 10 }
    });
  }

  async function spawnAICompetitors() {
    const aiConfigs = [
      {
        id: 'ai-1', name: 'TyneLink Transit', color: '#dc2626',
        depotLng: -1.485, depotLat: 54.978, cash: 28000, leasePrice: 650,
        pts: [[-1.495, 54.980], [-1.478, 54.975], [-1.488, 54.965]]
      },
      {
        id: 'ai-2', name: 'MetroConnect Buses', color: '#ea580c',
        depotLng: -1.542, depotLat: 54.968, cash: 30000, leasePrice: 750,
        pts: [[-1.548, 54.972], [-1.528, 54.968], [-1.518, 54.962]]
      }
    ];

    for (const cfg of aiConfigs) {
      try {
        const path = await fetchOsrmPath(cfg.pts);
        const lineId = cfg.id + '-line';
        map.addSource(lineId, { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: path } } });
        map.addLayer({ id: lineId, type: 'line', source: lineId, paint: { 'line-color': cfg.color, 'line-width': 4, 'line-opacity': 0.65 } });

        const dEl = document.createElement('div');
        dEl.className = 'rival-depot';
        dEl.style.background = cfg.color;
        dEl.textContent = `🏢 ${cfg.name}`;

        const rivalObj = {
          id: cfg.id, name: cfg.name, color: cfg.color,
          cash: cfg.cash, fleetValue: 13000, leasePrice: cfg.leasePrice,
          boughtOut: false, lineId, path, buses: new Array(), depotMarker: null
        };

        dEl.onclick = () => openRivalBuyoutModal(rivalObj);
        rivalObj.depotMarker = new maplibregl.Marker({ element: dEl }).setLngLat([cfg.depotLng, cfg.depotLat]).addTo(map);

        for (let i = 0; i < 2; i++) {
          const bEl = document.createElement('div');
          bEl.className = 'badge';
          bEl.style.width = bEl.style.height = '22px';
          bEl.style.background = cfg.color;
          bEl.textContent = 'AI';
          const startIdx = i === 0 ? 0 : Math.floor(path.length / 2);
          const bm = new maplibregl.Marker({ element: bEl }).setLngLat(path.at(startIdx)).addTo(map);
          rivalObj.buses.push({ idx: startIdx, dir: i === 0 ? 1 : -1, m: bm });
        }
        rivals.push(rivalObj);
      } catch (e) {}
    }
  }
  function openRivalBuyoutModal(rival) {
    if (rival.boughtOut) return;
    const netWorth = Math.round(rival.cash + rival.fleetValue);
    rivalModalTitle.textContent = `🏢 ${rival.name} (Takeover Offer)`;
    rivalModalBody.innerHTML = '';

    const info = document.createElement('div');
    info.innerHTML = `<p><strong>Company Cash Reserves:</strong> £${Math.round(rival.cash).toLocaleString()}</p>
      <p><strong>Fleet & Route Valuation:</strong> £${rival.fleetValue.toLocaleString()}</p>
      <p style="font-size:15px;color:#0f172a;"><strong>Full Takeover Price (Net Worth): £${netWorth.toLocaleString()}</strong></p>
      <p style="color:#4b5563;font-size:12px;">Acquiring ${rival.name} transfers their active route and 2 buses directly into your company fleet!</p>`;

    const btn = document.createElement('button');
    btn.className = 'b-buy';
    btn.style.width = '100%';
    btn.style.marginTop = '8px';
    btn.textContent = `Acquire Company, Route & Buses (£${netWorth.toLocaleString()})`;
    btn.onclick = () => {
      if (!canAfford(netWorth)) {
        alert(`Insufficient funds! You need £${netWorth.toLocaleString()} to acquire ${rival.name}.`);
        return;
      }
      spendOrEarn(-netWorth);
      rival.boughtOut = true;
      rival.depotMarker.remove();
      if (map.getLayer(rival.lineId)) map.removeLayer(rival.lineId);
      if (map.getSource(rival.lineId)) map.removeSource(rival.lineId);

      const newRouteId = 'r-' + rNum;
      const newRouteName = `${rival.name.split(' ').at(0)} Line ${rNum}`;
      rNum++;

      map.addSource(newRouteId, { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: rival.path } } });
      map.addLayer({ id: newRouteId + '-l', type: 'line', source: newRouteId, paint: { 'line-color': rival.color, 'line-width': 5, 'line-opacity': 0.85 } });

      routes.push({
        id: newRouteId, name: newRouteName, color: rival.color,
        typeKey: 'local', cfg: ROUTE_TYPES.local, isCircular: false, headway: 30,
        lastDispatchMin: gameMinutes, pinnedStops: new Array(), markers: new Array(),
        path: rival.path, totalPax: 0, totalRev: 0, totalCost: 0
      });

      if (gameMode === 'multiplayer' && netConn && netConn.open) {
        netConn.send({ type: 'route_add', id: newRouteId, path: rival.path });
      }

      const baseModel = BUS_CATALOG.at(2);
      rival.buses.forEach(ab => {
        const pos = rival.path.at(ab.idx);
        ab.m.remove();

        const el = document.createElement('div');
        el.className = 'badge';
        el.style.width = el.style.height = baseModel.size + 'px';
        el.style.background = rival.color;
        el.textContent = '0';

        const pm = new maplibregl.Marker({ element: el }).setLngLat(pos).addTo(map);
        ownedBuses.push({
          id: 'Bus #' + busNum++, reg: generateUKPlate(true), model: baseModel,
          leaseType: 'owned', dailyLease: 0, routeId: newRouteId,
          idx: ab.idx, dir: ab.dir, pax: 0, el, m: pm, last: null,
          pos, state: 'service', deadheadPath: new Array(), deadheadIdx: 0, routingBusy: false
        });
      });

      ownedBadge.textContent = ownedBuses.length;
      ownedCountTab.textContent = ownedBuses.length;
      renderSidebarRoutes();
      rivalModal.style.display = 'none';
      statusBox.textContent = `🎉 Acquired ${rival.name}! Inherited ${newRouteName} and ${rival.buses.length} buses.`;
    };

    rivalModalBody.append(info, btn);
    rivalModal.style.display = 'flex';
  }

  setInterval(() => {
    if (!stops.length || gameSpeed === 0) return;
    const d = Math.max(0.2, (7 - fare) / 5);
    for (let i = 0; i < 20 * gameSpeed; i++) {
      const st = stops.at(Math.floor(Math.random() * stops.length));
      if (st && st.wait < 60 && Math.random() < d) {
        st.wait += Math.round(1 * st.poiBoost);
      }
    }
    routes.forEach(r => {
      stops.forEach(st => {
        const near = r.path.some(p => Math.hypot(st.lng - p.at(0), st.lat - p.at(1)) < 0.0008);
        if (near && st.wait < 60 && Math.random() < d * 0.4) st.wait += 1;
      });
    });
    drawStops();
  }, 2000);

  depotBtn.onclick = () => {
    if (creating) return;
    if (!canAfford(DEPOT_COST)) {
      statusBox.textContent = 'Need £10,000 to build or relocate the depot!';
      return;
    }
    placingDepot = true;
    statusBox.textContent = 'Click anywhere on a road to place your Bus Depot.';
  };

  newBtn.onclick = () => {
    if (!canAfford(ROUTE_SETUP_COST)) {
      statusBox.textContent = `Need £${ROUTE_SETUP_COST.toLocaleString()} to survey a new route!`;
      return;
    }
    placingDepot = false;
    creating = true;
    draft = new Array();
    markers = new Array();
    updateDraftPreview();
    routeTypeSelect.disabled = true;
    routeHeadwaySelect.disabled = true;
    newBtn.style.display = 'none';
    undoBtn.style.display = 'block';
    finBtn.style.display = 'block';
    statusBox.textContent = 'Click bus stops to build your route. A blue preview line shows the road path!';
  };

  undoBtn.onclick = async () => {
    if (!creating || draft.length === 0) return;
    draft.pop();
    const lastMarker = markers.pop();
    if (lastMarker) lastMarker.remove();
    await updateDraftPreview();
    statusBox.textContent = draft.length > 0
      ? `Removed last stop. Stops placed: ${draft.length}.`
      : 'All draft stops cleared. Click a bus stop to start.';
  };

  map.on('click', async (e) => {
    if (placingDepot) {
      spendOrEarn(-DEPOT_COST);
      if (depot && depot.marker) depot.marker.remove();
      const el = document.createElement('div');
      el.className = 'depot-pin';
      el.textContent = '🏢 MY DEPOT';
      const marker = new maplibregl.Marker({ element: el }).setLngLat([e.lngLat.lng, e.lngLat.lat]).addTo(map);
      depot = { lng: e.lngLat.lng, lat: e.lngLat.lat, marker };
      if (gameMode === 'multiplayer' && netConn && netConn.open) {
        netConn.send({ type: 'depot', lng: depot.lng, lat: depot.lat });
      }
      placingDepot = false;
      depotStatus.innerHTML = '<strong>Depot:</strong> Active ✅';
      depotBtn.textContent = 'Relocate (£10k)';
      statusBox.textContent = 'Depot built! Open Fleet & Market to buy or lease buses.';
      return;
    }

    if (!creating) return;
    let lng = e.lngLat.lng, lat = e.lngLat.lat, lbl = 'Road Stop', best = 0.0015;
    stops.forEach(st => {
      const dist = Math.hypot(st.lng - lng, st.lat - lat);
      if (dist < best) { best = dist; lng = st.lng; lat = st.lat; lbl = st.name; }
    });
    draft.push({ lng, lat });
    markers.push(new maplibregl.Marker({ color: '#111' }).setLngLat([lng, lat]).addTo(map));
    statusBox.textContent = `Added ${lbl} (${draft.length} stops). Updating preview...`;
    await updateDraftPreview();
    statusBox.textContent = `Added ${lbl} (${draft.length} stops). Click more or Launch.`;
  });

  finBtn.onclick = async () => {
    const isCircular = routeShapeSelect.value === 'circular';
    const minStops = isCircular ? 3 : 2;
    if (draft.length < minStops) {
      statusBox.textContent = `Place at least ${minStops} stops for a ${isCircular ? 'Circular' : 'Point-to-Point'} route!`;
      return;
    }

    const typeKey = routeTypeSelect.value;
    const cfg = ROUTE_TYPES[typeKey];
    const headway = parseInt(routeHeadwaySelect.value, 10);

    statusBox.textContent = 'Finalizing road path...';
    finBtn.disabled = true;
    undoBtn.disabled = true;

    const routePoints = isCircular ? [...draft, draft.at(0)] : draft;
    const rawCoords = routePoints.map(x => [x.lng, x.lat]);

    try {
      const path = await fetchOsrmPath(rawCoords);
      spendOrEarn(-ROUTE_SETUP_COST);

      const id = 'r-' + rNum;
      const prefix = typeKey === 'express' ? 'X' : typeKey === 'night' ? 'N' : 'Line ';
      const name = prefix + rNum;
      const color = typeKey === 'night' ? '#1e1b4b' : colors.at((rNum - 1) % colors.length);
      rNum++;

      const paintStyle = { 'line-color': color, 'line-width': 5, 'line-opacity': 0.85 };
      if (cfg.dash) paintStyle['line-dasharray'] = cfg.dash;

      map.addSource(id, { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: path } } });
      map.addLayer({ id: id + '-l', type: 'line', source: id, paint: paintStyle });

      routes.push({
        id, name, color, typeKey, cfg, isCircular, headway,
        lastDispatchMin: -999,
        pinnedStops: draft.slice(),
        markers, path,
        totalPax: 0, totalRev: 0, totalCost: ROUTE_SETUP_COST
      });
      renderSidebarRoutes();

      if (gameMode === 'multiplayer' && netConn && netConn.open) {
        netConn.send({ type: 'route_add', id, path });
      }

      creating = false;
      draft = new Array();
      updateDraftPreview();
      routeTypeSelect.disabled = false;
      routeHeadwaySelect.disabled = false;
      finBtn.disabled = false;
      undoBtn.disabled = false;
      undoBtn.style.display = 'none';
      finBtn.style.display = 'none';
      newBtn.style.display = 'block';
      statusBox.textContent = `${name} launched! Assign buses in Fleet & Market.`;
    } catch (e) {
      statusBox.textContent = 'Routing failed. Click closer to roads.';
      finBtn.disabled = false;
      undoBtn.disabled = false;
    }
  };
  function addBusToFleet(model, leaseType, dailyLease, isUsed) {
    const el = document.createElement('div');
    el.className = 'badge';
    el.style.width = el.style.height = model.size + 'px';
    el.style.background = '#334155';
    el.textContent = 'NIS';
    el.style.display = 'none';

    const bId = 'Bus #' + busNum++;
    const regPlate = generateUKPlate(isUsed);
    const m = new maplibregl.Marker({ element: el }).setLngLat([depot.lng, depot.lat]).addTo(map);

    ownedBuses.push({
      id: bId, reg: regPlate, model,
      leaseType, dailyLease, routeId: null,
      idx: 0, dir: 1, pax: 0, el, m, last: null,
      pos: [depot.lng, depot.lat],
      state: 'parked',
      deadheadPath: new Array(), deadheadIdx: 0, routingBusy: false
    });

    ownedBadge.textContent = ownedBuses.length;
    ownedCountTab.textContent = ownedBuses.length;
    renderFleetModal();
  }

  window.buyCatalogBus = (key) => {
    if (!depot) return alert('Build your Depot (£10,000) first!');
    const model = BUS_CATALOG.find(m => m.key === key);
    if (!model || !canAfford(model.cost)) return alert('Insufficient funds!');
    spendOrEarn(-model.cost);
    addBusToFleet(model, 'owned', 0, false);
  };

  window.leaseMfgBus = (key) => {
    if (!depot) return alert('Build your Depot (£10,000) first!');
    const model = BUS_CATALOG.find(m => m.key === key);
    if (!model) return;
    const deposit = Math.round(model.cost * 0.15);
    const daily = Math.round(model.cost * 0.08);
    if (!canAfford(deposit)) return alert(`Need £${deposit.toLocaleString()} lease deposit!`);
    spendOrEarn(-deposit);
    addBusToFleet(model, 'leased_in', daily, false);
  };

  window.buyUsedBus = (uid) => {
    if (!depot) return alert('Build your Depot (£10,000) first!');
    const idx = usedMarket.findIndex(u => u.uid === uid);
    if (idx === -1) return;
    const item = usedMarket.at(idx);
    if (!canAfford(item.cost)) return alert('Insufficient funds!');
    spendOrEarn(-item.cost);
    const usedModel = Object.assign({}, item.base, { runCost: item.runCost, name: item.base.name + ' (Used)' });
    addBusToFleet(usedModel, 'owned', 0, true);
    usedMarket.splice(idx, 1);
    renderUsedMarket();
  };

  window.leaseFromRival = (rivalId) => {
    if (!depot) return alert('Build your Depot (£10,000) first!');
    const rv = rivals.find(r => r.id === rivalId && !r.boughtOut);
    if (!rv) return;
    if (!canAfford(rv.leasePrice)) return alert(`Need £${rv.leasePrice} first day rent!`);
    spendOrEarn(-rv.leasePrice);
    const model = BUS_CATALOG.at(2);
    addBusToFleet(model, 'leased_in', rv.leasePrice, true);
  };

  window.toggleLeaseOutToRival = (bId) => {
    const b = ownedBuses.find(x => x.id === bId);
    if (!b || b.leaseType !== 'owned') return;
    const activeRivals = rivals.filter(r => !r.boughtOut);
    if (activeRivals.length === 0) return alert('No active rival companies left to lease to!');

    if (b.state === 'leased_out') {
      b.state = 'parked';
      b.dailyLease = 0;
    } else {
      b.routeId = null;
      b.pax = 0;
      b.el.style.display = 'none';
      b.state = 'leased_out';
      b.dailyLease = Math.round(b.model.cost * 0.07);
    }
    renderSidebarRoutes();
    renderFleetModal();
  };

  window.assignBusToRoute = (bId, newRouteId) => {
    const b = ownedBuses.find(x => x.id === bId);
    if (!b || b.state === 'leased_out') return;
    b.routeId = newRouteId || null;
    b.pax = 0;

    if (!b.routeId) {
      b.el.style.background = '#334155';
      if (depot) routeBusTo(b, [depot.lng, depot.lat], 'to_depot');
    } else {
      const r = routes.find(x => x.id === b.routeId);
      if (r) {
        b.el.style.background = r.color;
        b.state = 'waiting_dispatch';
      }
    }
    renderSidebarRoutes();
    renderFleetModal();
  };

  window.sellOrReturnBus = (bId) => {
    const idx = ownedBuses.findIndex(x => x.id === bId);
    if (idx === -1) return;
    const b = ownedBuses.at(idx);
    if (b.leaseType === 'owned') {
      spendOrEarn(Math.round(b.model.cost * 0.6));
    }
    b.m.remove();
    ownedBuses.splice(idx, 1);
    ownedBadge.textContent = ownedBuses.length;
    ownedCountTab.textContent = ownedBuses.length;
    renderSidebarRoutes();
    renderFleetModal();
  };

  async function routeBusTo(b, targetCoord, nextState) {
    if (b.routingBusy) return;
    b.routingBusy = true;
    try {
      const path = await fetchOsrmPath([b.pos, targetCoord]);
      b.deadheadPath = path;
      b.deadheadIdx = 0;
      b.state = nextState;
    } catch (e) {
      b.deadheadPath = [b.pos, targetCoord];
      b.deadheadIdx = 0;
      b.state = nextState;
    }
    b.routingBusy = false;
  }

  window.changeHeadway = (rId, newVal) => {
    const r = routes.find(x => x.id === rId);
    if (r) r.headway = parseInt(newVal, 10);
  };

  window.delR = (id) => {
    const i = routes.findIndex(x => x.id === id);
    if (i === -1) return;
    const r = routes.at(i);
    r.markers.forEach(m => m.remove());
    ownedBuses.forEach(b => {
      if (b.routeId === id) {
        b.routeId = null;
        b.pax = 0;
        b.el.style.background = '#334155';
        if (depot) routeBusTo(b, [depot.lng, depot.lat], 'to_depot');
      }
    });
    if (map.getLayer(r.id + '-l')) map.removeLayer(r.id + '-l');
    if (map.getSource(r.id)) map.removeSource(r.id);
    routes.splice(i, 1);
    renderSidebarRoutes();
    if (gameMode === 'multiplayer' && netConn && netConn.open) {
      netConn.send({ type: 'route_del', id });
    }
  };

  window.focusBus = (bId) => {
    const b = ownedBuses.find(x => x.id === bId);
    if (!b) return;
    fleetModal.style.display = 'none';
    map.flyTo({ center: b.pos, zoom: 15.5 });
  };
  function renderSidebarRoutes() {
    rList.innerHTML = '';
    routes.forEach(r => {
      const assignedCount = ownedBuses.filter(b => b.routeId === r.id).length;
      const d = document.createElement('div');
      d.className = 'r-item';
      const shapeTag = r.isCircular ? 'Loop' : 'P2P';

      const topRow = document.createElement('div');
      topRow.className = 'row';
      topRow.innerHTML = `<span><span class="dot" style="background:${r.color}"></span><b>${r.name}</b> • ${r.cfg.label} (${shapeTag})</span><button class="b-del" onclick="delR('${r.id}')">X</button>`;

      const botRow = document.createElement('div');
      botRow.className = 'row';
      botRow.style.margin = '0';
      botRow.style.fontSize = '11px';

      const countSpan = document.createElement('span');
      countSpan.innerHTML = `Buses: <b>${assignedCount}</b>`;

      const lbl = document.createElement('label');
      lbl.textContent = 'Interval: ';
      const sel = document.createElement('select');
      const intervals = new Array(15, 30, 45, 60);
      intervals.forEach(mins => {
        const opt = document.createElement('option');
        opt.value = mins;
        opt.textContent = mins + 'm';
        if (r.headway === mins) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.onchange = () => window.changeHeadway(r.id, sel.value);
      lbl.appendChild(sel);

      botRow.append(countSpan, lbl);
      d.append(topRow, botRow);
      rList.appendChild(d);
    });
  }

  function renderDealer() {
    dealerGrid.innerHTML = '';
    const filtered = BUS_CATALOG.filter(m => m.mfg === activeMfg && (activeCat === 'all' || m.cat === activeCat));
    filtered.forEach(m => {
      const dep = Math.round(m.cost * 0.15);
      const day = Math.round(m.cost * 0.08);
      const card = document.createElement('div');
      card.className = 'card-box';
      card.innerHTML = `<div><div class="row" style="margin-bottom:2px;"><strong>${m.name}</strong><span style="color:#059669;font-weight:bold;">£${m.cost.toLocaleString()}</span></div><div style="color:#4b5563;font-size:11px;">${m.mfg} • Cap: <b>${m.cap}</b> • Run: £${m.runCost.toFixed(2)}/t</div></div><div class="row gap" style="margin:0;"><button class="b-buy" onclick="buyCatalogBus('${m.key}')">Buy (£${m.cost.toLocaleString()})</button><button class="b-lease" onclick="leaseMfgBus('${m.key}')">Lease (£${dep}+£${day}/d)</button></div>`;
      dealerGrid.appendChild(card);
    });
  }

  function renderUsedMarket() {
    usedGrid.innerHTML = '';
    if (usedMarket.length === 0) {
      usedGrid.textContent = 'All used buses sold out!';
      return;
    }
    usedMarket.forEach(u => {
      const card = document.createElement('div');
      card.className = 'card-box';
      card.innerHTML = `<div><div class="row" style="margin-bottom:2px;"><div><span class="plate-badge">${u.reg}</span> <strong>${u.base.mfg} ${u.base.name}</strong></div><span class="tag-used">${u.condition}% Cond</span></div><div style="color:#4b5563;font-size:11px;">Cap: <b>${u.base.cap}</b> • Higher Run Cost: <b>£${u.runCost.toFixed(2)}/t</b></div></div><button class="b-buy" onclick="buyUsedBus('${u.uid}')">Buy Used (£${u.cost.toLocaleString()})</button>`;
      usedGrid.appendChild(card);
    });
  }

  function renderRivalLeases() {
    rivalLeaseGrid.innerHTML = '';
    const active = rivals.filter(r => !r.boughtOut);
    if (active.length === 0) {
      rivalLeaseGrid.textContent = 'You have acquired all rival companies!';
      return;
    }
    active.forEach(rv => {
      const card = document.createElement('div');
      card.className = 'card-box';
      card.innerHTML = `<div><div class="row" style="margin-bottom:2px;"><strong>${rv.name}</strong><span style="color:#7c3aed;font-weight:bold;">£${rv.leasePrice}/day</span></div><div style="color:#4b5563;font-size:11px;">Model: <b>Citaro K (40 Cap)</b> • Cancel & return anytime</div></div><button class="b-lease" onclick="leaseFromRival('${rv.id}')">Lease Bus (£${rv.leasePrice}/day)</button>`;
      rivalLeaseGrid.appendChild(card);
    });
  }

  function renderFleetModal() {
    renderDealer();
    renderUsedMarket();
    renderRivalLeases();
    ownedFleetGrid.innerHTML = '';

    if (ownedBuses.length === 0) {
      ownedFleetGrid.textContent = 'No buses in fleet yet. Use the tabs above to Buy, Lease, or check the Used Market!';
      return;
    }

    ownedBuses.forEach(b => {
      const inService = b.state === 'service';
      const isLeasedOut = b.state === 'leased_out';
      const statusText = isLeasedOut ? `Leased Out (+£${b.dailyLease}/d)` : (inService ? `On Route (${b.pax}/${b.model.cap})` : (b.state === 'parked' ? 'Parked (Depot)' : 'Not In Service (NIS)'));
      const statusClass = isLeasedOut ? 'tag-rented-out' : (inService ? 'st-active' : (b.state === 'parked' ? 'st-parked' : 'st-nis'));

      const card = document.createElement('div');
      card.className = 'card-box';

      const leaseTag = b.leaseType === 'leased_in' ? `<span class="tag-leased">Leased (£${b.dailyLease}/d)</span>` : '';
      const topInfo = document.createElement('div');
      topInfo.innerHTML = `<div class="row" style="margin-bottom:4px;"><div><span class="plate-badge">${b.reg}</span> <strong>${b.model.mfg} ${b.model.name}</strong> ${leaseTag}</div><span class="st-badge ${statusClass}">${statusText}</span></div><div style="font-size:11px;color:#4b5563;margin-bottom:6px;">Cap: ${b.model.cap} • Run: £${b.model.runCost.toFixed(2)}/t</div>`;

      const routeSel = document.createElement('select');
      routeSel.style.width = '100%';
      routeSel.style.maxWidth = '100%';
      routeSel.disabled = isLeasedOut;
      const defOpt = document.createElement('option');
      defOpt.value = '';
      defOpt.textContent = isLeasedOut ? '-- Rented to Rival Company --' : '-- Unassigned (Depot) --';
      routeSel.appendChild(defOpt);

      routes.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = `${r.name} (${r.cfg.label})`;
        if (b.routeId === r.id) opt.selected = true;
        routeSel.appendChild(opt);
      });
      routeSel.onchange = () => window.assignBusToRoute(b.id, routeSel.value);
      topInfo.appendChild(routeSel);

      const actRow = document.createElement('div');
      actRow.className = 'row gap';
      actRow.style.margin = '0';

      const leaseOutBtn = b.leaseType === 'owned'
        ? `<button class="b-lease-out" onclick="toggleLeaseOutToRival('${b.id}')">${isLeasedOut ? 'Recall Bus' : 'Lease Out (+£' + Math.round(b.model.cost * 0.07) + '/d)'}</button>`
        : '';
      const endBtnText = b.leaseType === 'leased_in' ? 'Return Lease' : `Sell (£${Math.round(b.model.cost * 0.6).toLocaleString()})`;

      actRow.innerHTML = `<button class="b-focus" onclick="focusBus('${b.id}')">Locate</button>${leaseOutBtn}<button class="b-del" onclick="sellOrReturnBus('${b.id}')">${endBtnText}</button>`;

      card.append(topInfo, actRow);
      ownedFleetGrid.appendChild(card);
    });
  }

  function renderStatsModal() {
    statsTableBody.innerHTML = '';
    if (routes.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 7;
      td.style.textAlign = 'center';
      td.style.color = '#6b7280';
      td.textContent = 'No routes created yet.';
      tr.appendChild(td);
      statsTableBody.appendChild(tr);
      return;
    }
    routes.forEach(r => {
      const assignedCount = ownedBuses.filter(b => b.routeId === r.id).length;
      const netProfit = Math.round(r.totalRev - r.totalCost);
      const profitColor = netProfit >= 0 ? '#16a34a' : '#dc2626';

      const tr = document.createElement('tr');
      const cells = [
        `<span class="dot" style="background:${r.color}"></span><strong>${r.name}</strong>`,
        `${r.cfg.label} (${r.isCircular ? 'Loop' : 'P2P'})`,
        `${assignedCount}`,
        `${r.totalPax.toLocaleString()}`,
        `£${Math.round(r.totalRev).toLocaleString()}`,
        `£${Math.round(r.totalCost).toLocaleString()}`,
        `<span style="color:${profitColor};font-weight:bold;">£${netProfit.toLocaleString()}</span>`
      ];
      cells.forEach(html => {
        const td = document.createElement('td');
        td.innerHTML = html;
        tr.appendChild(td);
      });
      statsTableBody.appendChild(tr);
    });
  }
  setInterval(() => {
    if (gameSpeed === 0) return;
    let dirty = false;
    const isNight = gameMinutes >= 1320 || gameMinutes < 360;

    for (let step = 0; step < gameSpeed; step++) {
      rivals.forEach(rv => {
        if (rv.boughtOut) return;
        rv.buses.forEach(ab => {
          ab.idx += ab.dir;
          rv.cash -= 0.25;
          if (ab.idx >= rv.path.length - 1) { ab.idx = rv.path.length - 1; ab.dir = -1; }
          else if (ab.idx <= 0) { ab.idx = 0; ab.dir = 1; }
          const apos = rv.path.at(ab.idx);
          ab.m.setLngLat(apos);

          stops.forEach(st => {
            if (st.wait > 0 && Math.hypot(st.lng - apos.at(0), st.lat - apos.at(1)) < 0.0007) {
              const taken = Math.min(4, st.wait);
              st.wait -= taken;
              rv.cash += taken * 2.5;
              dirty = true;
            }
          });
        });
      });

      routes.forEach(r => {
        const onShift = (r.typeKey === 'night' && isNight) || (r.typeKey !== 'night' && !isNight);
        if (!onShift) return;

        let minsSince = gameMinutes - r.lastDispatchMin;
        if (minsSince < 0) minsSince += 1440;

        if (r.lastDispatchMin === -999 || minsSince >= r.headway) {
          const readyBus = ownedBuses.find(b => b.routeId === r.id && (b.state === 'waiting_dispatch' || b.state === 'parked'));
          if (readyBus) {
            r.lastDispatchMin = gameMinutes;
            routeBusTo(readyBus, r.path.at(0), 'to_route');
          }
        }
      });

      ownedBuses.forEach(b => {
        if (b.state === 'leased_out') {
          b.el.style.display = 'none';
          return;
        }

        const r = routes.find(x => x.id === b.routeId);
        const onShift = r && ((r.typeKey === 'night' && isNight) || (r.typeKey !== 'night' && !isNight));

        if ((!r || !onShift) && (b.state === 'service' || b.state === 'to_route' || b.state === 'waiting_dispatch')) {
          b.pax = 0;
          if (depot && Math.hypot(b.pos.at(0) - depot.lng, b.pos.at(1) - depot.lat) > 0.0004) {
            routeBusTo(b, [depot.lng, depot.lat], 'to_depot');
          } else {
            b.state = 'parked';
          }
        }

        if (b.state === 'parked' || b.state === 'waiting_dispatch') {
          b.el.style.display = 'none';
          return;
        }

        b.el.style.display = 'flex';

        if (b.state === 'to_depot' || b.state === 'to_route') {
          b.el.textContent = 'NIS';
          if (b.deadheadPath.length > 0) {
            b.deadheadIdx += 2;
            const dhCost = b.model.runCost * 0.5;
            spendOrEarn(-dhCost);
            if (r) r.totalCost += dhCost;

            if (b.deadheadIdx >= b.deadheadPath.length - 1) {
              b.pos = b.deadheadPath.at(b.deadheadPath.length - 1);
              b.m.setLngLat(b.pos);
              if (b.state === 'to_depot') {
                b.state = r ? 'waiting_dispatch' : 'parked';
                b.el.style.display = 'none';
              } else {
                b.state = 'service';
                b.idx = 0;
                b.dir = 1;
                b.last = null;
              }
            } else {
              b.pos = b.deadheadPath.at(b.deadheadIdx);
              b.m.setLngLat(b.pos);
            }
          }
          return;
        }

        b.el.textContent = b.pax;
        b.idx += b.dir * r.cfg.speed;
        spendOrEarn(-b.model.runCost);
        r.totalCost += b.model.runCost;

        if (r.isCircular) {
          if (b.idx >= r.path.length) { b.idx = 0; b.last = null; }
        } else {
          if (b.idx >= r.path.length - 1) { b.idx = r.path.length - 1; b.dir = -1; b.last = null; }
          else if (b.idx <= 0) { b.idx = 0; b.dir = 1; b.last = null; }
        }

        b.pos = r.path.at(b.idx);
        b.m.setLngLat(b.pos);

        stops.forEach(st => {
          if (b.last === st.id) return;
          if (Math.hypot(st.lng - b.pos.at(0), st.lat - b.pos.at(1)) < 0.0007) {
            if (r.typeKey === 'express') {
              const isPinned = r.pinnedStops.some(p => Math.hypot(p.lng - st.lng, p.lat - st.lat) < 0.0005);
              if (!isPinned) return;
            }
            b.last = st.id;
            if (b.pax > 0) b.pax -= Math.max(1, Math.floor(b.pax * 0.4));
            const board = Math.min(b.model.cap - b.pax, st.wait);
            if (board > 0) {
              b.pax += board;
              st.wait -= board;
              const earned = board * fare * r.cfg.fareMult * b.model.fareBonus;
              spendOrEarn(earned);
              r.totalPax += board;
              r.totalRev += earned;
              dirty = true;
            }
          }
        });
      });
    }

    if (gameMode === 'multiplayer' && netConn && netConn.open) {
      const visibleBuses = ownedBuses
        .filter(b => b.state === 'service' || b.state === 'to_route' || b.state === 'to_depot')
        .map(b => ({ id: b.id, pos: b.pos, txt: b.state === 'service' ? String(b.pax) : 'NIS' }));
      netConn.send({ type: 'buses', list: visibleBuses });
    }

    if (dirty) drawStops();
  }, 120);
}
