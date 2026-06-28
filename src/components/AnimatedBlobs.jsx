const blobs = [
  { color: '#FF3B00', size: 300, x: -100, y: -50 },
  { color: '#FF6A33', size: 250, x: 700, y: 100 },
  { color: '#E62900', size: 200, x: 300, y: -80 },
  { color: '#FF8C5A', size: 180, x: -50, y: 200 },
]

export default function AnimatedBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {blobs.map((blob, i) => (
        <div
          key={i}
          className="blob"
          style={{
            backgroundColor: blob.color,
            width: blob.size,
            height: blob.size,
            left: blob.x,
            top: blob.y,
          }}
        />
      ))}
    </div>
  )
}
