// Walking times in minutes, estimated from the KML distance and ascent used by the map.
const trails = [
    ['太平村｜太平雲梯環狀路線', 'Taipingbridge.kml', 153],
    ['太平村｜仙人堀杉林步道', 'Cedar Wooden Prank.kml', 52],
    ['太平村｜大巃頂步道', 'dalonding_trail.kml', 196],
    ['太平村｜梨仔腳山', 'Lizijao_trail.kml', 70],
    ['太平村｜孝子路步道', 'Xiaozilu_trail.kml', 44],
    ['太平村｜雲之南茶園步道', 'Yunzhinan_trail.kml', 64],
    ['太平村｜雲嘉六連峰', 'six_peak.kml', 349],
    ['太興村｜太興岩步道', 'Taxingyan.kml', 50],
    ['太興村｜飛瀑步道', 'Waterfall_trail.kml', 67],
    ['龍眼村｜大尖二尖山步道', 'dajian_trail.kml', 113],
    ['瑞里村｜野薑花溪步道', 'Ginger-FlowerTrail.kml', 115],
    ['瑞里村｜綠色隧道', 'GreenTunnel.kml', 138],
    ['瑞里村｜瑞太古道', 'Ruili-Taihe.kml', 183],
    ['瑞里村｜青年嶺步道', 'YouthRidge.kml', 173],
    ['瑞峰村｜竹坑溪步道', 'ZhukengStream.kml', 129],
    ['仁壽村｜圓潭生態園區', 'Yuan_Tan.kml', 62],
    ['仁壽村｜雲潭步道', 'Yuntan_trail.kml', 84],
    ['太和村｜巃仔尾／花石溪步道', 'Longziwei.kml', 122],
    ['獨立山步道', 'dulishan_trail.kml', 498]
];

const trailPicker = document.getElementById('trail-picker');
const trailSearch = document.getElementById('trail-search');
const trailList = document.getElementById('trail-list');
const noTrails = document.getElementById('trail-empty');

const featuredTrail = document.getElementById('trail-featured').content.querySelector('a');

function renderTrails() {
    const query = trailSearch.value.trim().normalize('NFKC').toLowerCase();
    const rows = [];
    let currentVillage;
    for (const [label, file, minutes] of trails) {
        const isFeatured = file === 'Taipingbridge.kml';
        const searchText = label + ' ' + file + (isFeatured ? ' ' + featuredTrail.textContent : '');
        if (!searchText.normalize('NFKC').toLowerCase().includes(query)) continue;

        const [village, name] = label.includes('｜') ? label.split('｜') : ['其他路線', label];
        const li = document.createElement('li');
        const link = isFeatured ? featuredTrail.cloneNode(true) : document.createElement('a');
        const params = new URLSearchParams({ route: './route/' + encodeURIComponent(file), view: '1' });
        link.href = '?' + params;

        if (!isFeatured) {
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
        }
        li.append(link);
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
