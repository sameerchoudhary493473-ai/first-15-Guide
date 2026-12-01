(function () {
  const placePositions = Object.fromEntries(window.GUIDE_DATA.places.map(place => [place.id, place]));

  window.drawCampusMap = function (container, selectedId) {
    const buildings = [
      { id: 'food-court', x: 45, y: 48, w: 68, h: 48, label: 'UNI MALL' },
      { id: 'academic-block', x: 103, y: 88, w: 61, h: 47, label: 'ACADEMIC' },
      { id: 'library', x: 192, y: 100, w: 63, h: 48, label: 'LIBRARY' },
      { id: 'hostel', x: 250, y: 38, w: 63, h: 48, label: 'HOSTEL' },
      { id: 'admin', x: 126, y: 163, w: 63, h: 44, label: 'ADMIN' },
      { id: 'bank', x: 264, y: 143, w: 54, h: 39, label: 'BANK' },
      { id: 'help-desk', x: 48, y: 140, w: 66, h: 42, label: 'WELCOME' },
      { id: 'health-centre', x: 206, y: 177, w: 62, h: 39, label: 'HEALTH' }
    ];
    const buildingSvg = buildings.map(building => {
      const active = building.id === selectedId;
      const fill = active ? '#d5eba0' : '#ffffff';
      const stroke = active ? '#39734f' : '#dfe6dc';
      return `<g class="map-building${active ? ' selected' : ''}">
        <rect x="${building.x}" y="${building.y}" width="${building.w}" height="${building.h}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2 : 1}"/>
        <path d="M${building.x + 8} ${building.y + 10}h${building.w - 16}M${building.x + 8} ${building.y + 16}h${building.w - 16}" stroke="#e8ede7" stroke-width="2"/>
        <text x="${building.x + building.w / 2}" y="${building.y + building.h - 8}" text-anchor="middle" fill="#65736a" font-size="6" font-family="DM Sans, sans-serif" font-weight="700">${building.label}</text>
      </g>`;
    }).join('');
    const pin = placePositions[selectedId];
    const marker = pin ? `<g class="map-pin" transform="translate(${pin.x} ${pin.y - 16})">
      <path d="M0 0c-8 0-14 6-14 14 0 10 14 23 14 23s14-13 14-23C14 6 8 0 0 0z" fill="#1e6b50" stroke="#fff" stroke-width="2"/>
      <circle cy="13" r="4" fill="#fff"/><circle cy="13" r="1.5" fill="#1e6b50"/>
    </g>` : '';

    container.innerHTML = `<svg class="campus-map" viewBox="0 0 360 250" role="img" aria-label="Schematic map of the LPU campus">
      <rect width="360" height="250" rx="14" fill="#f2f5ee"/>
      <path d="M-20 126 C42 116 60 120 98 133 S166 151 214 136 S296 108 380 123" fill="none" stroke="#dce8d4" stroke-width="31" stroke-linecap="round"/>
      <path d="M-20 126 C42 116 60 120 98 133 S166 151 214 136 S296 108 380 123" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/>
      <path d="M70 250 C76 208 89 184 102 153 M220 0 C216 52 222 80 220 108 M304 88 C298 102 294 116 292 141" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <path d="M16 220h54v20H16z" fill="#d5e5c7" opacity=".8"/>
      <path d="M296 202c8-13 19-17 32-13v31h-32z" fill="#d5e5c7" opacity=".8"/>
      <circle cx="181" cy="61" r="17" fill="#e1edcf"/><circle cx="181" cy="61" r="9" fill="#eef4e4"/>
      <text x="177" y="65" text-anchor="middle" fill="#809174" font-size="5" font-family="DM Sans, sans-serif">LAWN</text>
      ${buildingSvg}
      <g transform="translate(40 215)"><circle r="8" fill="#e8a878"/><text y="2" text-anchor="middle" fill="white" font-size="5" font-weight="700" font-family="DM Sans, sans-serif">GATE</text></g>
      <text x="142" y="235" fill="#9aa59a" font-size="7" font-family="DM Sans, sans-serif">CAMPUS AVENUE</text>
      ${marker}
    </svg>`;
  };
})();
