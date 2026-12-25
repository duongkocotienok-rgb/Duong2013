// [tên, cấp mở, sự kiện, ảnh]
const maps = [
    ["Hồ Làng",1,false,"map hồ làng.webp"],
    ["Biển Sâu",10,false,"map biển sâu.webp"],
    ["Rừng Cổ Đại",25,false,"map rừng cổ đại.webp"],
    ["Ngũ Long",45,false,"map ngũ long.webp"],
    ["Địa Ngục - Thiên Đình",70,false,"map địa ngục, thiên đình.webp"],
    ["Tinh Hà",100,false,"map tinh hà.webp"],
    ["Tứ Linh",150,false,"map tứ linh.webp"],
    ["Noel",50,true,"map noel.webp"],
    ["Tết",50,true,"map tết.webp"]
];

// [tên, ảnh, độ hiếm, kg min, kg max, vàng/kg, EXP, bản đồ]
const fish = [
["Cá chấm","cá chám.webp","Common",.2,1.2,8,8,"Hồ Làng"],
["Cá bạc","cá bạc.webp","Common",.2,1.2,8,8,"Hồ Làng"],
["Cá chép vàng","cá chép vàng.webp","Uncommon",.5,2.5,14,12,"Hồ Làng"],
["Cá diêu hồng","cá diêu hồng.webp","Uncommon",.4,2,12,10,"Hồ Làng"],
["Koi lỗ","koi lỏ.webp","Rare",.5,2.5,28,18,"Hồ Làng"],
["Cá rô đột biến","cá rô đột biến.webp","Epic",1,4,55,28,"Hồ Làng"],
["Cá độc","cá độc.webp","Uncommon",1,3,50,24,"Biển Sâu"],
["Cá robot","cá robot.webp","Rare",2,5,65,30,"Biển Sâu"],
["Băng ngư","băng ngư.webp","Rare",2,6,95,42,"Biển Sâu"],
["Thủy ngư","thủy ngư.webp","Rare",2,6,95,42,"Biển Sâu"],
["Cá gỗ hóa thạch","cá gỗ hóa thạch.webp","Epic",3,8,170,55,"Biển Sâu"],
["Cá mập quỷ","cá mập quỷ.webp","Epic",8,22,190,65,"Biển Sâu"],
["Cá độc (biến thể cao cấp)","cá độc.webp","Legendary",5,15,420,110,"Biển Sâu"],
["Mộc ngư","mộc ngư.webp","Rare",2,6,115,50,"Rừng Cổ Đại"],
["Cổ đại ngư","cổ đại ngư.webp","Rare",2,6,120,52,"Rừng Cổ Đại"],
["Cổ thụ ngư","cổ thụ ngư.webp","Epic",4,10,180,62,"Rừng Cổ Đại"],
["Ảnh ngư","ảnh ngư.webp","Epic",3,8,170,60,"Rừng Cổ Đại"],
["Mộc long ngư","mộc long ngư.webp","Legendary",5,12,240,75,"Rừng Cổ Đại"],
["Ảnh long ngư","ảnh long ngư.webp","Legendary",5,12,240,75,"Rừng Cổ Đại"],
["Hỏa ngư","hỏa ngư.webp","Rare",2,6,110,48,"Ngũ Long"],
["Lôi ngư","lôi ngư.webp","Rare",2,6,105,46,"Ngũ Long"],
["Hắc viêm ngư","hắc viêm ngư.webp","Epic",12,30,1000,220,"Ngũ Long"],
["Băng long ngư","băng long ngư.webp","Legendary",5,12,220,70,"Ngũ Long"],
["Hỏa long ngư","hỏa long ngư.webp","Legendary",5,12,240,75,"Ngũ Long"],
["Thủy long ngư","thủy long ngư.webp","Legendary",5,12,220,70,"Ngũ Long"],
["Lôi long ngư","lôi long ngư.webp","Legendary",5,12,240,75,"Ngũ Long"],
["Thanh long ngư","thanh long ngư.webp","Divine",15,35,1500,300,"Ngũ Long"],
["Quỷ ngư","quỷ ngư.webp","Rare",5,12,380,95,"Địa Ngục - Thiên Đình"],
["Thiên ngư","thiên ngư.webp","Rare",5,12,420,100,"Địa Ngục - Thiên Đình"],
["Quỷ thần ngư","quỷ thần ngư.webp","Divine",8,20,700,150,"Địa Ngục - Thiên Đình"],
["Quang thiên ngư","quang thiên ngư.webp","Epic",10,25,900,200,"Địa Ngục - Thiên Đình"],
["Độc long ngư","độc long ngư.webp","Legendary",12,30,1100,230,"Địa Ngục - Thiên Đình"],
["Minh chung ngư đế","minh chung ngư đế.webp","Divine",20,50,1800,350,"Địa Ngục - Thiên Đình"],
["Thanh long","thanh long.webp","Divine",20,45,1800,350,"Tứ Linh"],
["Bạch hổ","bạch hổ.webp","Divine",15,35,1500,300,"Tứ Linh"],
["Chu tước","chu tước.webp","Divine",15,35,1600,320,"Tứ Linh"],
["Kim Quy","huyền vũ.webp","Divine",25,55,2000,380,"Tứ Linh"],
["Kỳ lân","kỳ lân.webp","Divine",18,40,1750,340,"Tứ Linh"],
["Sáng Thế Ngư","sáng thế ngư.webp","Secret",40,100,6000,800,"Tứ Linh"],
["Thiên Tinh Kình","Thiên Tinh Kình.webp","Legendary",20,60,650,150,"Tinh Hà"],
["Ngân hà ngư","ngân hà ngư.webp","Legendary",18,55,700,160,"Tinh Hà"],
["Tinh tú ngư","tinh tú ngư.webp","Legendary",16,50,750,170,"Tinh Hà"],
["Vũ trụ ngư","vũ trụ ngư.webp","Epic",25,70,900,190,"Tinh Hà"],
["Hư vô ngư","hư vô ngư.webp","Divine",30,80,2200,420,"Tinh Hà"],
["Hỗn độn ngư","hỗn độn ngư.webp","Divine",35,90,2500,450,"Tinh Hà"],
["Ngư heo Noel","ngư heo noel.webp","Rare",2,5,45,25,"Noel"],
["Kẹo ngư","kẹo ngư.webp","Rare",1,3,75,35,"Noel"],
["Noel cá","noel cá.webp","Epic",1,4,80,38,"Noel"],
["Noel ngư","noel ngư.webp","Epic",3,8,180,65,"Noel"],
["Noel long ngư","noel long ngư.webp","Legendary",5,12,250,80,"Noel"],
["Noel kinh ngư","noel kình.webp","Divine",18,50,700,160,"Noel"],
["Lân ngư","lân ngư.webp","Divine",8,20,500,130,"Tết"]
];

// [tên, giá, sức kéo, may mắn %, ảnh, bản đồ] - mở khoá theo cấp của bản đồ
const rods = [
["Cần Gỗ",0,10,1,"cần gỗ.webp","Hồ Làng"],
["Cần Tre",500,20,3,"cần tre.webp","Hồ Làng"],
["Cần Sắt",2000,35,5,"cần sắt.webp","Hồ Làng"],
["Cần Vỏ Sò",5000,50,8,"cần vỏ sò.webp","Biển Sâu"],
["Cần Công Nghệ",8000,60,10,"cần công nghệ.webp","Biển Sâu"],
["Cần Băng",12000,70,12,"cần băng.webp","Biển Sâu"],
["Cần Thủy",16000,80,14,"cần thủy.webp","Biển Sâu"],
["Cần Cổ Thụ",25000,95,16,"cần cổ thụ.webp","Rừng Cổ Đại"],
["Cần Độc",32000,110,18,"cần độc.webp","Rừng Cổ Đại"],
["Cần Ảnh",40000,125,20,"cần ảnh.webp","Rừng Cổ Đại"],
["Cần Cổ Đại",50000,140,22,"cần cổ đại.webp","Rừng Cổ Đại"],
["Cần Mộc Long",70000,160,25,"cần mộc long.webp","Ngũ Long"],
["Cần Băng Hỏa Thủy Long",90000,185,28,"cần băng hỏa thủy long.webp","Ngũ Long"],
["Cần Thanh Long",120000,210,32,"cần thanh long.webp","Ngũ Long"],
["Cần Thiên Thần",160000,235,35,"cần thiên thần.webp","Địa Ngục - Thiên Đình"],
["Cần Ác Quỷ",200000,255,38,"cần ác quỷ.webp","Địa Ngục - Thiên Đình"],
["Cần Thần Quỷ",250000,280,42,"cần thần quỷ.webp","Địa Ngục - Thiên Đình"],
["Cần Minh Chung Long Đế",320000,310,46,"cần minh chung long đế.webp","Địa Ngục - Thiên Đình"],
["Cần Vũ Trụ",600000,370,56,"cần vũ trụ.webp","Tinh Hà"],
["Cần Hư Vô",800000,400,60,"cần hư vô.webp","Tinh Hà"],
["Cần Hỗn Độn",1100000,430,64,"cần hỗn độn.webp","Tinh Hà"],
["Cần Sáng Thế",1500000,470,70,"cần sáng thế.webp","Tinh Hà"],
["Cần Tứ Linh",2000000,520,80,"cần tứ linh.webp","Tứ Linh"],
["Cần Noel (Limited)",50000,150,25,"cần noel.webp","Noel"],
["Cần Tết (Limited)",50000,150,25,"cần tết.webp","Tết"]
];

const S = {
    gold: 999999999, level: 999, xp: 0, rod: 0, bait: Infinity,
    map: "Hồ Làng", limitedEvents: true,
    bag: [], seen: fish.reduce((seen, f) => { seen[f[0]] = true; return seen; }, {}), mission: 0, claimed: false,
    cast: false, bite: false, fight: false,
    hp: 0, maxHp: 0, tension: 0, fish: null, weight: 0
};

// Tuỳ chọn cheat
const C = { forceFish: "", bite: false, noBreak: false, autoWin: false, autoCast: false, skipModal: false };

const rarityNames = {
    Common: "⚪ Thường", Uncommon: "🟢 Không phổ biến", Rare: "🔵 Hiếm",
    Epic: "🟣 Sử thi", Legendary: "🟠 Huyền thoại", Divine: "🔴 Thần thoại", Secret: "🔮 Bí mật"
};
const rarityWeight = { Common: 45, Uncommon: 25, Rare: 15, Epic: 9, Legendary: 5, Divine: 1, Secret: .05 };
const shownFish = () => fish.filter(f => f[2] !== "Secret" || S.seen[f[0]]);

const $ = id => document.getElementById(id);
const img = f => "assets/fish/" + encodeURIComponent(f);
const rodImg = f => "assets/rod/" + encodeURIComponent(f);
const rodLevel = r => maps.find(m => m[0] === r[5])[1];
const rodOpen = r => S.level >= rodLevel(r);
const fmt = n => Number.isFinite(n) ? Math.floor(n).toLocaleString("vi-VN") : "∞";
const isOpen = () => true;
const tackle = c => $("tackle").setAttribute("class", c);

let toastTimer, biteTimer, escapeTimer, fightTimer;

function say(t) {
    $("toast").textContent = t;
    $("toast").classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2100);
}

function status(a, b) {
    $("status").textContent = a;
    $("hint").textContent = b;
    $("message").textContent = a;
}

function showFishDetail(index) {
    const f = shownFish()[index];
    if (!f) return;

    const detail = $("fishDetail");
    $("collectionLayout").classList.add("has-detail");
    detail.classList.remove("hide");

    if (!S.seen[f[0]]) {
        detail.innerHTML = `
            <div class="detail-top">
                <small>LOÀI CÁ CHƯA KHÁM PHÁ</small>
                <div class="detail-question">?</div>
                <h3>Chưa khám phá</h3>
            </div>
            <div class="detail-note">
                <small>KHU VỰC XUẤT HIỆN</small>
                <b>${f[7]}</b>
                <p>Hãy câu cá tại khu vực này để ghi nhận loài cá mới.</p>
            </div>`;
        return;
    }

    detail.innerHTML = `
        <div class="detail-top">
            <small>THÔNG TIN LOÀI CÁ</small>
            <img src="${img(f[1])}" alt="" onerror="this.style.opacity=0">
            <h3>${f[0]}</h3>
            <span class="detail-rarity">${rarityNames[f[2]]}</span>
        </div>
        <div class="detail-stats">
            <div class="detail-stat"><small>CÂN NẶNG</small><b>${f[3]}–${f[4]} kg</b></div>
            <div class="detail-stat"><small>GIÁ BÁN</small><b>${fmt(f[5])} vàng/kg</b></div>
            <div class="detail-stat"><small>KINH NGHIỆM</small><b>+${fmt(f[6])} EXP</b></div>
            <div class="detail-stat"><small>ĐỘ HIẾM</small><b>${f[2]}</b></div>
        </div>
        <div class="detail-map"><small>BẢN ĐỒ XUẤT HIỆN</small><b>${f[7]}</b></div>`;
}

function hideFishDetail() {
    $("collectionLayout").classList.remove("has-detail");
    $("fishDetail").classList.add("hide");
}

function render() {
    // Nếu cần đang dùng chưa đủ cấp (ví dụ sau khi đặt lại cấp) thì quay về Cần Gỗ
    if (!rodOpen(rods[S.rod])) S.rod = 0;
    const rod = rods[S.rod];

    $("gold").textContent = fmt(S.gold);
    $("level").textContent = S.level;
    $("mapName").textContent = S.map;

    const map = maps.find(m => m[0] === S.map);
    document.querySelector(".scene").style.background =
        `url("assets/map/${encodeURIComponent(map[3])}") center/cover no-repeat`;

    $("mapSelect").innerHTML = maps.map(m => {
        let label = `${m[0]} · Lv.${m[1]}`;
        if (!isOpen(m)) {
            if (S.level < m[1]) label += " · Chưa mở";
            if (m[2] && !S.limitedEvents) label += " · Sự kiện đóng";
        }
        return `<option value="${m[0]}" ${S.map === m[0] ? "selected" : ""} ${isOpen(m) ? "" : "disabled"}>${label}</option>`;
    }).join("");

    const rodUrl = rodImg(rod[4]);
    if ($("rodImg")) $("rodImg").src = rodUrl;
    if ($("heldRod")) $("heldRod").setAttribute("href", rodUrl); // cần nhân vật cầm trên tay
    $("rodName").textContent = rod[0];
    $("rodStats").textContent = `Sức kéo ${rod[2]} · May mắn +${rod[3]}%`;
    $("xp").textContent = `${S.xp} / ${S.level * 100} EXP`;
    $("xpbar").style.width = S.xp / S.level + "%";
    $("bait").textContent = fmt(S.bait);
    $("buyBait").disabled = !Number.isFinite(S.bait);
    $("buyBait").textContent = Number.isFinite(S.bait) ? "Mua 5 mồi · 50 vàng" : "Mồi câu vô hạn";
    $("count").textContent =
        `${shownFish().filter(f => S.seen[f[0]]).length} / ${shownFish().length} loài đã khám phá`;
    $("missionText").textContent = `${Math.min(3, S.mission)} / 3 cá`;
    $("mission").style.width = Math.min(100, S.mission / 3 * 100) + "%";
    $("claim").disabled = S.mission < 3 || S.claimed;

    const collectionFish = shownFish();
    $("fishGrid").innerHTML = collectionFish.map((f, index) => {
        const got = S.seen[f[0]];
        return `<div class="fish ${got ? "" : "locked"} ${f[2] === "Secret" ? "secret" : ""}"
                    data-fish-index="${index}" tabindex="0" role="button"
                    aria-label="${got ? f[0] : "Cá chưa khám phá"}">
            <img src="${img(f[1])}" alt="" onerror="this.style.opacity=0">
            <b>${got ? f[0] : "Chưa khám phá"}</b>
            <small>${got ? rarityNames[f[2]] : "???"}</small>
        </div>`;
    }).join("");
    hideFishDetail();

    $("shopList").innerHTML = rods.map((r, i) => {
        const open = rodOpen(r), lv = rodLevel(r);
        return `<div class="shopItem ${open ? "" : "locked"}">
            <img src="${rodImg(r[4])}" alt="" onerror="this.style.opacity=0">
            <div>
                <b>${r[0]}</b>
                <small>Sức kéo ${r[2]} · May mắn ${r[3]}%</small>
                <small>${r[5]} · Lv.${lv}</small>
            </div>
            <button data-rod="${i}" ${i === S.rod || !open ? "disabled" : ""}>
                ${i === S.rod ? "Đang dùng" : open ? "Chọn cần câu" : "🔒 Lv." + lv}
            </button>
        </div>`;
    }).join("");

    $("log").innerHTML = S.bag.length
        ? S.bag.slice(-7).reverse().map(c => `
            <div class="logrow">
                <img src="${img(c.f[1])}" alt="">
                <div><b>${c.f[0]}</b><small>${c.w.toFixed(1)} kg · ${rarityNames[c.f[2]]}</small></div>
                <b>${fmt(c.v)} 🪙</b>
            </div>`).join("")
        : "Chưa bắt được cá nào.";
}

function reset() {
    clearTimeout(biteTimer);
    clearTimeout(escapeTimer);
    clearTimeout(fightTimer);
    S.cast = S.bite = S.fight = false;
    tackle("");
    $("cast").disabled = false;
    $("reel").disabled = true;
    $("fight").classList.add("hide");
    $("tensionBox").classList.add("hide");
}

function cast() {
    if (S.cast || S.fight) return;
    if (!S.bait) return say("Hết mồi! Hãy mua thêm.");

    S.bait--;
    S.cast = true;
    $("cast").disabled = true;
    tackle("active");
    status("Đang chờ cá cắn câu...", "Chờ phao rung rồi nhấn KÉO CÂU.");
    render();

    const delay = C.bite ? 300 : 1800 + Math.random() * 3500;
    biteTimer = setTimeout(() => {
        S.bite = true;
        tackle("active bite");
        $("reel").disabled = false;
        status("CÁ ĐÃ CẮN CÂU!", "Nhấn KÉO CÂU ngay!");
        say("Có cá cắn câu!");

        escapeTimer = setTimeout(() => {
            reset();
            status("Cá đã thoát mất!", "Hãy thử lại.");
        }, 4500);
    }, delay);
}

function selectFish() {
    // Cheat: chọn đúng loài cá
    if (C.forceFish) {
        const forced = fish.find(f => f[0] === C.forceFish);
        if (forced) return forced;
    }

    let pool = fish.filter(f => f[7] === S.map);
    const mainMaps = maps.filter(m => !m[2]);
    const index = mainMaps.findIndex(m => m[0] === S.map);

    // 12% cơ hội gặp thêm cá của bản đồ cấp thấp hơn
    if (index > 0 && Math.random() < .12) {
        const lower = mainMaps.slice(0, index).map(m => m[0]);
        pool = pool.concat(fish.filter(f => lower.includes(f[7])));
    }

    let r = Math.random() * pool.reduce((a, f) => a + rarityWeight[f[2]], 0);
    return pool.find(f => (r -= rarityWeight[f[2]]) <= 0) || pool[0];
}

// [máu cá, độ rộng thanh máu (%), lực kéo: % độ căng mỗi giây]
const fightStats = {
    Common: [100, 35, 18], Uncommon: [160, 45, 22], Rare: [260, 55, 27],
    Epic: [450, 70, 33], Legendary: [750, 85, 40], Divine: [1200, 100, 48], Secret: [2200, 100, 58]
};

function startFight() {
    clearTimeout(escapeTimer);
    S.bite = false;
    S.fight = true;
    S.fish = selectFish();
    S.weight = S.fish[3] + Math.random() * (S.fish[4] - S.fish[3]);
    S.maxHp = S.hp = fightStats[S.fish[2]][0];
    S.tension = 0;

    // Cheat: thắng ngay
    if (C.autoWin) return caught();

    tackle("active");
    $("hpBox").style.width = fightStats[S.fish[2]][1] + "%";
    $("fight").classList.remove("hide");
    $("tensionBox").classList.remove("hide");
    status("Đang kéo cá...", "Nhấn KÉO CÂU liên tục để giảm độ căng.");
    loop();
}

function drawFight() {
    $("fishLabel").textContent =
        `Máu cá (${rarityNames[S.fish[2]]}): ${Math.ceil(S.hp)} / ${S.maxHp}`;
    $("hpBar").style.width = S.hp / S.maxHp * 100 + "%";
    $("tensionText").textContent = Math.floor(S.tension) + "%";
    $("tensionBar").style.height = S.tension + "%";
    $("tensionBar").style.background =
        S.tension > 75 ? "#ef5b5b" : S.tension > 50 ? "#ffe17b" : "#53d2a0";
}

// Cá kéo: độ căng tự tăng. Cá càng to kéo càng mạnh, cần càng xịn tăng càng chậm
function loop() {
    if (!S.fight) return;

    const [, , pull] = fightStats[S.fish[2]];
    const size = (S.weight - S.fish[3]) / (S.fish[4] - S.fish[3]); // 0 → 1
    const rodGuard = 1 + rods[S.rod][2] / 200;
    if (!C.noBreak) {
        S.tension = Math.min(100, S.tension + pull * (1 + size * .5) / rodGuard / 20);
    }
    drawFight();

    if (S.tension >= 100) {
        reset();
        status("Đứt cần! Cá chạy mất.", "Hãy nhấn nhanh hơn hoặc dùng cần xịn hơn.");
        say("Đứt cần rồi!");
        return;
    }
    fightTimer = setTimeout(loop, 50);
}

// Mỗi lần nhấn: giảm độ căng và rút máu cá
function pull() {
    S.tension = Math.max(0, S.tension - 7);
    S.hp = Math.max(0, S.hp - 8 * (1 + rods[S.rod][2] / 50));
    drawFight();
    if (S.hp <= 0) {
        clearTimeout(fightTimer);
        caught();
    }
}

// Vàng chỉ nhận khi bán cá
function caught() {
    const f = S.fish;
    const v = Math.round(f[5] * S.weight * (1 + rods[S.rod][3] / 100));

    S.bag.push({ f, w: S.weight, v });
    S.seen[f[0]] = true;
    S.xp += f[6];
    S.mission++;

    while (S.xp >= S.level * 100) {
        S.xp -= S.level * 100;
        S.level++;
        say("Lên cấp " + S.level + "!");
    }
    if (f[2] === "Divine") say("THẦN THOẠI: " + f[0] + "!");
    if (f[2] === "Secret") say("🌌 BÍ MẬT: " + f[0] + "!");

    $("resultImg").src = img(f[1]);
    $("resultName").textContent = f[0];
    $("resultRarity").textContent = rarityNames[f[2]];
    $("resultFacts").textContent = `${S.weight.toFixed(1)} kg · ${fmt(v)} vàng · ${f[6]} EXP`;
    if (!C.skipModal) $("modal").classList.remove("hide");

    reset();
    status("Bắt cá thành công!", "Bạn có thể tiếp tục câu.");
    render();

    if (C.autoCast) setTimeout(cast, C.skipModal ? 200 : 600);
}

/* ===== SỰ KIỆN ===== */
$("cast").onclick = cast;

$("mapSelect").onchange = () => {
    const m = maps.find(m => m[0] === $("mapSelect").value);
    if (!m || !isOpen(m)) return render();
    S.map = m[0];
    reset();
    render();
    status("Sẵn sàng câu cá", "Bạn đang câu tại " + S.map + ".");
};

$("reel").addEventListener("pointerdown", e => {
    e.preventDefault();
    if (S.bite) startFight();
    else if (S.fight) pull();
});

$("modal").onclick = e => {
    if (e.target === $("modal") || e.target === $("continue")) $("modal").classList.add("hide");
};

document.querySelectorAll(".tab").forEach(b => b.onclick = () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === b));
    ["collection", "shop", "cheat"].forEach(id => $(id).classList.toggle("hide", b.dataset.tab !== id));
});

// Rê chuột hoặc chọn một ô cá để mở bảng thông tin ở bên trái kho cá.
let activeFishDetailIndex = null;
const collectionLayout = $("collectionLayout");
collectionLayout.addEventListener("pointerover", e => {
    const card = e.target.closest("[data-fish-index]");
    if (!card || !$("fishGrid").contains(card)) return;
    const index = Number(card.dataset.fishIndex);
    if (activeFishDetailIndex === index) return;
    activeFishDetailIndex = index;
    showFishDetail(index);
});
collectionLayout.addEventListener("click", e => {
    const card = e.target.closest("[data-fish-index]");
    if (!card || !$("fishGrid").contains(card)) return;
    activeFishDetailIndex = Number(card.dataset.fishIndex);
    showFishDetail(activeFishDetailIndex);
});
collectionLayout.addEventListener("focusin", e => {
    const card = e.target.closest("[data-fish-index]");
    if (!card || !$("fishGrid").contains(card)) return;
    activeFishDetailIndex = Number(card.dataset.fishIndex);
    showFishDetail(activeFishDetailIndex);
});
collectionLayout.addEventListener("mouseleave", () => {
    activeFishDetailIndex = null;
    hideFishDetail();
});

$("shopList").onclick = e => {
    const b = e.target.closest("[data-rod]");
    if (!b || b.disabled) return;
    S.rod = +b.dataset.rod;
    render();
    say("Đã chọn " + rods[S.rod][0]);
};

$("buyBait").onclick = () => {
    if (S.gold < 50) return say("Không đủ vàng!");
    S.gold -= 50;
    S.bait += 5;
    render();
    say("Đã mua 5 mồi.");
};

$("sell").onclick = () => {
    if (!S.bag.length) return say("Chưa có cá để bán.");
    const total = S.bag.reduce((a, c) => a + c.v, 0);
    S.bag = [];
    S.gold += total;
    render();
    say("Đã bán cá: +" + fmt(total) + " vàng");
};

$("claim").onclick = () => {
    if (S.mission < 3 || S.claimed) return;
    S.gold += 150;
    S.claimed = true;
    render();
    say("Nhận thưởng nhiệm vụ +150 vàng");
};

/* ===== CHEAT ===== */
$("forceFish").innerHTML = `<option value="">🎲 Ngẫu nhiên theo bản đồ</option>` +
    fish.map(f => `<option value="${f[0]}">${f[0]} · ${rarityNames[f[2]]} · ${f[7]}</option>`).join("");
$("forceFish").onchange = e => {
    C.forceFish = e.target.value;
    say(C.forceFish ? "Sẽ câu: " + C.forceFish : "Câu ngẫu nhiên");
};

document.querySelectorAll("[data-gold]").forEach(b => b.onclick = () => {
    const v = b.dataset.gold;
    if (v === "inf") S.gold = Infinity;
    else if (v === "0") S.gold = 0;
    else S.gold = (Number.isFinite(S.gold) ? S.gold : 0) + Number(v);
    render();
    say("Vàng: " + fmt(S.gold));
});

$("setLevel").onclick = () => {
    const n = Math.max(1, Math.min(9999, parseInt($("levelInput").value) || 1));
    S.level = n;
    S.xp = 0;
    render();
    say("Đã đặt cấp " + n);
};

// Chọn cần có sức kéo cao nhất trong số cần đã mở khoá
$("maxRod").onclick = () => {
    S.rod = rods.reduce((best, r, i) => rodOpen(r) && r[2] > rods[best][2] ? i : best, 0);
    render();
    say("Đã chọn " + rods[S.rod][0]);
};

$("addMission").onclick = () => {
    S.mission = 3;
    render();
    say("Đã hoàn thành nhiệm vụ");
};

$("unlockAll").onclick = () => {
    fish.forEach(f => S.seen[f[0]] = true);
    render();
    say("Đã mở khoá toàn bộ cá");
};

const opts = { optBite: "bite", optNoBreak: "noBreak", optAutoWin: "autoWin", optAutoCast: "autoCast", optSkipModal: "skipModal" };
Object.entries(opts).forEach(([id, key]) => {
    $(id).onchange = e => {
        C[key] = e.target.checked;
        if (key === "autoCast" && C[key] && !S.cast && !S.fight) cast();
    };
});

render();