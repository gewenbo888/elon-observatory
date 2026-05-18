"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import { NODES, EDGES, NetNode } from "@/data/network";
import { useLang } from "@/lib/i18n";

const GROUP_COLOR: Record<string, string> = {
  self:       "#ffffff",
  politician: "#ff2bd6",
  founder:    "#00e7ff",
  investor:   "#ffb020",
  ai_lab:     "#8a5cff",
  media:      "#ff4d5e",
  crypto:     "#7cff7c",
  government: "#ff8a3c",
  influencer: "#62d2ff",
};

const KIND_STROKE: Record<string, string> = {
  ally:          "#7cff7c",
  rival:         "#ff4d5e",
  transactional: "#ffb020",
  ideological:   "#8a5cff",
  kinship:       "#00e7ff",
};

export function NetworkGraph({ height = 640 }: { height?: number }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const { lang } = useLang();
  const [hover, setHover] = useState<NetNode | null>(null);

  const data = useMemo(() => ({
    nodes: NODES.map((n) => ({ ...n })),
    links: EDGES.map((e) => ({ ...e })),
  }), []);

  useEffect(() => {
    const svg = d3.select(ref.current);
    if (!svg.node()) return;
    const W = (ref.current?.parentElement?.clientWidth) || 900;
    const H = height;
    svg.attr("viewBox", `0 0 ${W} ${H}`);
    svg.selectAll("*").remove();

    const defs = svg.append("defs");
    defs.append("radialGradient")
      .attr("id", "node-self")
      .selectAll("stop")
      .data([
        { offset: "0%", color: "rgba(255,255,255,0.9)" },
        { offset: "60%", color: "rgba(0,231,255,0.6)" },
        { offset: "100%", color: "rgba(0,231,255,0)" },
      ])
      .enter().append("stop")
      .attr("offset", (d: any) => d.offset)
      .attr("stop-color", (d: any) => d.color);

    const g = svg.append("g");

    // zoom/pan
    svg.call(d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.4, 3]).on("zoom", (ev) => {
      g.attr("transform", ev.transform.toString());
    }) as any);

    const sim = d3.forceSimulation(data.nodes as any)
      .force("link", d3.forceLink(data.links as any).id((d: any) => d.id).distance((d: any) => 80 + (10 - d.strength) * 12).strength(0.45))
      .force("charge", d3.forceManyBody().strength(-260))
      .force("center", d3.forceCenter(W / 2, H / 2))
      .force("collide", d3.forceCollide().radius((d: any) => 14 + d.weight));

    const link = g.append("g").attr("stroke-opacity", 0.55).selectAll("line")
      .data(data.links).enter().append("line")
      .attr("stroke", (d: any) => KIND_STROKE[d.kind] || "#3a4252")
      .attr("stroke-width", (d: any) => Math.max(0.5, d.strength * 0.25))
      .attr("stroke-dasharray", (d: any) => d.recent ? "4 3" : "0");

    const node = g.append("g").selectAll<SVGGElement, NetNode>("g")
      .data(data.nodes).enter().append("g")
      .call(d3.drag<SVGGElement, NetNode>()
        .on("start", (ev, d: any) => { if (!ev.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on("drag",  (ev, d: any) => { d.fx = ev.x; d.fy = ev.y; })
        .on("end",   (ev, d: any) => { if (!ev.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }))
      .on("mouseenter", (_e, d) => setHover(d))
      .on("mouseleave", () => setHover(null));

    node.append("circle")
      .attr("r", (d: any) => 4 + d.weight * 1.3)
      .attr("fill", (d: any) => d.id === "elon" ? "url(#node-self)" : GROUP_COLOR[d.group] + "33")
      .attr("stroke", (d: any) => GROUP_COLOR[d.group])
      .attr("stroke-width", (d: any) => d.id === "elon" ? 2 : 1);

    node.append("text")
      .text((d: any) => (lang === "zh" ? d.label_zh : d.label_en))
      .attr("dx", (d: any) => 6 + d.weight)
      .attr("dy", 3)
      .attr("font-family", "IBM Plex Sans, Noto Sans SC")
      .attr("font-size", (d: any) => d.id === "elon" ? 13 : 10)
      .attr("fill", "#e6ecf3");

    sim.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);
      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => { sim.stop(); };
  }, [data, height, lang]);

  return (
    <div className="relative">
      <svg ref={ref} className="w-full" style={{ height }} />
      <div className="absolute top-2 left-2 panel rounded-sm p-2 text-[10px] font-mono space-y-0.5">
        {Object.entries(GROUP_COLOR).map(([k, c]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: c }} />
            <span className="text-ink-dim uppercase tracking-widest">{k.replace("_", " ")}</span>
          </div>
        ))}
      </div>
      {hover ? (
        <div className="absolute bottom-2 left-2 panel rounded-sm p-3 text-[11px] font-mono max-w-xs">
          <div className="text-signal-cyan uppercase tracking-widest">{lang === "zh" ? hover.label_zh : hover.label_en}</div>
          <div className="text-ink-mute uppercase tracking-widest">{hover.group} · weight {hover.weight}</div>
          <div className="text-ink-dim mt-1">affinity {hover.affinity > 0 ? "+" : ""}{hover.affinity} · ideology {hover.ideology > 0 ? "+" : ""}{hover.ideology}</div>
        </div>
      ) : null}
    </div>
  );
}
