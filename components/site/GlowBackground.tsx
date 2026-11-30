/** 方眼の背景と、紫・琥珀色のぼかし（動きを減らす設定では止まる）。親は relative + overflow-clip */
export default function GlowBackground() {
  return (
    <>
      <div className="hl-fluid" aria-hidden="true">
        <div className="hl-blob hl-b1" />
        <div className="hl-blob hl-b2" />
        <div className="hl-blob hl-b5" />
        <div className="hl-blob hl-b6" />
        <div className="hl-blob hl-b7" />
      </div>
      <div className="hl-grid" aria-hidden="true" />
    </>
  )
}
