/* Lean Weekly: the chart on stats/ (news items per month, stacked by section).
   Drawn with D3 v7, self-hosted in assets/vendor/. The numbers come from the
   JSON in #stat-data; the table under the chart shows the same numbers, so the
   page reads without JavaScript. Colors are the section inks of lw.css (CSS
   variables), so day and night mode need no redraw. */
(function () {
  "use strict";
  var el = document.getElementById("stat-chart");
  var src = document.getElementById("stat-data");
  var readout = document.getElementById("stat-readout");
  if (!el || !src || !window.d3) return;
  var d3 = window.d3;
  var data = JSON.parse(src.textContent);
  var keys = data.topics.map(function (t) { return t.slug; });
  var label = {};
  data.topics.forEach(function (t) { label[t.slug] = t.label; });
  var parse = d3.utcParse("%Y-%m");
  var short = d3.utcFormat("%b");
  var long = d3.utcFormat("%B %Y");
  var series = d3.stack().keys(keys)(data.months);

  function describe(d) {
    var parts = keys.filter(function (k) { return d[k]; }).map(function (k) { return label[k] + " " + d[k]; });
    return long(parse(d.month)) + ": " + d.total + (d.total === 1 ? " item" : " items") +
      (parts.length ? " (" + parts.join(", ") + ")" : "");
  }

  function show(d) {
    if (readout) readout.textContent = describe(d);
  }

  function draw() {
    var width = el.clientWidth || 640;
    var height = Math.round(Math.max(240, Math.min(360, width * 0.52)));
    var m = { top: 22, right: 6, bottom: 40, left: 34 };
    var x = d3.scaleBand().domain(data.months.map(function (d) { return d.month; }))
      .range([m.left, width - m.right]).padding(0.24);
    var y = d3.scaleLinear().domain([0, d3.max(data.months, function (d) { return d.total; }) || 1]).nice()
      .range([height - m.bottom, m.top]);
    el.textContent = "";
    var svg = d3.select(el).append("svg").attr("viewBox", [0, 0, width, height])
      .attr("role", "img").attr("aria-label", data.label);

    svg.append("g").attr("class", "stat-grid").attr("transform", "translate(" + m.left + ",0)")
      .call(d3.axisLeft(y).ticks(5).tickSize(-(width - m.left - m.right)).tickPadding(6))
      .call(function (g) { g.select(".domain").remove(); });

    // One hit area per month, behind the bars: hover or tap shows the month's numbers.
    svg.append("g").selectAll("rect").data(data.months).join("rect").attr("class", "stat-hit")
      .attr("x", function (d) { return x(d.month) - x.step() * x.paddingInner() / 2; })
      .attr("y", m.top).attr("width", x.step()).attr("height", height - m.bottom - m.top)
      .on("pointerenter click", function (ev, d) { show(d); });

    svg.append("g").selectAll("g").data(series).join("g")
      .attr("class", function (s) { return "s-" + s.key; })
      .selectAll("rect").data(function (s) { return s.map(function (p) { p.key = s.key; return p; }); }).join("rect")
      .attr("x", function (p) { return x(p.data.month); }).attr("width", x.bandwidth())
      .attr("y", function (p) { return y(p[1]); })
      .attr("height", function (p) { return Math.max(0, y(p[0]) - y(p[1])); })
      .on("pointerenter click", function (ev, p) { show(p.data); })
      .append("title").text(function (p) { return label[p.key] + ": " + p.data[p.key] + " in " + long(parse(p.data.month)); });

    if (x.bandwidth() >= 18) {
      svg.append("g").selectAll("text").data(data.months.filter(function (d) { return d.total; })).join("text")
        .attr("class", "stat-total").attr("x", function (d) { return x(d.month) + x.bandwidth() / 2; })
        .attr("y", function (d) { return y(d.total) - 5; }).text(function (d) { return d.total; });
    }

    // Month names; the year under each January and under the first month.
    var skip = x.step() < 26 ? 2 : 1;
    var axis = svg.append("g").attr("class", "stat-axis");
    data.months.forEach(function (d, i) {
      var cx = x(d.month) + x.bandwidth() / 2;
      if (i % skip === 0) axis.append("text").attr("x", cx).attr("y", height - m.bottom + 16).text(short(parse(d.month)));
      // On a narrow chart a first month just before a January would collide with it.
      var crowded = i === 0 && x.step() < 44 && data.months[1] && data.months[1].month.slice(5) === "01";
      if ((i === 0 && !crowded) || d.month.slice(5) === "01") {
        axis.append("text").attr("class", "stat-year").attr("x", cx).attr("y", height - m.bottom + 32).text(d.month.slice(0, 4));
      }
    });
    axis.append("line").attr("x1", m.left).attr("x2", width - m.right)
      .attr("y1", y(0)).attr("y2", y(0));
  }

  draw();
  show(data.months[data.months.length - 1]);
  if ("ResizeObserver" in window) {
    var last = el.clientWidth;
    new ResizeObserver(function () {
      if (el.clientWidth !== last) { last = el.clientWidth; draw(); }
    }).observe(el);
  }
})();
