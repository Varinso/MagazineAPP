import React, { useRef, useState } from 'react'
import { Stage, Layer, Image as KonvaImage, Rect, Transformer } from 'react-konva'
import useStore from '../useStore'
import { useImage } from "react-konva-utils";


function URLImage({ shapeProps, isSelected, onSelect, onChange }: any) {
  const [image] = useImage(shapeProps.src)
  const shapeRef: any = useRef()
  const trRef: any = useRef()

  React.useEffect(() => {
    if (isSelected) {
      // @ts-ignore
      trRef.current.nodes([shapeRef.current])
      trRef.current.getLayer().batchDraw()
    }
  }, [isSelected])

  return (
    <>
      <KonvaImage
        image={image}
        ref={shapeRef}
        {...shapeProps}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({ ...shapeProps, x: e.target.x(), y: e.target.y() })
        }}
        onTransformEnd={(e) => {
          const node = shapeRef.current
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()
          node.scaleX(1)
          node.scaleY(1)
          onChange({
            ...shapeProps,
            x: node.x(),
            y: node.y(),
            width: Math.max(5, node.width() * scaleX),
            height: Math.max(node.height() * scaleY),
          })
        }}
      />
      {isSelected && <Transformer ref={trRef} />}
    </>
  )
}

export default function Design() {
  const templates = useStore((s) => s.templates)
  const cart = useStore((s) => s.cart)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [images, setImages] = useState<any[]>([])

  const template = templates.find((t) => t.id === cart.selectedTemplateId) || templates[0]

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    const place = template.pages[0].placeholders[0]
    setImages((s) => [...s, { id: `${Date.now()}`, src: url, x: 50, y: 50, width: 200, height: 150 }])
  }

  function updateImage(updated: any) {
    setImages((arr) => arr.map((i) => (i.id === updated.id ? updated : i)))
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="p-4 border rounded">
        <input type="file" accept="image/*" onChange={handleUpload} />
        <div className="mt-4">
          <Stage width={600} height={800} style={{ border: '1px solid #ddd' }}>
            <Layer>
              <Rect x={20} y={20} width={560} height={760} fill="#fff" />
              {images.map((img) => (
                <URLImage
                  key={img.id}
                  shapeProps={img}
                  isSelected={selectedId === img.id}
                  onSelect={() => setSelectedId(img.id)}
                  onChange={(newAttrs: any) => updateImage(newAttrs)}
                />
              ))}
            </Layer>
          </Stage>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold">Page Options</h3>
        <div className="mt-3">
          <label className="block">Pages count</label>
          <input
            type="number"
            className="border rounded p-1 mt-1"
            value={cart.pagesCount}
            onChange={(e) => (useStore.getState().cart.pagesCount = Number(e.target.value))}
          />
        </div>
        <div className="mt-4">
          <h4 className="font-semibold">Images ({images.length})</h4>
          <ul className="mt-2">
            {images.map((im) => (
              <li key={im.id} className="flex items-center gap-2">
                <img src={im.src} className="w-12 h-12 object-cover" />
                <div className="flex-1">{im.id}</div>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => setImages((s) => s.filter((x) => x.id !== im.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
