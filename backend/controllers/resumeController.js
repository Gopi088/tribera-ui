import { extractResumeData } from "../services/resumeParserService.js"

export const parseResume = async (req,res)=>{

try{

console.log("Request received")

if(!req.file){
console.log("No file received")
return res.status(400).json({error:"No file"})
}

console.log("File path:", req.file.path)

const data = await extractResumeData(req.file.path)

console.log("Parsed data:", data)

res.json(data)

}catch(err){

console.log("Error occurred:", err)
res.status(500).json({error:"Resume parsing failed"})

}

}