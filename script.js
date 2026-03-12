// ═══════════════════════════════════════════════
// IPL MEGA AUCTION 2025 — SCRIPT
// ═══════════════════════════════════════════════

// ── TEAMS DATA ──
const TEAMS_DATA = [
  { id: 'mi',  name: 'Mumbai Indians',        short: 'MI',  color: '#0070BA', emoji: '💙', budget: 100, spent: 0, players: [] },
  { id: 'csk', name: 'Chennai Super Kings',   short: 'CSK', color: '#F5A623', emoji: '💛', budget: 100, spent: 0, players: [] },
  { id: 'rcb', name: 'Royal Challengers',     short: 'RCB', color: '#E63946', emoji: '❤️',  budget: 100, spent: 0, players: [] },
  { id: 'kkr', name: 'Kolkata Knight Riders', short: 'KKR', color: '#9B5DE5', emoji: '💜', budget: 100, spent: 0, players: [] },
  { id: 'dc',  name: 'Delhi Capitals',        short: 'DC',  color: '#4CC9F0', emoji: '🩵', budget: 100, spent: 0, players: [] },
  { id: 'srh', name: 'Sunrisers Hyderabad',   short: 'SRH', color: '#FF6B35', emoji: '🧡', budget: 100, spent: 0, players: [] },
  { id: 'rr',  name: 'Rajasthan Royals',      short: 'RR',  color: '#E91E8C', emoji: '🩷', budget: 100, spent: 0, players: [] },
  { id: 'lsg', name: 'Lucknow Super Giants',  short: 'LSG', color: '#2EC4B6', emoji: '🩵', budget: 100, spent: 0, players: [] },
];

// ── PLAYERS DATA ──
const PLAYERS_DATA = [
  { id: 1,  name: 'Virat Kohli',        country: '🇮🇳 India',        role: 'bat',  base: 20, emoji: '👑', stats: 'Avg 52 · SR 138' },
  { id: 2,  name: 'Rohit Sharma',       country: '🇮🇳 India',        role: 'bat',  base: 18, emoji: '🏏', stats: 'Avg 48 · SR 135' },
  { id: 3,  name: 'Rishabh Pant',       country: '🇮🇳 India',        role: 'wk',   base: 20, emoji: '🧤', stats: 'Avg 35 · SR 152' },
  { id: 4,  name: 'KL Rahul',           country: '🇮🇳 India',        role: 'wk',   base: 16, emoji: '🧤', stats: 'Avg 47 · SR 136' },
  { id: 5,  name: 'Jos Buttler',        country: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',      role: 'wk',   base: 18, emoji: '🧤', stats: 'Avg 51 · SR 149' },
  { id: 6,  name: 'David Warner',       country: '🇦🇺 Australia',    role: 'bat',  base: 15, emoji: '🏏', stats: 'Avg 44 · SR 140' },
  { id: 7,  name: 'Faf du Plessis',     country: '🇿🇦 South Africa', role: 'bat',  base: 14, emoji: '🏏', stats: 'Avg 41 · SR 142' },
  { id: 8,  name: 'Shubman Gill',       country: '🇮🇳 India',        role: 'bat',  base: 14, emoji: '🌟', stats: 'Avg 46 · SR 133' },
  { id: 9,  name: 'Yashasvi Jaiswal',   country: '🇮🇳 India',        role: 'bat',  base: 12, emoji: '🔥', stats: 'Avg 42 · SR 161' },
  { id: 10, name: 'Suryakumar Yadav',   country: '🇮🇳 India',        role: 'bat',  base: 16, emoji: '💥', stats: 'Avg 45 · SR 182' },
  { id: 11, name: 'Hardik Pandya',      country: '🇮🇳 India',        role: 'ar',   base: 18, emoji: '⚡', stats: 'Bat + 145kmph Bowl' },
  { id: 12, name: 'Ravindra Jadeja',    country: '🇮🇳 India',        role: 'ar',   base: 16, emoji: '🌀', stats: 'Bat + Spin Economy' },
  { id: 13, name: 'Ben Stokes',         country: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',      role: 'ar',   base: 16, emoji: '⭐', stats: 'Bat + Pace Allround' },
  { id: 14, name: 'Glenn Maxwell',      country: '🇦🇺 Australia',    role: 'ar',   base: 14, emoji: '💫', stats: 'SR 153 + Off Spin' },
  { id: 15, name: 'Sam Curran',         country: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',      role: 'ar',   base: 14, emoji: '🎯', stats: 'Bat + Swing Bowl' },
  { id: 16, name: 'Marcus Stoinis',     country: '🇦🇺 Australia',    role: 'ar',   base: 12, emoji: '💪', stats: 'Bat + Pace Power' },
  { id: 17, name: 'Axar Patel',         country: '🇮🇳 India',        role: 'ar',   base: 10, emoji: '🔄', stats: 'Bat + Left Arm Spin' },
  { id: 18, name: 'Liam Livingstone',   country: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 England',      role: 'ar',   base: 12, emoji: '🎪', stats: 'SR 148 + Spin' },
  { id: 19, name: 'Jasprit Bumrah',     country: '🇮🇳 India',        role: 'bowl', base: 18, emoji: '🚀', stats: 'Eco 7.1 · 145kmph' },
  { id: 20, name: 'Mitchell Starc',     country: '🇦🇺 Australia',    role: 'bowl', base: 16, emoji: '⚡', stats: 'Eco 7.8 · 148kmph' },
  { id: 21, name: 'Kagiso Rabada',      country: '🇿🇦 South Africa', role: 'bowl', base: 15, emoji: '💨', stats: 'Eco 8.1 · 146kmph' },
  { id: 22, name: 'Pat Cummins',        country: '🇦🇺 Australia',    role: 'bowl', base: 15, emoji: '🏹', stats: 'Eco 8.3 · 148kmph' },
  { id: 23, name: 'Rashid Khan',        country: '🇦🇫 Afghanistan',  role: 'bowl', base: 16, emoji: '🌪️', stats: 'Eco 6.6 · Leg Spin' },
  { id: 24, name: 'Trent Boult',        country: '🇳🇿 New Zealand',  role: 'bowl', base: 14, emoji: '🎳', stats: 'Eco 7.9 · Swing Bowl' },
  { id: 25, name: 'Wanindu Hasaranga',  country: '🇱🇰 Sri Lanka',    role: 'bowl', base: 12, emoji: '🔮', stats: 'Eco 7.3 · Leg Spin' },
  { id: 26, name: 'Yuzvendra Chahal',   country: '🇮🇳 India',        role: 'bowl', base: 10, emoji: '🌀', stats: 'Eco 7.6 · Leg Spin' },
  { id: 27, name: 'Arshdeep Singh',     country: '🇮🇳 India',        role: 'bowl', base: 8,  emoji: '🎯', stats: 'Eco 8.4 · 140kmph' },
  { id: 28, name: 'Quinton de Kock',    country: '🇿🇦 South Africa', role: 'wk',   base: 12, emoji: '🧤', stats: 'Avg 38 · SR 141' },
  { id: 29, name: 'Nicholas Pooran',    country: '🇹🇹 West Indies',  role: 'wk',   base: 10, emoji: '💣', stats: 'Avg 29 · SR 162' },
  { id: 30, name: 'Nortje Anrich',      country: '🇿🇦 South Africa', role: 'bowl', base: 10, emoji: '⚡', stats: 'Eco 8.5 · 150+kmph' },
];

// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
let teams      = [];
let players    = [];
let curPlayer  = null;   // player currently on auction
let curBid     = 0;      // current bid amount
let curTeam    = null;   // id of team currently leading the bid
let filterRole = 'all';
let filterStat = 'all';
let searchQ    = '';
let sortBy     = 'base';

// ═══════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════

/**
 * Format a number as INR crore string  e.g. 18 → ₹18Cr, 18.5 → ₹18.5Cr
 */
function fmt(n) {
  if (n === null || n === undefined) return '—';
  return n % 1 === 0 ? '₹' + n + 'Cr' : '₹' + n.toFixed(1) + 'Cr';
}

function roleLabel(r) {
  const map = { bat: 'Batsman', bowl: 'Bowler', ar: 'All-Rounder', wk: 'Wicket-Keeper' };
  return map[r] || r;
}

function roleClass(r) {
  const map = { bat: 'role-bat', bowl: 'role-bowl', ar: 'role-ar', wk: 'role-wk' };
  return map[r] || 'role-bat';
}

function nowTime() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// ═══════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════
function showToast(msg, borderColor) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.style.borderColor = borderColor || 'rgba(245,197,24,0.3)';
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(function () { t.classList.remove('show'); }, 3200);
}

// ═══════════════════════════════════════════════
// LOG
// ═══════════════════════════════════════════════
function addLog(html) {
  const box = document.getElementById('log-box');
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.innerHTML = '<span class="log-t">' + nowTime() + '</span><span class="log-msg">' + html + '</span>';
  box.prepend(entry);
  // Keep a maximum of 60 log entries
  while (box.children.length > 60) {
    box.removeChild(box.lastChild);
  }
}

// ═══════════════════════════════════════════════
// RENDER — STATS BAR
// ═══════════════════════════════════════════════
function renderStats() {
  var sold   = players.filter(function (p) { return p.status === 'sold'; }).length;
  var unsold = players.filter(function (p) { return p.status === 'unsold'; }).length;
  var pool   = players.filter(function (p) { return p.status === 'available' || p.status === 'on-auction'; }).length;
  var spent  = teams.reduce(function (s, t) { return s + t.spent; }, 0);

  document.getElementById('st-total').textContent  = players.length;
  document.getElementById('st-pool').textContent   = pool;
  document.getElementById('st-sold').textContent   = sold;
  document.getElementById('st-unsold').textContent = unsold;
  document.getElementById('st-spent').textContent  = fmt(spent);
}

// ═══════════════════════════════════════════════
// RENDER — TEAMS SIDEBAR
// ═══════════════════════════════════════════════
function renderTeams() {
  var wrap = document.getElementById('teams-container');
  wrap.innerHTML = '';

  teams.forEach(function (team) {
    var rem = parseFloat((team.budget - team.spent).toFixed(1));
    var pct = Math.max(2, (rem / team.budget) * 100).toFixed(0);
    var isActive = curTeam === team.id;

    var card = document.createElement('div');
    card.className = 'team-card' + (isActive ? ' active-team' : '');

    // Build mini player tags (last 5 sold to this team)
    var tags = team.players.slice(-5).map(function (pid) {
      var p = players.find(function (x) { return x.id === pid; });
      return p ? '<span class="t-ptag">' + p.name.split(' ').slice(-1)[0] + '</span>' : '';
    }).join('');

    var more = team.players.length > 5
      ? '<span class="t-ptag">+' + (team.players.length - 5) + ' more</span>'
      : '';

    card.innerHTML =
      '<div class="team-hdr">' +
        '<div class="t-logo" style="background:' + team.color + '22;border:1px solid ' + team.color + '44">' + team.emoji + '</div>' +
        '<div class="t-name" style="color:' + team.color + '">' + team.name + '</div>' +
        '<div class="t-abbr" style="background:' + team.color + '22;color:' + team.color + ';border:1px solid ' + team.color + '44">' + team.short + '</div>' +
      '</div>' +
      '<div class="budget-bar-wrap">' +
        '<div class="budget-fill" style="width:' + pct + '%;background:' + team.color + ';box-shadow:0 0 6px ' + team.color + '88"></div>' +
      '</div>' +
      '<div class="t-stats">' +
        '<span>💰 <strong>' + fmt(rem) + '</strong></span>' +
        '<span>👤 <strong>' + team.players.length + '</strong></span>' +
        '<span>💸 <strong>' + fmt(team.spent) + '</strong></span>' +
      '</div>' +
      (team.players.length > 0 ? '<div class="t-players">' + tags + more + '</div>' : '');

    wrap.appendChild(card);
  });

  renderTeamBidBtns();
}

// ═══════════════════════════════════════════════
// RENDER — TEAM BID BUTTONS (inside stage)
// ═══════════════════════════════════════════════
function renderTeamBidBtns() {
  var grid = document.getElementById('team-bid-grid');
  if (!grid) return;
  grid.innerHTML = '';

  var onAuction = curPlayer && curPlayer.status === 'on-auction';

  teams.forEach(function (team) {
    var rem = parseFloat((team.budget - team.spent).toFixed(1));
    var canAfford = rem >= curBid;

    var btn = document.createElement('button');
    btn.className = 'tbtn' + (curTeam === team.id ? ' sel' : '');
    btn.disabled = !onAuction || !canAfford;
    btn.dataset.tid = team.id;

    btn.innerHTML =
      '<span class="tdot" style="background:' + team.color + '"></span>' +
      '<span>' + team.short + '<small>' + fmt(rem) + '</small></span>';

    btn.addEventListener('click', function () {
      selectTeam(team.id);
    });

    grid.appendChild(btn);
  });
}

// ═══════════════════════════════════════════════
// RENDER — AUCTION STAGE
// ═══════════════════════════════════════════════
function renderStage() {
  var p = curPlayer;
  var roleEl = document.getElementById('stage-role');

  if (p) {
    document.getElementById('stage-emoji').textContent    = p.emoji;
    document.getElementById('stage-name').textContent     = p.name;
    roleEl.textContent                                     = roleLabel(p.role);
    roleEl.className                                       = 'role-tag ' + roleClass(p.role);
    roleEl.style.display                                   = 'inline-block';
    document.getElementById('stage-country').textContent  = p.country;
    document.getElementById('stage-base').innerHTML       = 'Base Price: <strong>' + fmt(p.base) + '</strong> &nbsp;·&nbsp; ' + p.stats;
    document.getElementById('bid-amount').textContent     = fmt(curBid);
  } else {
    document.getElementById('stage-emoji').textContent    = '🏏';
    document.getElementById('stage-name').textContent     = 'No Player Selected';
    roleEl.style.display                                   = 'none';
    document.getElementById('stage-country').textContent  = '';
    document.getElementById('stage-base').textContent     = '← Click "Put to Auction" on any player card below';
    document.getElementById('bid-amount').textContent     = '— Cr';
  }

  // Bid leader line
  var bidTeam = curTeam ? teams.find(function (t) { return t.id === curTeam; }) : null;
  document.getElementById('bid-leader').textContent = bidTeam
    ? '🏆 ' + bidTeam.name + ' leading at ' + fmt(curBid)
    : (p && p.status === 'on-auction' ? 'Select a team on the right to place a bid ↗' : 'No bid placed');

  // Enable/disable buttons
  var live = p && p.status === 'on-auction';
  document.getElementById('btn-05').disabled    = !live;
  document.getElementById('btn-1').disabled     = !live;
  document.getElementById('btn-2').disabled     = !live;
  document.getElementById('btn-5').disabled     = !live;
  document.getElementById('btn-sold').disabled  = !live || !curTeam;
  document.getElementById('btn-unsold').disabled = !live;

  renderTeamBidBtns();
}

// ═══════════════════════════════════════════════
// RENDER — PLAYERS GRID
// ═══════════════════════════════════════════════
function renderPlayers() {
  var grid = document.getElementById('players-grid');

  // Filter
  var list = players.filter(function (p) {
    var roleMatch   = filterRole === 'all' || p.role === filterRole;
    var statusMatch = filterStat === 'all'
      || p.status === filterStat
      || (filterStat === 'available' && p.status === 'on-auction');
    var searchMatch = !searchQ
      || p.name.toLowerCase().includes(searchQ)
      || p.country.toLowerCase().includes(searchQ);
    return roleMatch && statusMatch && searchMatch;
  });

  // Sort
  if      (sortBy === 'base') list.sort(function (a, b) { return b.base - a.base; });
  else if (sortBy === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  else if (sortBy === 'sold') list.sort(function (a, b) { return (b.soldPrice || 0) - (a.soldPrice || 0); });

  grid.innerHTML = '';

  if (!list.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:2.5rem;color:var(--muted);font-size:0.9rem;">No players match this filter.</div>';
    return;
  }

  list.forEach(function (p, idx) {
    var soldTeam = p.soldTo ? teams.find(function (t) { return t.id === p.soldTo; }) : null;

    // Card state class
    var cardCls = '';
    if      (p.status === 'on-auction') cardCls = 'on-auction';
    else if (p.status === 'sold')       cardCls = 'sold-p';
    else if (p.status === 'unsold')     cardCls = 'unsold-p';

    // Badge
    var badge = '', badgeCls = '';
    if      (p.status === 'on-auction') { badge = 'LIVE';   badgeCls = 'b-live'; }
    else if (p.status === 'sold')       { badge = 'SOLD';   badgeCls = 'b-sold'; }
    else if (p.status === 'unsold')     { badge = 'UNSOLD'; badgeCls = 'b-unsold'; }
    else                                { badge = 'POOL';   badgeCls = 'b-pool'; }

    var card = document.createElement('div');
    card.className = 'pcard ' + cardCls;
    card.style.animationDelay = (idx * 0.018) + 's';

    // Sold-to info line
    var soldInfo = '';
    if (p.status === 'sold' && soldTeam) {
      soldInfo = '<div class="pc-sold-info">→ <strong>' + soldTeam.short + '</strong> &nbsp;·&nbsp; <strong style="color:var(--gold)">' + fmt(p.soldPrice) + '</strong></div>';
    }

    // "Put to Auction" button — only shown for available players
    var auctionBtn = '';
    if (p.status === 'available') {
      auctionBtn = '<button class="btn-auction" data-pid="' + p.id + '">🔔 Put to Auction</button>';
    }

    card.innerHTML =
      '<div class="pc-top">' +
        '<span class="pc-emoji">' + p.emoji + '</span>' +
        '<span class="pc-badge ' + badgeCls + '">' + badge + '</span>' +
      '</div>' +
      '<div class="pc-name">' + p.name + '</div>' +
      '<div class="pc-country">' + p.country + '</div>' +
      '<div class="role-tag ' + roleClass(p.role) + '" style="font-size:0.58rem;padding:2px 7px;margin-bottom:5px;display:inline-block">' + roleLabel(p.role) + '</div>' +
      '<div class="pc-stats">' + p.stats + '</div>' +
      '<div class="pc-base">Base: ' + fmt(p.base) + '</div>' +
      soldInfo +
      auctionBtn;

    // Wire up the "Put to Auction" button
    var aBtn = card.querySelector('.btn-auction');
    if (aBtn) {
      aBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        putToAuction(Number(this.dataset.pid));
      });
    }

    grid.appendChild(card);
  });
}

// ═══════════════════════════════════════════════
// RENDER ALL
// ═══════════════════════════════════════════════
function renderAll() {
  renderStage();
  renderTeams();
  renderPlayers();
  renderStats();
}

// ═══════════════════════════════════════════════
// ACTION — PUT PLAYER TO AUCTION
// ═══════════════════════════════════════════════
function putToAuction(pid) {
  // If another player is already on auction, return them to pool first
  if (curPlayer && curPlayer.status === 'on-auction') {
    curPlayer.status = 'available';
  }

  var p = players.find(function (x) { return x.id === pid; });
  if (!p || p.status !== 'available') return;

  // Set player on auction
  p.status  = 'on-auction';
  curPlayer = p;
  curBid    = p.base;
  curTeam   = null;

  addLog('<span class="bl">🔔 ' + p.name + '</span> is now under the hammer. Base: <span class="gl">' + fmt(p.base) + '</span>');
  showToast('🔔 ' + p.name + ' is up for auction!', 'rgba(76,201,240,0.4)');

  renderStage();
  renderPlayers();
  renderStats();
}

// ═══════════════════════════════════════════════
// ACTION — SELECT BIDDING TEAM
// ═══════════════════════════════════════════════
function selectTeam(tid) {
  if (!curPlayer || curPlayer.status !== 'on-auction') return;

  var team = teams.find(function (t) { return t.id === tid; });
  var rem  = parseFloat((team.budget - team.spent).toFixed(1));

  if (rem < curBid) {
    showToast('❌ ' + team.short + ' cannot afford ' + fmt(curBid) + '!', 'rgba(230,57,70,0.4)');
    return;
  }

  curTeam = tid;
  addLog('<span style="color:' + team.color + '">' + team.name + '</span> bids <span class="gl">' + fmt(curBid) + '</span> for <span class="bl">' + curPlayer.name + '</span>');
  renderStage();
  renderTeams();
}

// ═══════════════════════════════════════════════
// ACTION — RAISE BID
// ═══════════════════════════════════════════════
function raiseBid(amount) {
  if (!curPlayer || curPlayer.status !== 'on-auction') return;

  curBid  = parseFloat((curBid + amount).toFixed(1));
  curTeam = null; // reset — team must re-confirm

  // Animate the bid amount
  var el = document.getElementById('bid-amount');
  el.classList.remove('bump');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('bump');

  addLog('Bid raised to <span class="gl">' + fmt(curBid) + '</span> for <span class="bl">' + curPlayer.name + '</span>');
  renderStage();
  renderTeams();
}

// ═══════════════════════════════════════════════
// ACTION — MARK SOLD
// ═══════════════════════════════════════════════
function markSold() {
  if (!curPlayer || !curTeam) return;

  var p    = curPlayer;
  var team = teams.find(function (t) { return t.id === curTeam; });

  // Update player
  p.status    = 'sold';
  p.soldTo    = team.id;
  p.soldPrice = curBid;

  // Update team
  team.players.push(p.id);
  team.spent = parseFloat((team.spent + curBid).toFixed(1));

  addLog('🔨 <span class="gr">SOLD!</span> <span class="gl">' + p.name + '</span> → <span style="color:' + team.color + '">' + team.name + '</span> for <span class="gl">' + fmt(curBid) + '</span>');
  showToast('🔨 SOLD! ' + p.name + ' → ' + team.short + ' for ' + fmt(curBid), 'rgba(123,201,80,0.4)');

  // Reset auction state
  curPlayer = null;
  curBid    = 0;
  curTeam   = null;

  renderAll();
}

// ═══════════════════════════════════════════════
// ACTION — MARK UNSOLD
// ═══════════════════════════════════════════════
function markUnsold() {
  if (!curPlayer) return;

  var p     = curPlayer;
  p.status  = 'unsold';

  addLog('<span class="rd">✕ UNSOLD</span> — <span class="gl">' + p.name + '</span> goes unsold at ' + fmt(curBid));
  showToast('✕ ' + p.name + ' goes unsold.', 'rgba(230,57,70,0.4)');

  // Reset auction state
  curPlayer = null;
  curBid    = 0;
  curTeam   = null;

  renderAll();
}

// ═══════════════════════════════════════════════
// ACTION — RESET AUCTION
// ═══════════════════════════════════════════════
function resetAuction() {
  if (!confirm('Reset the entire auction? All bids and results will be cleared.')) return;

  // Reset all data
  teams   = JSON.parse(JSON.stringify(TEAMS_DATA));
  players = PLAYERS_DATA.map(function (p) {
    return Object.assign({}, p, { status: 'available', soldTo: null, soldPrice: null });
  });

  curPlayer = null;
  curBid    = 0;
  curTeam   = null;

  // Reset UI filter state
  filterRole = 'all';
  filterStat = 'all';
  searchQ    = '';
  sortBy     = 'base';

  document.getElementById('log-box').innerHTML = '';
  document.getElementById('search').value      = '';
  document.getElementById('sort-sel').value    = 'base';

  document.querySelectorAll('#role-filters .ftab').forEach(function (b) {
    b.classList.toggle('on', b.dataset.role === 'all');
  });
  document.querySelectorAll('#status-filters .ftab').forEach(function (b) {
    b.classList.toggle('on', b.dataset.status === 'all');
  });

  addLog('🔄 Auction <span class="gl">reset</span>. All 30 players returned to pool.');
  showToast('🔄 Auction has been reset!');
  renderAll();
}

// ═══════════════════════════════════════════════
// INIT — wire up all event listeners
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function () {

  // Clone starting data into mutable state
  teams   = JSON.parse(JSON.stringify(TEAMS_DATA));
  players = PLAYERS_DATA.map(function (p) {
    return Object.assign({}, p, { status: 'available', soldTo: null, soldPrice: null });
  });

  // ── Bid raise buttons ──
  document.getElementById('btn-05').addEventListener('click',  function () { raiseBid(0.5); });
  document.getElementById('btn-1').addEventListener('click',   function () { raiseBid(1); });
  document.getElementById('btn-2').addEventListener('click',   function () { raiseBid(2); });
  document.getElementById('btn-5').addEventListener('click',   function () { raiseBid(5); });

  // ── Sold / Unsold ──
  document.getElementById('btn-sold').addEventListener('click',   markSold);
  document.getElementById('btn-unsold').addEventListener('click', markUnsold);

  // ── Reset ──
  document.getElementById('btn-reset').addEventListener('click', resetAuction);

  // ── Role filter tabs ──
  document.getElementById('role-filters').addEventListener('click', function (e) {
    var btn = e.target.closest('.ftab');
    if (!btn) return;
    document.querySelectorAll('#role-filters .ftab').forEach(function (b) { b.classList.remove('on'); });
    btn.classList.add('on');
    filterRole = btn.dataset.role;
    renderPlayers();
  });

  // ── Status filter tabs ──
  document.getElementById('status-filters').addEventListener('click', function (e) {
    var btn = e.target.closest('.ftab');
    if (!btn) return;
    document.querySelectorAll('#status-filters .ftab').forEach(function (b) { b.classList.remove('on'); });
    btn.classList.add('on');
    filterStat = btn.dataset.status;
    renderPlayers();
  });

  // ── Search ──
  document.getElementById('search').addEventListener('input', function (e) {
    searchQ = e.target.value.trim().toLowerCase();
    renderPlayers();
  });

  // ── Sort ──
  document.getElementById('sort-sel').addEventListener('change', function (e) {
    sortBy = e.target.value;
    renderPlayers();
  });

  // ── Welcome log messages ──
  addLog('🏟️ Welcome to <span class="gl">IPL Mega Auction 2025</span> at Narendra Modi Stadium, Ahmedabad!');
  addLog('ℹ️ Click <span class="gl">🔔 Put to Auction</span> on any player card, then select a team to bid.');

  // ── Initial render ──
  renderAll();
});
