const coastline = [
  [4, 47], [6, 42], [4, 37], [7, 32], [12, 30], [10, 25], [14, 21], [19, 22],
  [18, 16], [23, 12], [29, 13], [33, 9], [39, 11], [43, 15], [48, 12], [53, 13],
  [56, 10], [61, 11], [67, 8], [72, 11], [75, 16], [80, 15], [83, 19], [87, 20],
  [91, 25], [89, 31], [94, 35], [94, 40], [97, 45], [93, 49], [95, 54], [92, 59],
  [94, 64], [90, 68], [86, 68], [86, 74], [81, 77], [79, 83], [72, 85], [69, 89],
  [63, 87], [60, 84], [55, 89], [49, 87], [44, 91], [40, 87], [34, 88], [30, 84],
  [25, 85], [20, 81], [15, 80], [14, 74], [10, 71], [11, 65], [6, 64], [4, 59],
  [7, 54],
];

function polygonMeasure(points) {
  let doubleArea = 0;
  let centerX = 0;
  let centerY = 0;
  points.forEach(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    const cross = x * nextY - nextX * y;
    doubleArea += cross;
    centerX += (x + nextX) * cross;
    centerY += (y + nextY) * cross;
  });
  return { area: Math.abs(doubleArea) / 2, center: [centerX / (3 * doubleArea), centerY / (3 * doubleArea)] };
}

function clipAt(points, axis, cut, keepLower) {
  const output = [];
  points.forEach((point, index) => {
    const previous = points[(index + points.length - 1) % points.length];
    const inside = keepLower ? point[axis] <= cut : point[axis] >= cut;
    const previousInside = keepLower ? previous[axis] <= cut : previous[axis] >= cut;
    if (inside !== previousInside) {
      const ratio = (cut - previous[axis]) / (point[axis] - previous[axis]);
      output.push(previous.map((coordinate, index) => coordinate + (point[index] - coordinate) * ratio));
    }
    if (inside) output.push(point);
  });
  return output;
}

// Two shears keep areas unchanged while making the coast and split lines feel hand-drawn.
function softenPolygon(points) {
  return points.flatMap(([x, y], index) => {
    const [nextX, nextY] = points[(index + 1) % points.length];
    const steps = Math.max(1, Math.ceil(Math.hypot(nextX - x, nextY - y) / 1.25));
    return Array.from({ length: steps }, (_, step) => {
      const horizontal = x + (nextX - x) * step / steps;
      const vertical = y + (nextY - y) * step / steps;
      const shiftedX = horizontal + 1.5 * Math.sin(vertical * .14) + .55 * Math.sin(vertical * .43);
      return [shiftedX, vertical + 2 * Math.sin(shiftedX * .105) + .6 * Math.sin(shiftedX * .37)];
    });
  });
}

function layoutTerritories(groups, points = coastline) {
  if (!groups.length) return [];
  if (groups.length === 1) {
    const shapedPoints = softenPolygon(points);
    return [{ ...groups[0], points: shapedPoints, label: polygonMeasure(shapedPoints).center }];
  }

  const total = groups.reduce((sum, group) => sum + group.sku, 0);
  let split = 1;
  let lowerWeight = groups[0].sku;
  while (split < groups.length - 1 && lowerWeight + groups[split].sku / 2 < total / 2) {
    lowerWeight += groups[split].sku;
    split++;
  }

  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const width = Math.max(...xs) - Math.min(...xs);
  const height = Math.max(...ys) - Math.min(...ys);
  const axis = width * 1.85 >= height ? 0 : 1;
  const positions = axis === 0 ? xs : ys;
  let start = Math.min(...positions);
  let end = Math.max(...positions);
  const target = polygonMeasure(points).area * lowerWeight / total;
  for (let step = 0; step < 30; step++) {
    const middle = (start + end) / 2;
    if (polygonMeasure(clipAt(points, axis, middle, true)).area < target) start = middle;
    else end = middle;
  }
  const cut = (start + end) / 2;
  return [
    ...layoutTerritories(groups.slice(0, split), clipAt(points, axis, cut, true)),
    ...layoutTerritories(groups.slice(split), clipAt(points, axis, cut, false)),
  ];
}

function drawTerritoryBorders(canvas, regions) {
  if (!regions.length) return;
  const context = canvas.getContext('2d');
  const outline = softenPolygon(coastline);
  context.lineJoin = 'round';

  function trace(points, color, width, verticalOffset = 0) {
    context.beginPath();
    points.forEach(([x, y], index) => {
      const method = index === 0 ? 'moveTo' : 'lineTo';
      context[method](x * canvas.width / 100, y * canvas.height / 100 + verticalOffset);
    });
    context.closePath();
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  }

  trace(outline, '#91bcbc5c', 20, 5);
  trace(outline, '#315f635c', 10, 5);
  for (const region of regions) trace(region.points, '#23484188', 4.2);
  for (const region of regions) trace(region.points, '#f8f4d7da', 2);
  trace(outline, '#3c6968', 4);
  trace(outline, '#e6f1db', 1.65);
}
