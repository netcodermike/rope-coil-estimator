import { readFileSync } from 'node:fs'

function analyze({coreRadius,outerRadius,width,diameter}){
  const values=[coreRadius,outerRadius,width,diameter]
  if(!values.every(v=>Number.isFinite(v)&&v>0)||outerRadius<coreRadius)throw new Error('Invalid spool or rope dimensions')
  const layers=Math.floor((outerRadius-coreRadius)/diameter)
  const perLayer=Math.floor(width/diameter)
  const turns=layers*perLayer
  const length=2*Math.PI*perLayer*layers*(coreRadius+diameter*layers/2)
  if(!Number.isSafeInteger(turns)||!Number.isFinite(length))throw new Error('Inputs exceed the supported range')
  return {layers,turns,lengthMm:Number(length.toFixed(2))}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
