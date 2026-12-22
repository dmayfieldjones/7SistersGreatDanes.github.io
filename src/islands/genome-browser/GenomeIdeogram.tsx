import { useEffect, useMemo, useRef, useState } from 'react'

export interface ChromosomeInfo {
  chr: string
  lengthBp: number
  centromereBp?: number
}

export interface GeneAnnotation {
  chr: string
  start: number
  stop: number
  name: string
  category: string
}

interface GenomeIdeogramProps {
  chromosomes: ChromosomeInfo[]
  annotations: GeneAnnotation[]
  selectedGene?: string
  // Genes the current story is about: drawn like the selection, with a label.
  highlightGenes?: string[]
  activeCategory?: string
  onSelectGene: (gene: string) => void
}

const BAR_HEIGHT = 10
const LABEL_WIDTH = 34
const COLUMN_GAP = 28
const LANE_GAP = 7
const MIN_MARKER_GAP = 6
const MIN_LABEL_GAP = 70

function assignLanes(sorted: GeneAnnotation[], pxPerBp: number) {
  const lastPxByLane: number[] = []
  return sorted.map(annotation => {
    const pos = ((annotation.start + annotation.stop) / 2) * pxPerBp
    let lane = 0
    while (
      lastPxByLane[lane] !== undefined &&
      pos - lastPxByLane[lane] < MIN_MARKER_GAP
    ) {
      lane++
    }
    lastPxByLane[lane] = pos
    return lane
  })
}

function laneOffset(lane: number) {
  if (lane === 0) return 0
  const level = Math.ceil(lane / 2)
  const sign = lane % 2 === 1 ? -1 : 1
  return sign * level * LANE_GAP
}

function computeRowLayout(annotations: GeneAnnotation[], pxPerBp: number) {
  const lanes = assignLanes(annotations, pxPerBp)
  const maxLane = lanes.length ? Math.max(...lanes) : 0
  const topPad = Math.ceil(maxLane / 2) * LANE_GAP + 5
  const bottomPad = Math.floor(maxLane / 2) * LANE_GAP + 5
  const svgHeight = BAR_HEIGHT + topPad + bottomPad
  return { lanes, topPad, bottomPad, svgHeight }
}

interface TooltipState {
  annotation: GeneAnnotation
  x: number
  y: number
}

interface ChromosomeRowProps {
  chromInfo: ChromosomeInfo
  annotations: GeneAnnotation[]
  pxPerBp: number
  trackWidth: number
  selectedGene?: string
  // Genes the current story is about: drawn like the selection, with a label.
  highlightGenes?: string[]
  onSelectGene: (gene: string) => void
  onHover: (state: TooltipState | null) => void
}

// Catalog names read like "M Locus Merle premelanosome protein (PMEL17/SILV)";
// a chromosome bar has room only for the symbol in the trailing parentheses.
function geneLabel(name: string) {
  const match = name.match(/\(([^)]+)\)\s*$/)
  return match ? match[1] : name
}

function ChromosomeRow({
  chromInfo,
  annotations,
  pxPerBp,
  trackWidth,
  selectedGene,
  highlightGenes,
  onSelectGene,
  onHover,
}: ChromosomeRowProps) {
  const { lanes, topPad, svgHeight } = useMemo(
    () => computeRowLayout(annotations, pxPerBp),
    [annotations, pxPerBp],
  )
  const barWidth = Math.max(chromInfo.lengthBp * pxPerBp, 2)
  const barCenterY = topPad + BAR_HEIGHT / 2
  // Story genes too close together to label separately share one label, placed
  // after the last of them.
  const storyLabels: { x: number; names: string[] }[] = []
  for (const { name, start, stop } of annotations) {
    if (!highlightGenes?.includes(name)) continue
    const x = ((start + stop) / 2) * pxPerBp
    const last = storyLabels.at(-1)
    if (last && x - last.x < MIN_LABEL_GAP) {
      last.x = x
      last.names.push(geneLabel(name))
    } else {
      storyLabels.push({ x, names: [geneLabel(name)] })
    }
  }
  const centromerePos =
    chromInfo.centromereBp !== undefined
      ? Math.min(Math.max(chromInfo.centromereBp * pxPerBp, 1), barWidth - 1)
      : null

  return (
    <div className="genome-chr-row">
      <span className="genome-chr-label">{chromInfo.chr}</span>
      <svg
        className="genome-chr-track"
        width={trackWidth}
        height={svgHeight}
        viewBox={`0 0 ${trackWidth} ${svgHeight}`}
      >
        <rect
          x={0}
          y={topPad}
          width={barWidth}
          height={BAR_HEIGHT}
          rx={BAR_HEIGHT / 2}
          className="genome-chr-bar"
        />
        {centromerePos !== null ? (
          <g className="genome-centromere">
            <title>
              Centromere · ~{Math.round(chromInfo.centromereBp! / 1e6)} Mb from
              p-terminus
            </title>
            <rect
              x={centromerePos - 1.25}
              y={topPad - 2}
              width={2.5}
              height={BAR_HEIGHT + 4}
              rx={1.25}
              className="genome-centromere-mark"
            />
          </g>
        ) : null}
        {annotations.map((annotation, idx) => {
          const pos = ((annotation.start + annotation.stop) / 2) * pxPerBp
          const offset = laneOffset(lanes[idx])
          const cy = barCenterY + offset
          const isStoryGene = !!highlightGenes?.includes(annotation.name)
          const isSelected = isStoryGene || annotation.name === selectedGene

          return (
            <g
              key={annotation.name}
              className={
                'genome-marker' + (isSelected ? ' genome-marker-selected' : '')
              }
              onClick={() => onSelectGene(annotation.name)}
              onMouseEnter={evt =>
                onHover({ annotation, x: evt.clientX, y: evt.clientY })
              }
              onMouseLeave={() => onHover(null)}
            >
              <title>{annotation.name}</title>
              {offset !== 0 ? (
                <line
                  x1={pos}
                  x2={pos}
                  y1={barCenterY}
                  y2={cy}
                  className="genome-marker-leader"
                />
              ) : null}
              <circle
                cx={pos}
                cy={cy}
                r={isSelected ? 5 : 3.5}
                className="genome-marker-dot"
              />
            </g>
          )
        })}
        {storyLabels.map(({ x, names }) => (
          <text
            key={names[0]}
            x={x + 8}
            y={barCenterY + 3.5}
            className="genome-marker-label"
          >
            {names.join(', ')}
          </text>
        ))}
      </svg>
    </div>
  )
}

export default function GenomeIdeogram({
  chromosomes,
  annotations,
  selectedGene,
  highlightGenes,
  activeCategory,
  onSelectGene,
}: GenomeIdeogramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(900)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (el.clientWidth) setContainerWidth(el.clientWidth)
    const observer = new ResizeObserver(entries => {
      const width = entries[0]?.contentRect.width
      if (width) setContainerWidth(width)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const columnCount = containerWidth < 640 ? 1 : 2
  const columnWidth =
    (containerWidth - COLUMN_GAP * (columnCount - 1)) / columnCount
  const trackWidth = Math.max(columnWidth - LABEL_WIDTH, 60)

  const maxLengthBp = useMemo(
    () => Math.max(...chromosomes.map(c => c.lengthBp), 1),
    [chromosomes],
  )
  const pxPerBp = trackWidth / maxLengthBp

  const annotationsByChr = useMemo(() => {
    const map = new Map<string, GeneAnnotation[]>()
    for (const annotation of annotations) {
      // The filter never hides the picked gene or the current story's genes.
      const visible =
        !activeCategory ||
        activeCategory === 'all' ||
        annotation.category === activeCategory ||
        annotation.name === selectedGene ||
        highlightGenes?.includes(annotation.name)
      if (!visible) continue
      const list = map.get(annotation.chr) ?? []
      list.push(annotation)
      map.set(annotation.chr, list)
    }
    for (const list of map.values()) list.sort((a, b) => a.start - b.start)
    return map
  }, [annotations, activeCategory, selectedGene, highlightGenes])

  const columnsOfChromosomes = useMemo(() => {
    if (columnCount === 1) return [chromosomes]

    const rowHeights = chromosomes.map(
      c =>
        computeRowLayout(annotationsByChr.get(c.chr) ?? [], pxPerBp).svgHeight,
    )
    const totalHeight = rowHeights.reduce((sum, h) => sum + h, 0)

    let bestSplit = Math.ceil(chromosomes.length / 2)
    let bestDiff = Infinity
    let leftHeight = 0
    for (let k = 0; k <= chromosomes.length; k++) {
      const diff = Math.abs(leftHeight - (totalHeight - leftHeight))
      if (diff < bestDiff) {
        bestDiff = diff
        bestSplit = k
      }
      if (k < chromosomes.length) leftHeight += rowHeights[k]
    }

    return [chromosomes.slice(0, bestSplit), chromosomes.slice(bestSplit)]
  }, [chromosomes, annotationsByChr, pxPerBp, columnCount])

  return (
    <div className="genome-ideogram" ref={containerRef}>
      <div className="genome-ideogram-columns">
        {columnsOfChromosomes.map((column, columnIdx) => (
          <div className="genome-ideogram-column" key={columnIdx}>
            {column.map(chromInfo => (
              <ChromosomeRow
                key={chromInfo.chr}
                chromInfo={chromInfo}
                annotations={annotationsByChr.get(chromInfo.chr) ?? []}
                pxPerBp={pxPerBp}
                trackWidth={trackWidth}
                selectedGene={selectedGene}
                highlightGenes={highlightGenes}
                onSelectGene={onSelectGene}
                onHover={setTooltip}
              />
            ))}
          </div>
        ))}
      </div>
      {tooltip ? (
        <div
          className="genome-tooltip"
          style={{ left: tooltip.x + 14, top: tooltip.y + 14 }}
        >
          <strong>{tooltip.annotation.name}</strong>
          <div className="genome-tooltip-category">
            {tooltip.annotation.category}
          </div>
          <div className="genome-tooltip-location">
            chr{tooltip.annotation.chr}:
            {tooltip.annotation.start.toLocaleString()}-
            {tooltip.annotation.stop.toLocaleString()}
          </div>
        </div>
      ) : null}
    </div>
  )
}
