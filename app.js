(() => {
  const DATA = window.TRIP_DATA;
  const STORAGE_SHOP = "tokyo2026_shop_checked_v1";
  const STORAGE_CUSTOM_SHOP = "tokyo2026_shop_custom_v1";
  const STORAGE_RATE = "tokyo2026_fx_rate_v1";

  let currentDay = 1;
  let currentTab = "itinerary";
  let fullMapFilter = "all"; // 'all' or day number
  let inlineMap = null;
  let fullMap = null;
  let inlineMarkers = {};
  let inlineLayerGroup = null;
  let fullLayerGroup = null;
  let unlockedSecret = null;

  const CAT_LABEL = {
    sight: "景點",
    food: "美食",
    shop: "購物",
    hotel: "住宿",
    transport: "交通"
  };

  const CAT_COLOR = {
    sight: "#1e3a5f",
    food: "#d97706",
    shop: "#be185d",
    hotel: "#0f766e",
    transport: "#4f46e5"
  };

  function gmapsUrl(query, lat, lng) {
    if (query) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`已複製 ${label}`);
    }).catch(() => {
      showToast("複製失敗，請長按文字手動複製");
    });
  }

  function createPinIcon(num, color) {
    return L.divIcon({
      className: "",
      html: `<div class="custom-pin" style="background:${color}"><span>${num}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -28]
    });
  }

  // ---------- TABS ----------
  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll(".view-section").forEach(s => s.classList.remove("active"));
    document.getElementById(`view-${tab}`).classList.add("active");

    document.querySelectorAll("[data-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });

    if (tab === "itinerary" && inlineMap) {
      setTimeout(() => {
        inlineMap.invalidateSize();
        renderInlineMap(currentDay);
      }, 80);
    }
    if (tab === "map") {
      initFullMap();
      setTimeout(() => {
        fullMap.invalidateSize();
        renderFullMap(fullMapFilter);
      }, 80);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- DAY STRIP & ITINERARY ----------
  function renderDayStrip() {
    const strip = document.getElementById("dayStrip");
    strip.innerHTML = DATA.days.map(d => `
      <button class="day-pill ${d.day === currentDay ? "active" : ""}" data-day="${d.day}">
        <span class="dp-top">DAY ${d.day}</span>
        <span class="dp-date">${d.date.split(" ")[0]}</span>
        <span class="dp-city">${d.region}</span>
      </button>
    `).join("");

    strip.querySelectorAll(".day-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        currentDay = Number(btn.dataset.day);
        renderDayStrip();
        renderDayContent(currentDay);
      });
    });
  }

  function renderDayContent(dayNum) {
    const dayObj = DATA.days.find(d => d.day === dayNum);
    if (!dayObj) return;

    // Banner
    const firstSpot = dayObj.spots[0];
    const lastSpot = dayObj.spots[dayObj.spots.length - 1];
    const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(firstSpot.mapQuery)}&destination=${encodeURIComponent(lastSpot.mapQuery)}&travelmode=transit`;

    document.getElementById("dayBanner").innerHTML = `
      <div class="day-banner-top">
        <span class="day-badge">DAY ${dayObj.day}・${dayObj.date}・${dayObj.region}</span>
        <span class="stay-badge">🏠 ${dayObj.stay}</span>
      </div>
      <h2>${dayObj.title}</h2>
      <p>${dayObj.summary}</p>
      <div class="day-banner-actions">
        <a class="btn btn-map" href="${routeUrl}" target="_blank" rel="noopener">🧭 Google Maps 當日路線</a>
        <button class="btn" id="centerDayMapBtn">📍 定位今日地圖</button>
      </div>
    `;

    document.getElementById("centerDayMapBtn").addEventListener("click", () => {
      renderInlineMap(dayNum);
      document.getElementById("inlineMap").scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // Spots
    const spotList = document.getElementById("spotList");
    spotList.innerHTML = dayObj.spots.map((spot, idx) => {
      const num = idx + 1;
      const mapsLink = gmapsUrl(spot.mapQuery, spot.lat, spot.lng);
      const extraLinks = (spot.links || []).map(l =>
        `<a class="btn btn-link" href="${l.url}" target="_blank" rel="noopener">🔗 ${l.label}</a>`
      ).join("");

      return `
        <article class="spot-card cat-${spot.category} ${spot.isBackup ? "is-backup" : ""}">
          <div class="spot-card-head">
            <div class="spot-num">${num}</div>
            <div class="spot-meta">
              <div class="spot-tags">
                <span class="spot-time">${spot.time}</span>
                <span class="spot-cat-pill">${CAT_LABEL[spot.category] || "行程"}</span>
                ${spot.isBackup ? `<span class="spot-backup-pill">備案</span>` : ""}
              </div>
              <h3 class="spot-title">${spot.name}</h3>
              <p class="spot-notes">${spot.notes}</p>
            </div>
          </div>
          <div class="spot-actions">
            <a class="btn btn-map" href="${mapsLink}" target="_blank" rel="noopener">🗺️ Google Maps 導航</a>
            <button class="btn focus-pin-btn" data-id="${spot.id}">📍 地圖定位</button>
            ${extraLinks}
          </div>
        </article>
      `;
    }).join("");

    spotList.querySelectorAll(".focus-pin-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const marker = inlineMarkers[btn.dataset.id];
        if (marker && inlineMap) {
          inlineMap.setView(marker.getLatLng(), 15, { animate: true });
          marker.openPopup();
          document.getElementById("inlineMap").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    document.getElementById("inlineMapTitle").textContent = `📍 Day ${dayObj.day}（${dayObj.region}）地圖`;
    renderInlineMap(dayNum);
  }

  // ---------- MAPS ----------
  function addBaseLayers(mapInstance) {
    const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    });
    const gsiPale = L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://maps.gsi.go.jp/development/ichiran.html">國土地理院</a>',
      maxZoom: 18
    });
    osm.addTo(mapInstance);
    L.control.layers({
      "街道地圖 (OSM)": osm,
      "日本淡色地圖 (國土地理院)": gsiPale
    }, null, { position: "topright" }).addTo(mapInstance);
  }

  function initInlineMap() {
    if (inlineMap) return;
    inlineMap = L.map("inlineMap", { zoomControl: true }).setView([35.6945, 139.7968], 12);
    addBaseLayers(inlineMap);
    inlineLayerGroup = L.layerGroup().addTo(inlineMap);
  }

  function renderInlineMap(dayNum) {
    initInlineMap();
    inlineLayerGroup.clearLayers();
    inlineMarkers = {};

    const dayObj = DATA.days.find(d => d.day === dayNum);
    if (!dayObj) return;

    const coords = [];
    dayObj.spots.forEach((spot, idx) => {
      const latlng = [spot.lat, spot.lng];
      coords.push(latlng);
      const color = CAT_COLOR[spot.category] || dayObj.color;
      const m = L.marker(latlng, { icon: createPinIcon(idx + 1, color) });
      m.bindPopup(`
        <div style="min-width:180px;font-family:'Noto Sans TC',sans-serif;">
          <strong style="font-size:0.92rem;">${idx + 1}. ${spot.name}</strong><br/>
          <span style="font-size:0.78rem;color:#555;">${spot.time}</span><br/>
          <a href="${gmapsUrl(spot.mapQuery, spot.lat, spot.lng)}" target="_blank" rel="noopener"
             style="display:inline-block;margin-top:6px;padding:4px 9px;background:#1967d2;color:#fff;border-radius:6px;font-size:0.78rem;font-weight:700;">
             Google Maps 導航 →
          </a>
        </div>
      `);
      m.addTo(inlineLayerGroup);
      inlineMarkers[spot.id] = m;
    });

    if (coords.length > 1) {
      L.polyline(coords, {
        color: dayObj.color,
        weight: 3,
        opacity: 0.75,
        dashArray: "6, 8"
      }).addTo(inlineLayerGroup);
      inlineMap.fitBounds(L.latLngBounds(coords), { padding: [36, 36], maxZoom: 14 });
    } else if (coords.length === 1) {
      inlineMap.setView(coords[0], 13);
    }
  }

  function initFullMap() {
    if (fullMap) return;
    fullMap = L.map("fullMap", { zoomControl: true }).setView([38.5, 140.2], 6);
    addBaseLayers(fullMap);
    fullLayerGroup = L.layerGroup().addTo(fullMap);
    renderMapFilterStrip();
  }

  function renderMapFilterStrip() {
    const strip = document.getElementById("mapFilterStrip");
    const pills = [
      `<button class="day-pill ${fullMapFilter === "all" ? "active" : ""}" data-filter="all">
        <span class="dp-top">OVERVIEW</span>
        <span class="dp-date">全行程總覽</span>
        <span class="dp-city">東京⇄北海道</span>
      </button>`,
      ...DATA.days.map(d => `
        <button class="day-pill ${fullMapFilter === d.day ? "active" : ""}" data-filter="${d.day}">
          <span class="dp-top">DAY ${d.day}</span>
          <span class="dp-date">${d.date.split(" ")[0]}</span>
          <span class="dp-city">${d.region}</span>
        </button>
      `)
    ];
    strip.innerHTML = pills.join("");
    strip.querySelectorAll(".day-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        fullMapFilter = btn.dataset.filter === "all" ? "all" : Number(btn.dataset.filter);
        renderMapFilterStrip();
        renderFullMap(fullMapFilter);
      });
    });
  }

  function renderFullMap(filter) {
    if (!fullMap) return;
    fullLayerGroup.clearLayers();
    const coords = [];

    const targetDays = filter === "all" ? DATA.days : DATA.days.filter(d => d.day === filter);
    targetDays.forEach(d => {
      const dayCoords = [];
      d.spots.forEach((spot, idx) => {
        const latlng = [spot.lat, spot.lng];
        coords.push(latlng);
        dayCoords.push(latlng);
        const label = filter === "all" ? `D${d.day}` : `${idx + 1}`;
        const m = L.marker(latlng, { icon: createPinIcon(label, d.color) });
        m.bindPopup(`
          <div style="min-width:190px;font-family:'Noto Sans TC',sans-serif;">
            <span style="font-size:0.72rem;font-weight:700;color:${d.color};">Day ${d.day}・${d.date}</span><br/>
            <strong style="font-size:0.92rem;">${spot.name}</strong><br/>
            <span style="font-size:0.78rem;color:#555;">${spot.notes.slice(0, 60)}${spot.notes.length > 60 ? "..." : ""}</span><br/>
            <a href="${gmapsUrl(spot.mapQuery, spot.lat, spot.lng)}" target="_blank" rel="noopener"
               style="display:inline-block;margin-top:6px;padding:4px 9px;background:#1967d2;color:#fff;border-radius:6px;font-size:0.78rem;font-weight:700;">
               Google Maps 導航 →
            </a>
          </div>
        `);
        m.addTo(fullLayerGroup);
      });

      if (filter !== "all" && dayCoords.length > 1) {
        L.polyline(dayCoords, { color: d.color, weight: 3, opacity: 0.8, dashArray: "6,8" }).addTo(fullLayerGroup);
      }
    });

    if (filter === "all") {
      // Shinkansen grand loop line
      const grandRoute = [
        [35.7141, 139.7774], // Ueno
        [40.8287, 140.7347], // Aomori
        [40.6080, 140.4638], // Hirosaki
        [40.8287, 140.7347], // Aomori
        [41.7737, 140.7264], // Hakodate
        [38.2601, 140.8824], // Sendai
        [35.6997, 139.8142]  // Tokyo Kinshicho
      ];
      L.polyline(grandRoute, { color: "#1e3a5f", weight: 3.5, opacity: 0.7, dashArray: "8, 8" }).addTo(fullLayerGroup);
    }

    if (coords.length > 0) {
      fullMap.fitBounds(L.latLngBounds(coords), { padding: [36, 36], maxZoom: filter === "all" ? 10 : 14 });
    }
  }

  // ---------- SHOPPING LIST ----------
  function getShopChecked() {
    try { return JSON.parse(localStorage.getItem(STORAGE_SHOP) || "{}"); }
    catch { return {}; }
  }

  function saveShopChecked(obj) {
    localStorage.setItem(STORAGE_SHOP, JSON.stringify(obj));
  }

  function getCustomItems() {
    try { return JSON.parse(localStorage.getItem(STORAGE_CUSTOM_SHOP) || "[]"); }
    catch { return []; }
  }

  function saveCustomItems(arr) {
    localStorage.setItem(STORAGE_CUSTOM_SHOP, JSON.stringify(arr));
  }

  function renderShopping() {
    const checkedMap = getShopChecked();
    const customItems = getCustomItems();

    const groups = [...DATA.shoppingList];
    if (customItems.length > 0) {
      groups.unshift({
        group: "📝 自己新增的待買項目",
        items: customItems,
        isCustom: true
      });
    }

    let total = 0;
    let done = 0;

    const container = document.getElementById("shoppingGroups");
    container.innerHTML = groups.map(g => `
      <div class="card">
        <h3>${g.group}</h3>
        <div>
          ${g.items.map(item => {
            total++;
            const isChecked = !!checkedMap[item.id];
            if (isChecked) done++;
            return `
              <label class="check-item ${isChecked ? "checked" : ""}">
                <input type="checkbox" data-id="${item.id}" ${isChecked ? "checked" : ""} />
                <span style="flex:1;font-size:0.92rem;">${item.text}</span>
                ${g.isCustom ? `<button type="button" class="btn del-custom-btn" data-id="${item.id}" style="padding:2px 7px;font-size:0.72rem;">✕</button>` : ""}
              </label>
            `;
          }).join("")}
        </div>
      </div>
    `).join("");

    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("shopProgressText").textContent = `已完成 ${done} / ${total} 項 (${pct}%)`;
    document.getElementById("shopProgressFill").style.width = `${pct}%`;

    container.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.addEventListener("change", () => {
        const map = getShopChecked();
        map[cb.dataset.id] = cb.checked;
        saveShopChecked(map);
        renderShopping();
      });
    });

    container.querySelectorAll(".del-custom-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const next = getCustomItems().filter(i => i.id !== btn.dataset.id);
        saveCustomItems(next);
        renderShopping();
      });
    });

    // Ref Photos
    document.getElementById("refPhotoGrid").innerHTML = DATA.refImages.map((img, i) => `
      <div class="photo-card" data-idx="${i}">
        <img src="${img.src}" alt="${img.title}" loading="lazy" />
        <div class="photo-card-body">
          <strong>${img.title}</strong>
          <small>${img.caption}</small>
        </div>
      </div>
    `).join("");

    document.querySelectorAll(".photo-card").forEach(card => {
      card.addEventListener("click", () => {
        const img = DATA.refImages[Number(card.dataset.idx)];
        document.getElementById("lightboxImg").src = img.src;
        document.getElementById("lightboxTitle").textContent = img.title;
        document.getElementById("lightboxCaption").textContent = img.caption;
        document.getElementById("lightboxModal").classList.add("open");
      });
    });
  }

  // ---------- INFO TAB ----------
  function renderInfoTab() {
    document.getElementById("flightGrid").innerHTML = DATA.flights.map(f => `
      <div class="flight-box">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;color:var(--primary);">
          <span>${f.dir}・${f.date}</span>
          <span>${f.flightNo}</span>
        </div>
        <div class="flight-route">
          <span>${f.from}<br/><small style="font-weight:600;color:var(--ink-muted);">${f.fromTime}</small></span>
          <span>✈️</span>
          <span style="text-align:right;">${f.to}<br/><small style="font-weight:600;color:var(--ink-muted);">${f.toTime}</small></span>
        </div>
        <div style="font-size:0.8rem;color:var(--ink-muted);">${f.airline}｜${f.cost}</div>
      </div>
    `).join("");

    document.getElementById("hotelList").innerHTML = DATA.hotels.map(h => `
      <div class="hotel-item">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span class="day-badge">${h.dates}</span>
          <strong style="color:var(--accent);font-size:0.9rem;">${h.price}</strong>
        </div>
        <div style="font-weight:800;font-size:1rem;margin-top:6px;">${h.name}</div>
        <div style="font-size:0.84rem;color:var(--ink-muted);margin-top:2px;">🍽️ ${h.breakfast}</div>
        <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:2px;">📍 ${h.addressDisplay}</div>
        <div style="margin-top:8px;display:flex;gap:7px;flex-wrap:wrap;">
          <a class="btn btn-map" href="${gmapsUrl(h.mapQuery, h.lat, h.lng)}" target="_blank" rel="noopener">🗺️ Google Maps</a>
          ${h.link ? `<a class="btn btn-link" href="${h.link}" target="_blank" rel="noopener">🔗 飯店官網</a>` : ""}
        </div>
      </div>
    `).join("");

    document.getElementById("passList").innerHTML = DATA.passes.map(p => `
      <div class="hotel-item">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:0.95rem;">${p.name}</strong>
          <span style="font-size:0.85rem;font-weight:700;color:var(--teal);">${p.price}</span>
        </div>
        <p style="margin:4px 0 6px;font-size:0.84rem;color:var(--ink-muted);">${p.note}</p>
        ${p.link ? `<a class="btn btn-link" href="${p.link}" target="_blank" rel="noopener">🔗 官方資訊</a>` : ""}
      </div>
    `).join("");
  }

  // ---------- AES-256-GCM VAULT ----------
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function decryptVault(pin) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      "raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]
    );
    const key = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: b64ToBytes(DATA.encryptedVault.salt),
        iterations: 100000,
        hash: "SHA-256"
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64ToBytes(DATA.encryptedVault.iv) },
      key,
      b64ToBytes(DATA.encryptedVault.data)
    );
    return JSON.parse(new TextDecoder().decode(decrypted));
  }

  function renderVaultUnlocked(secret) {
    unlockedSecret = secret;
    const el = document.getElementById("vaultUnlockedContent");
    el.style.display = "block";
    document.getElementById("vaultHint").textContent = "✅ 已於本機解鎖，點擊右側按鈕可快速複製。";
    document.getElementById("vaultToggleBtn").style.display = "none";
    document.getElementById("vaultLockBtn").style.display = "inline-flex";

    const group1 = [
      { label: "華航訂位代號 (PNR)", val: secret.flightPnr },
      { label: "兩國 Airbnb 預訂代碼", val: secret.airbnbCode },
      { label: "兩國 Airbnb 房號", val: secret.airbnbRoom },
      { label: "兩國房門密碼 (Password)", val: secret.airbnbPassword },
      { label: "兩國 Airbnb 完整地址", val: secret.airbnbAddress, isAddr: true }
    ];

    const group2 = secret.kiyoRoom ? [
      { label: "Kiyo Skytree 房號", val: secret.kiyoRoom },
      { label: "1F 大門自動鎖密碼", val: secret.kiyoEntrance, note: secret.kiyoEntranceNote, copyVal: secret.kiyoEntrance.replace(/\D/g, "") },
      { label: "3F 鑰匙密碼盒", val: secret.kiyoKeybox, note: secret.kiyoKeyboxNote },
      { label: "聯絡電話 ①", val: secret.kiyoPhones[0], isPhone: true },
      { label: "聯絡電話 ②", val: secret.kiyoPhones[1], isPhone: true },
      { label: "飯店地址", val: secret.kiyoAddress, isAddr: true }
    ] : [];

    const allFields = [...group1, ...group2];

    const renderGroup = (title, items, offset) => `
      <div style="margin-top:14px;font-size:0.86rem;font-weight:800;color:#93c5fd;">${title}</div>
      <div class="vault-grid">${items.map((f, idx) => {
        const i = offset + idx;
        return `
          <div class="vault-field">
            <label>${f.label}</label>
            <div class="vault-val-row">
              <code>${f.val}</code>
              <button class="btn copy-secret-btn" data-idx="${i}" style="padding:4px 8px;font-size:0.75rem;">複製</button>
            </div>
            ${f.note ? `<div style="font-size:0.75rem;color:#cbd5e1;margin-top:4px;">💡 ${f.note}</div>` : ""}
            ${f.isAddr ? `<a class="btn btn-map" style="margin-top:8px;padding:4px 9px;font-size:0.75rem;" href="${gmapsUrl(f.val)}" target="_blank" rel="noopener">🗺️ 精準地址導航</a>` : ""}
            ${f.isPhone ? `<a class="btn btn-link" style="margin-top:8px;padding:4px 9px;font-size:0.75rem;" href="tel:${f.val}">📞 直接撥打</a>` : ""}
          </div>
        `;
      }).join("")}</div>
    `;

    el.innerHTML =
      renderGroup("✈️ 機票 ＆ 🏠 兩國 Airbnb（12/04–12/08）", group1, 0) +
      (group2.length ? renderGroup("🏨 錦糸町 Kiyo Skytree Hotel（12/12–12/13）", group2, group1.length) : "") +
      (secret.kiyoRules ? `<div style="margin-top:10px;padding:10px 12px;background:rgba(255,255,255,0.06);border-radius:10px;font-size:0.78rem;color:#e2e8f0;line-height:1.6;">📋 <strong>入住／退房須知：</strong>${secret.kiyoRules}</div>` : "");

    el.querySelectorAll(".copy-secret-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const f = allFields[Number(btn.dataset.idx)];
        copyText(f.copyVal || f.val, f.label);
      });
    });
  }

  function lockVault() {
    unlockedSecret = null;
    document.getElementById("vaultUnlockedContent").style.display = "none";
    document.getElementById("vaultUnlockedContent").innerHTML = "";
    document.getElementById("vaultHint").textContent = "機票訂位代號、Airbnb 預訂代碼、詳細門牌與房門密碼皆以 AES-256 加密存放，輸入 4 碼 PIN 即可於本機解鎖。";
    document.getElementById("vaultToggleBtn").style.display = "inline-flex";
    document.getElementById("vaultLockBtn").style.display = "none";
    showToast("已重新上鎖");
  }

  // ---------- CURRENCY CALCULATOR ----------
  function initCalculator() {
    const rateInput = document.getElementById("rateInput");
    const jpyInput = document.getElementById("jpyInput");
    const twdOutput = document.getElementById("twdOutput");

    const savedRate = Number(localStorage.getItem(STORAGE_RATE)) || DATA.meta.defaultExchangeRate;
    rateInput.value = savedRate;

    function update() {
      const jpy = Number(jpyInput.value) || 0;
      const rate = Number(rateInput.value) || DATA.meta.defaultExchangeRate;
      localStorage.setItem(STORAGE_RATE, rate);
      twdOutput.textContent = `NT$ ${Math.round(jpy * rate).toLocaleString()}`;
    }

    jpyInput.addEventListener("input", update);
    rateInput.addEventListener("input", update);
    document.querySelectorAll(".calc-quick").forEach(btn => {
      btn.addEventListener("click", () => {
        jpyInput.value = btn.dataset.val;
        update();
      });
    });
  }

  // ---------- INIT EVENTS ----------
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("expandMapBtn").addEventListener("click", () => {
    fullMapFilter = currentDay;
    switchTab("map");
  });

  // Shopping actions
  document.getElementById("addShopBtn").addEventListener("click", () => {
    const input = document.getElementById("newShopInput");
    const val = input.value.trim();
    if (!val) return;
    const arr = getCustomItems();
    arr.push({ id: "c_" + Date.now(), text: val });
    saveCustomItems(arr);
    input.value = "";
    renderShopping();
    showToast("已加入必買清單");
  });

  document.getElementById("newShopInput").addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("addShopBtn").click();
  });

  document.getElementById("resetShopBtn").addEventListener("click", () => {
    if (confirm("確定要清除所有已勾選的購物項目嗎？")) {
      saveShopChecked({});
      renderShopping();
      showToast("已重設勾選狀態");
    }
  });

  // Modals
  function openPinModal() {
    if (unlockedSecret) {
      switchTab("info");
      return;
    }
    document.getElementById("pinError").style.display = "none";
    document.getElementById("pinInput").value = "";
    document.getElementById("pinModal").classList.add("open");
    setTimeout(() => document.getElementById("pinInput").focus(), 100);
  }

  document.getElementById("openVaultBtn").addEventListener("click", openPinModal);
  document.getElementById("vaultToggleBtn").addEventListener("click", openPinModal);
  document.getElementById("vaultLockBtn").addEventListener("click", lockVault);
  document.getElementById("closePinModal").addEventListener("click", () => {
    document.getElementById("pinModal").classList.remove("open");
  });

  async function tryUnlock() {
    const pin = document.getElementById("pinInput").value.trim();
    try {
      const secret = await decryptVault(pin);
      document.getElementById("pinModal").classList.remove("open");
      renderVaultUnlocked(secret);
      switchTab("info");
      showToast("🔓 已解鎖私密預訂資訊");
    } catch {
      document.getElementById("pinError").style.display = "block";
    }
  }

  document.getElementById("submitPinBtn").addEventListener("click", tryUnlock);
  document.getElementById("pinInput").addEventListener("keydown", e => {
    if (e.key === "Enter") tryUnlock();
  });

  document.getElementById("openCalcBtn").addEventListener("click", () => {
    document.getElementById("calcModal").classList.add("open");
    setTimeout(() => document.getElementById("jpyInput").focus(), 100);
  });
  document.getElementById("closeCalcModal").addEventListener("click", () => {
    document.getElementById("calcModal").classList.remove("open");
  });
  document.getElementById("closeLightbox").addEventListener("click", () => {
    document.getElementById("lightboxModal").classList.remove("open");
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  // Boot
  renderDayStrip();
  renderDayContent(1);
  renderShopping();
  renderInfoTab();
  initCalculator();
})();
