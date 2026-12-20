import React,{Suspense,useLayoutEffect,useMemo,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Canvas,useLoader,useThree} from '@react-three/fiber'
import * as T from 'three'

// Only a study. Unproject each sample through the same calibrated lens.
// The treeline stays distant. Below row 238 the inverse-depth ramp
// records an estimated horizontal ground, with no per-plant depth.
function Field({p,open,toggle}){
 const {camera,invalidate,gl}=useThree()
 const [photo,paper]=useLoader(T.TextureLoader,['/field-preview.webp','/leaf-light-small.webp'])
 photo.colorSpace=paper.colorSpace=T.SRGBColorSpace
 const geometry=useMemo(()=>{
  const g=new T.PlaneGeometry(2,2,80,156)
  const {position,uv}=g.attributes
  for(let i=0;i<position.count;i++){
   const u=uv.getX(i),v=uv.getY(i)
   const inv=1/55+Math.max(0,(1-v)*624-238)/386*(1/3-1/55)
   position.setXYZ(i,(u-.5)*1.92/inv,(v-.5)/inv,-1/inv)
  }
  g.computeVertexNormals()
  return g
 },[])
 useLayoutEffect(()=>{
  camera.position.set(.084*p,0,-.42*p)
  camera.updateMatrixWorld()
  window.study={p,open,gl:gl.capabilities.isWebGL2,vertices:geometry.attributes.position.count}
  invalidate()
 },[p,open])
 return <>
 <mesh geometry={geometry}><meshBasicMaterial map={photo} toneMapped={false}/></mesh>
 <ambientLight intensity={1.8}/>
 <directionalLight position={[4,5,4]} intensity={1.9}/>
 <group position={[.74,-.43,-2.6]} rotation={[.05,open?-1.29:-.22,-.04]}>
 <mesh position={[.44,0,0]} onClick={toggle}>
 <planeGeometry args={[.88,1.02]}/>
 <meshStandardMaterial map={paper} metalness={0} roughness={.86} side={T.DoubleSide}/>
 </mesh></group></>
}
function Study(){
 const [p,setP]=useState(0),[open,setOpen]=useState(false)
 useLayoutEffect(()=>{window.pose=setP},[])
 const toggle=()=>setOpen(o=>!o)
 return <><Canvas frameloop="demand" dpr={1} gl={{antialias:true,toneMapping:T.NoToneMapping}} camera={{fov:53.130102,near:.1,far:100,position:[0,0,0]}}>
 <Suspense fallback={null}><Field p={p} open={open} toggle={toggle}/></Suspense></Canvas>
 <button onClick={toggle}>Turn the insert</button>
 <input aria-label="Camera" type="range" min="0" max="1" step=".01" value={p} onChange={e=>setP(+e.target.value)}/></>
}
createRoot(document.getElementById('root')).render(<Study/>)
