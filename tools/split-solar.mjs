// Memecah public/models/solar-bodies.glb menjadi:
//   solar-core.glb : sphere_LOD1, sphere_LOD2, saturn_ring (memblokir loader)
//   solar-hi.glb   : sphere_LOD0 (dimuat setelah ready, lalu menggantikan LOD1 dekat kamera)
// Usage: node tools/split-solar.mjs
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { prune } from '@gltf-transform/functions'
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'

await MeshoptEncoder.ready
await MeshoptDecoder.ready
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder })

async function make(keep, out) {
  const doc = await io.read('public/models/solar-bodies.glb')
  for (const n of doc.getRoot().listNodes()) {
    if (n.getMesh() && !keep.includes(n.getName())) { n.setMesh(null); n.dispose() }
  }
  await doc.transform(prune())
  await io.write(out, doc)
  console.log('ok', out, doc.getRoot().listNodes().map((n) => n.getName()).join(','))
}
await make(['sphere_LOD1', 'sphere_LOD2', 'saturn_ring'], 'public/models/solar-core.glb')
await make(['sphere_LOD0'], 'public/models/solar-hi.glb')
