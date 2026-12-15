(() => {
  function initBouquet() {
    const canvas = document.getElementById("bouquetCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 420;
    const H = 430;
    canvas.width = W;
    canvas.height = H;

    const buffer = document.createElement("canvas");
    buffer.width = W;
    buffer.height = H;
    const bctx = buffer.getContext("2d");
    if (!bctx) return;

    function drawDaisy(targetCtx, cx, cy, petals, petalLen, petalWidth, petalColor, centerRadius, centerColor, angleOffset) {
      targetCtx.save();
      targetCtx.translate(cx, cy);
      targetCtx.rotate(angleOffset || 0);

      targetCtx.fillStyle = petalColor;
      for (let i = 0; i < petals; i++) {
        const a = (i * Math.PI * 2) / petals;
        targetCtx.save();
        targetCtx.rotate(a);
        targetCtx.beginPath();
        targetCtx.ellipse(petalLen * 0.55, 0, petalLen * 0.55, petalWidth, 0, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
      }

      if (centerRadius > 0 && centerColor) {
        targetCtx.fillStyle = centerColor;
        targetCtx.beginPath();
        targetCtx.arc(0, 0, centerRadius, 0, Math.PI * 2);
        targetCtx.fill();
      }
      targetCtx.restore();
    }

    function drawPeony(targetCtx, cx, cy, radius, outerColor, innerColor) {
      targetCtx.save();
      targetCtx.translate(cx, cy);

      const lobes = 12;
      targetCtx.fillStyle = outerColor;
      for (let i = 0; i < lobes; i++) {
        const a = (i * Math.PI * 2) / lobes;
        const lx = Math.cos(a) * (radius * 0.34);
        const ly = Math.sin(a) * (radius * 0.34);
        targetCtx.beginPath();
        targetCtx.arc(lx, ly, radius * 0.62, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.fillStyle = innerColor;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8 + 0.2;
        const lx = Math.cos(a) * (radius * 0.16);
        const ly = Math.sin(a) * (radius * 0.16);
        targetCtx.beginPath();
        targetCtx.arc(lx, ly, radius * 0.42, 0, Math.PI * 2);
        targetCtx.fill();
      }

      targetCtx.restore();
    }

    function drawLeaf(targetCtx, x1, y1, x2, y2, width, color) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const len = Math.hypot(x2 - x1, y2 - y1);

      targetCtx.save();
      targetCtx.translate(x1, y1);
      targetCtx.rotate(angle);
      targetCtx.fillStyle = color;
      targetCtx.beginPath();
      targetCtx.moveTo(0, 0);
      targetCtx.quadraticCurveTo(len * 0.45, -width, len, 0);
      targetCtx.quadraticCurveTo(len * 0.45, width, 0, 0);
      targetCtx.fill();
      targetCtx.restore();
    }

    function renderScene(time) {
      bctx.clearRect(0, 0, W, H);

      const swayMain = Math.sin(time * 0.0016) * 0.025;
      const swaySecondary = Math.cos(time * 0.0022) * 0.016;

      const pivotX = 212;
      const pivotY = 335;

      bctx.save();
      bctx.translate(pivotX, pivotY);
      bctx.rotate(swayMain);
      bctx.translate(-pivotX, -pivotY);

      // Стебли внизу
      bctx.fillStyle = "#66bf20";
      bctx.beginPath();
      bctx.moveTo(192, 342);
      bctx.lineTo(205, 342);
      bctx.lineTo(202, 382);
      bctx.lineTo(196, 382);
      bctx.fill();

      bctx.beginPath();
      bctx.moveTo(216, 342);
      bctx.lineTo(232, 342);
      bctx.lineTo(226, 386);
      bctx.lineTo(219, 386);
      bctx.fill();

      // Задние листья
      drawLeaf(bctx, 200, 330, 145, 130, 22, "#57ad18");
      drawLeaf(bctx, 212, 330, 225, 110, 20, "#57ad18");
      drawLeaf(bctx, 222, 330, 290, 145, 22, "#57ad18");

      // Основные листья
      drawLeaf(bctx, 206, 335, 115, 215, 34, "#82d62a");
      drawLeaf(bctx, 210, 335, 145, 175, 32, "#75c722");
      drawLeaf(bctx, 214, 335, 210, 165, 34, "#82d62a");
      drawLeaf(bctx, 218, 335, 275, 185, 32, "#75c722");
      drawLeaf(bctx, 222, 335, 315, 220, 34, "#82d62a");

      // Верхняя белая ромашка
      drawDaisy(
        bctx,
        228 + Math.sin(time * 0.002 + 0.5) * 2.2,
        108,
        12, 30, 7.5, "#f0f0f0", 10.5, "#ecc618",
        swaySecondary
      );

      // Верхняя левая розовая ромашка
      drawDaisy(
        bctx,
        162 + Math.sin(time * 0.0019) * 2.2,
        128,
        12, 31, 8, "#df5ca8", 10.5, "#ecc618",
        -swaySecondary
      );

      // Правый верхний красный цветок (внутренняя часть темнее)
      drawPeony(
        bctx,
        282 + Math.sin(time * 0.0021 + 1.2) * 2.2,
        152,
        29, "#d9263c", "#8f1120"
      );

      // Левый жёлтый цветок (белая серединка того же размера)
      drawDaisy(
        bctx,
        124 + Math.sin(time * 0.0018 + 2.0) * 2.2,
        198,
        12, 28, 7.5, "#e6be17", 8, "#f2f2f2",
        swaySecondary
      );

      // Центральный розовый цветок (внутренняя часть темнее)
      drawPeony(
        bctx,
        214 + Math.sin(time * 0.0017 + 0.8) * 1.8,
        196,
        31, "#e87fa6", "#a6466b"
      );

      // Правый фиолетовый цветок
      drawDaisy(
        bctx,
        268 + Math.sin(time * 0.0023 + 1.7) * 2,
        216,
        11, 23, 6.5, "#9272e6", 8.5, "#ecc618",
        -swaySecondary
      );

      // Крайний правый жёлтый цветок (белая серединка того же размера)
      drawDaisy(
        bctx,
        306 + Math.sin(time * 0.002 + 2.5) * 2.2,
        212,
        11, 24, 6.5, "#e6be17", 8, "#f2f2f2",
        swaySecondary
      );

      // Лента
      bctx.fillStyle = "#d46e82";
      bctx.beginPath();
      if (typeof bctx.roundRect === "function") {
        bctx.roundRect(172, 326, 80, 16, 6);
      } else {
        bctx.rect(172, 326, 80, 16);
      }
      bctx.fill();

      bctx.fillStyle = "#bf5b6f";
      bctx.beginPath();
      bctx.arc(212, 334, 7, 0, Math.PI * 2);
      bctx.fill();

      bctx.restore();

      // Горизонтальные полоски
      ctx.clearRect(0, 0, W, H);

      const stripeHeight = 3.2;
      const gapHeight = 2.0;
      const step = stripeHeight + gapHeight;

      for (let y = 40; y < H - 20; y += step) {
        const shiftX = Math.sin(y * 0.05 + time * 0.003) * 0.8;
        ctx.drawImage(
          buffer,
          0, y, W, stripeHeight,
          shiftX, y, W, stripeHeight
        );
      }

      requestAnimationFrame(renderScene);
    }

    requestAnimationFrame(renderScene);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBouquet);
  } else {
    initBouquet();
  }
})();
