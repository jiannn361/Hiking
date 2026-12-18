// Walking times in minutes, estimated from the KML distance and ascent used by the map.
const trails = [
    ['太平村｜太平雲梯環狀路線', 'Taipingbridge.kml', 153, [23.559623,120.600063], "太平雲梯服務中心旁"],
    ['太平村｜仙人堀杉林步道', 'Cedar Wooden Prank.kml', 52, [23.561892,120.612045], "仙腳印附近"],
    ['太平村｜大巃頂步道', 'dalonding_trail.kml', 196, [23.56088766489449,120.60598480399497], "竹林茶坊附近"],
    ['太平村｜梨仔腳山', 'Lizijao_trail.kml', 70, [23.5621805,120.604505]],
    ['太平村｜孝子路步道', 'Xiaozilu_trail.kml', 44, [23.560842,120.605984], "竹林茶坊附近"],
    ['太平村｜雲之南茶園步道', 'Yunzhinan_trail.kml', 64, [23.55949345,120.60014176], "太平雲梯服務中心旁"],
    ['太平村｜雲嘉六連峰', 'six_peak.kml', 349, [23.5622407682395,120.604609362893]],
    ['太興村｜太興岩步道', 'Taxingyan.kml', 50, [23.536442,120.635347], "太興岩步道停車處附近"],
    ['太興村｜飛瀑步道', 'Waterfall_trail.kml', 67, [23.5498627,120.6329041], "飛瀑步道停車場附近"],
    ['龍眼村｜大尖二尖山步道', 'dajian_trail.kml', 113, [23.57704962140282,120.61708222154584], "龍興宮附近"],
    ['瑞里村｜野薑花溪步道', 'Ginger-FlowerTrail.kml', 115, [23.544909,120.6861], "坔埔坑附近"],
    ['瑞里村｜綠色隧道', 'GreenTunnel.kml', 138, [23.539117402419016,120.67350039269836], "源興宮站附近"],
    ['瑞里村｜瑞太古道', 'Ruili-Taihe.kml', 183, [23.54358039062401,120.68342354006147]],
    ['瑞里村｜青年嶺步道', 'YouthRidge.kml', 173, [23.531754617584806,120.6564186107918], "雲潭瀑布站附近"],
    ['瑞峰村｜竹坑溪步道', 'ZhukengStream.kml', 129, [23.561896,120.651051]],
    ['仁壽村｜圓潭生態園區', 'Yuan_Tan.kml', 62, [23.529003,120.659204]],
    ['仁壽村｜雲潭步道', 'Yuntan_trail.kml', 84, [23.531791115946145,120.65549364036016]],
    ['太和村｜巃仔尾／花石溪步道', 'Longziwei.kml', 122, [23.5220998729289,120.71144419804071], "田媽媽友茶居附近"],
    ['獨立山步道', 'dulishan_trail.kml', 498, [23.5598325,120.6029297]]
];

const trailPicker = document.getElementById('trail-picker');
const trailSearch = document.getElementById('trail-search');
const trailList = document.getElementById('trail-list');
const noTrails = document.getElementById('trail-empty');

const featuredTrail = document.getElementById('trail-featured').content.firstElementChild;

function trailStartUrl(coordinates) {
    const params = new URLSearchParams({ api: '1', destination: coordinates.join(','), dir_action: 'navigate' });
    return 'https://www.google.com/maps/dir/?' + params;
}

function renderTrails() {
    const query = trailSearch.value.trim().normalize('NFKC').toLowerCase();
    const rows = [];
    let currentVillage;
    for (const [label, file, minutes, start, startName] of trails) {
        const isFeatured = file === 'Taipingbridge.kml';
        const searchText = label + ' ' + file + ' ' + (startName || '') + (isFeatured ? ' ' + featuredTrail.textContent : '');
        if (!searchText.normalize('NFKC').toLowerCase().includes(query)) continue;

        const [village, name] = label.includes('｜') ? label.split('｜') : ['其他路線', label];
        const li = document.createElement('li');
        const card = isFeatured ? featuredTrail.cloneNode(true) : null;
        const link = card ? card.querySelector('.trail-featured-action') : document.createElement('a');
        const params = new URLSearchParams({ route: './route/' + encodeURIComponent(file), view: '1' });
        link.href = '?' + params;

        if (card) {
            card.querySelector('.trail-start-link').href = trailStartUrl(start);
            li.append(card);
        } else {
            if (village !== currentVillage) {
                const heading = document.createElement('li');
                heading.className = 'trail-group';
                heading.textContent = village;
                rows.push(heading);
                currentVillage = village;
            }
            const details = document.createElement('span');
            const title = document.createElement('span');
            title.textContent = name;
            const time = document.createElement('small');
            const hours = Math.floor(minutes / 60);
            const remainder = minutes % 60;
            const duration = [hours && hours + ' 小時', remainder && remainder + ' 分'].filter(Boolean).join(' ');
            time.className = 'trail-time';
            time.textContent = '約 ' + duration;
            details.append(title, time);
            const arrow = document.createElement('span');
            arrow.textContent = '›';
            arrow.setAttribute('aria-hidden', 'true');
            link.append(details, arrow);
            const startLink = document.createElement('a');
            startLink.className = 'trail-list-start';
            startLink.href = trailStartUrl(start);
            startLink.textContent = '步道起點 · ' + (startName || '地圖定位') + ' ↗';
            startLink.setAttribute('aria-label', name + '步道起點，' + (startName || '地圖定位') + '，在 Google 地圖開啟路線');
            li.append(link, startLink);
        }
        rows.push(li);
    }
    trailList.replaceChildren(...rows);
    noTrails.hidden = rows.length > 0;
}

function openTrails() {
    trailSearch.value = '';
    renderTrails();
    if (!trailPicker.open) trailPicker.showModal();
    trailPicker.querySelector('button').focus();
}

trailSearch.addEventListener('input', renderTrails);
document.getElementById('open-trails').addEventListener('click', openTrails);
if (isViewOnly && !urlParams.has('route') && !urlParams.has('s')) openTrails();
