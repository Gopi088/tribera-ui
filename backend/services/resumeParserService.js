import { exec } from "child_process"
import path from "path"

export const extractResumeData = (filePath) => {

return new Promise((resolve,reject)=>{

const pythonPath = "/home/gopal/job-platform/backend/parser-env/bin/python"
const parserScript = "/home/gopal/job-platform/backend/parser/parser.py"

const command = `${pythonPath} ${parserScript} "${filePath}"`

console.log("Running parser command:", command)

exec(command,(error,stdout,stderr)=>{

if(error){
console.log("Python execution error:",error)
reject(error)
return
}

if(stderr){
console.log("Python stderr:",stderr)
}

console.log("Python output:",stdout)

try{

const parsed = JSON.parse(stdout.trim())

resolve(parsed)

}catch(err){

console.log("Failed to parse JSON:",stdout)

reject(err)

}

})

})
}