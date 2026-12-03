export function Experience() {
  return (
    <>
      <color attach="background" args={['#05060a']} />
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#4a6fa5" />
      </mesh>
      <directionalLight position={[5, 3, 5]} intensity={3} />
    </>
  )
}
